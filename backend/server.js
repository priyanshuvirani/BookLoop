import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import exchangeRoutes from "./routes/exchangeRoutes.js";
import ratingRoutes from "./routes/ratingRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();

// DATABASE CONNECTION
connectDB();

// MIDDLEWARE
app.use(cors({
    origin: ["https://book-loop-lime.vercel.app","http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// STATIC IMAGE FOLDER
app.use("/uploads", express.static("uploads"));

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("BookLoop API is running!");
});

// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/exchanges", exchangeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/users", userRoutes);

// ERROR HANDLER
app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(400).json({
        message: err.message || "Something went wrong"
    });
});

// SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});