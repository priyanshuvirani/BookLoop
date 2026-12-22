import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
    reviewer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    exchange: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ExchangeRequest",
        required: true
    },

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },

    review: {
        type: String,
        default: ""
    }

},

    {
        timestamps: true
    }

);

ratingSchema.index(
    { reviewer: 1, exchange: 1 },
    { unique: true }
);

const Rating = mongoose.model("Rating", ratingSchema);

export default Rating;