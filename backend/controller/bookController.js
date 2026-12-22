import Book from "./../model/Book";

//  adding book ...
export const addBook = async (req, res) => {
    try {
        const { title, author, description, category, condition } = req.body;

        if (!title || !category || !author) {
            return res.status(401).json({
                message: "Title, author and category are required"
            });
        }

        const book = await Book.create({
            title, author, description, category, condition,
            image: req.file ? `/uploads/${req.file.filename}` : "",
            owner: req.user.id
        });

        res.status(201).json({
            message: "Book added successfully",
            book
        });
    }

    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

}

// get all books + search
export const getBooks = async (req, res) => {
    try {
        const { search, category } = req.query;

        let filter = {
            status: "available"
        };

        if (search) {
            filter.$or = [
                {title: {$regex: search, $options: "i"} },
                {author: {$regex: search, $options: "i"}}
            ];
        }


        if (category) {
            filter.category = category;
        }

        const books = await Book.find(filter)
    } catch (error) {

    }
}