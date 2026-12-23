import ExchangeRequest from "../model/ExchangeRequest.js";
import Book from "../model/Book.js";

// CREATE EXCHANGE REQUEST
export const createRequest = async (req, res) => {
    try {
        const { bookId, offeredBook, message } = req.body;

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        if (book.status !== "available") {
            return res.status(400).json({
                message: "Book is not available"
            });
        }

        if (book.owner.toString() === req.user.id) {
            return res.status(400).json({
                message: "You cannot request your own book"
            });
        }

        if (offeredBook) {
            const offered = await Book.findOne({
                _id: offeredBook,
                owner: req.user.id,
                status: "available"
            });

            if (!offered) {
                return res.status(400).json({
                    message: "Invalid offered book"
                });
            }
        }

        const existingRequest = await ExchangeRequest.findOne({
            book: bookId,
            requester: req.user.id,
            status: { $in: ["pending", "accepted"] }
        });

        if (existingRequest) {
            return res.status(400).json({
                message: "You already have an active request"
            });
        }

        const request = await ExchangeRequest.create({
            book: bookId,
            requester: req.user.id,
            owner: book.owner,
            offeredBook: offeredBook || null,
            message
        });

        res.status(201).json({
            message: "Exchange request sent successfully",
            request
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET MY EXCHANGE REQUESTS
export const getMyRequests = async (req, res) => {
    try {
        const requests = await ExchangeRequest.find({
            $or: [
                { requester: req.user.id },
                { owner: req.user.id }
            ]
        })
            .populate("book")
            .populate("requester", "name email")
            .populate("owner", "name email")
            .populate("offeredBook")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: requests.length,
            requests
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ACCEPT OR REJECT REQUEST
export const updateRequestStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["accepted", "rejected", "completed", "cancelled"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const request = await ExchangeRequest.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        if (status === "accepted" || status === "rejected") {
            if (request.owner.toString() !== req.user.id) {
                return res.status(403).json({
                    message: "Only the book owner can respond"
                });
            }

            if (request.status !== "pending") {
                return res.status(400).json({
                    message: "Request is no longer pending"
                });
            }

            if (status === "accepted") {
                const book = await Book.findOneAndUpdate(
                    {
                        _id: request.book,
                        status: "available"
                    },
                    {
                        status: "reserved"
                    },
                    { new: true }
                );

                if (!book) {
                    return res.status(400).json({
                        message: "Book is no longer available"
                    });
                }

                // Reject other pending requests for this book
                await ExchangeRequest.updateMany(
                    {
                        _id: { $ne: request._id },
                        book: request.book,
                        status: "pending"
                    },
                    {
                        status: "rejected"
                    }
                );
            }

            request.status = status;
        }

        else if (status === "completed") {
            if (request.owner.toString() !== req.user.id &&
                request.requester.toString() !== req.user.id) {
                return res.status(403).json({
                    message: "Not authorized"
                });
            }

            if (request.status !== "accepted") {
                return res.status(400).json({
                    message: "Only accepted requests can be completed"
                });
            }

            await Book.findByIdAndUpdate(request.book, {
                status: "exchanged"
            });

            request.status = "completed";
        }

        else if (status === "cancelled") {
            if (request.requester.toString() !== req.user.id) {
                return res.status(403).json({
                    message: "Only the requester can cancel"
                });
            }

            if (!["pending", "accepted"].includes(request.status)) {
                return res.status(400).json({
                    message: "This request cannot be cancelled"
                });
            }

            if (request.status === "accepted") {
                await Book.findByIdAndUpdate(request.book, {
                    status: "available"
                });
            }

            request.status = "cancelled";
        }

        await request.save();

        res.status(200).json({
            message: "Request updated successfully",
            request
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};