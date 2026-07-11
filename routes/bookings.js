import express from "express";
import Booking from "../models/Booking.js";
import { sendBookingNotification } from "../config/notify.js";

const router = express.Router();

// POST /api/bookings — customer creates a booking
router.post("/", async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    sendBookingNotification(booking, "created");
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /api/bookings — admin fetches all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH /api/bookings/:id — admin confirms or cancels
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["confirmed", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Status must be 'confirmed' or 'cancelled'" });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    sendBookingNotification(booking, status);
    res.json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
