import express from "express";

import {
    addBook,
    getBooks,
    getBookById,
    deleteBook
} from "../controller/bookController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../config/upload.js";

const router = express.Router();

router.get("/", getBooks);

router.get("/:id", getBookById);

router.post(
    "/",
    authMiddleware,
    upload.single("image"),
    addBook
);

router.delete("/:id", authMiddleware, deleteBook);

export default router;