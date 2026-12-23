import express from "express";

import {
    createRequest,
    getMyRequests,
    updateRequestStatus
} from "../controller/exchangeController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createRequest);

router.get("/my-requests", authMiddleware, getMyRequests);

router.put("/:id/status", authMiddleware, updateRequestStatus);

export default router;