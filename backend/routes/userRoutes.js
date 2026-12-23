import express from "express";

import {
    getProfile,
    updateProfile,
    getMyBooks,
    getReadingHistory
} from "../controller/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", authMiddleware, getProfile);

router.put("/profile", authMiddleware, updateProfile);

router.get("/my-books", authMiddleware, getMyBooks);

router.get("/history", authMiddleware, getReadingHistory);

export default router;