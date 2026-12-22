import mongoose from "mongoose";

const exchangeSchema = new mongoose.Schema({
    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        required: true
    },

    requester: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    offeredBook: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        default: null
    },

    message: {
        type: String,
        default: ""
    },

    status: {
        type: String,
        enum: [
            "pending",
            "accepted",
            "rejected",
            "completed",
            "cancelled"
        ],
        default: "pending"
    }

}, {
    timestamps: true
});

const ExchangeRequest = mongoose.model(
    "ExchangeRequest",
    exchangeSchema
);

export default ExchangeRequest;