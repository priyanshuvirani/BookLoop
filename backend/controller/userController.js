import User from "../model/User.js";
import Book from "../model/Book.js";
import ExchangeRequest from "../model/ExchangeRequest.js";

// GET MY PROFILE
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({ user });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE PROFILE
export const updateProfile = async (req, res) => {
    try {
        const { name, phone, address } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { name, phone, address },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile updated successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET MY BOOKS
export const getMyBooks = async (req, res) => {
    try {
        const books = await Book.find({
            owner: req.user.id
        }).sort({ createdAt: -1 });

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


// GET READING / EXCHANGE HISTORY
export const getReadingHistory = async (req, res) => {
    try {
        const history = await ExchangeRequest.find({
            $or: [
                { requester: req.user.id },
                { owner: req.user.id }
            ],
            status: "completed"
        })
            .populate("book")
            .populate("requester", "name")
            .populate("owner", "name")
            .sort({ updatedAt: -1 });

        res.status(200).json({
            count: history.length,
            history
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};