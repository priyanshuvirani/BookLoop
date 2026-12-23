import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true
    },

    description: {
        type: String,
        default: ""
    },

    category: {
        type: String,
        required: true
    },

    condition: {
        type: String,
        enum: ["New", "Like New", "Good", "Acceptable"],
        default: "Good"
    },

    image: {
        type: String,
        default: ""
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    status: {
        type: String,
        enum: ["available", "reserved", "exchanged"],
        default: "available"
    }

}, 
    {
        timestamps: true
    }

);

const Book = mongoose.model("Book", bookSchema);

export default Book;