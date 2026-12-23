import Book from "../model/Book.js";

// ADD BOOK
export const addBook = async (req, res) => {
    try {
        const { title, author, description, category, condition } = req.body;

        if (!title || !author || !category) {
            return res.status(400).json({
                message: "Title, author and category are required"
            });
        }

        const book = await Book.create({
            title,
            author,
            description,
            category,
            condition,
            image: req.file ? `/uploads/${req.file.filename}` : "",
            owner: req.user.id
        });

        res.status(201).json({
            message: "Book added successfully",
            book
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL AVAILABLE BOOKS + SEARCH
export const getBooks = async (req, res) => {
    try {
        const { search, category } = req.query;

        let filter = {
            status: "available"
        };

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } }
            ];
        }

        if (category) {
            filter.category = category;
        }

        const books = await Book.find(filter)
            .populate("owner", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: books.length,
            books
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET SINGLE BOOK
export const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id)
            .populate("owner", "name email phone");

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({ book });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE BOOK
export const deleteBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        if (book.owner.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot delete another user's book"
            });
        }

        if (book.status !== "available") {
            return res.status(400).json({
                message: "Only available books can be deleted"
            });
        }

        await book.deleteOne();

        res.status(200).json({
            message: "Book deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};