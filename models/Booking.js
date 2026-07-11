import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    date: {
      type: String, // stored as YYYY-MM-DD
      required: [true, "Booking date is required"],
    },
    time: {
      type: String, // stored as HH:MM
      required: [true, "Booking time is required"],
    },
    partySize: {
      type: Number,
      required: [true, "Party size is required"],
      min: 1,
      max: 20,
    },
    occasion: {
      type: String,
      enum: ["None", "Birthday", "Anniversary", "Date Night", "Business", "Other"],
      default: "None",
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
