import Rating from "../model/Rating.js";
import ExchangeRequest from "../model/ExchangeRequest.js";

// ADD RATING
export const addRating = async (req, res) => {
    try {
        const { exchangeId, rating, review } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({
                message: "Rating must be between 1 and 5"
            });
        }

        const exchange = await ExchangeRequest.findOne({
            _id: exchangeId,
            requester: req.user.id,
            status: "completed"
        });

        if (!exchange) {
            return res.status(400).json({
                message: "Completed exchange not found"
            });
        }

        const existingRating = await Rating.findOne({
            reviewer: req.user.id,
            exchange: exchangeId
        });

        if (existingRating) {
            return res.status(400).json({
                message: "You have already rated this exchange"
            });
        }

        const newRating = await Rating.create({
            reviewer: req.user.id,
            owner: exchange.owner,
            exchange: exchangeId,
            rating,
            review
        });

        res.status(201).json({
            message: "Rating added successfully",
            rating: newRating
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "You have already rated this exchange"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};


// GET RATINGS OF A USER
export const getUserRatings = async (req, res) => {
    try {
        const ratings = await Rating.find({
            owner: req.params.userId
        })
            .populate("reviewer", "name")
            .sort({ createdAt: -1 });

        const totalRatings = ratings.length;

        const averageRating = totalRatings
            ? ratings.reduce((sum, item) => sum + item.rating, 0) / totalRatings
            : 0;

        res.status(200).json({
            totalRatings,
            averageRating: Number(averageRating.toFixed(1)),
            ratings
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};