import express from "express";

import {
    addRating,
    getUserRatings
} from "../controller/ratingController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, addRating);

router.get("/:userId", getUserRatings);

export default router;