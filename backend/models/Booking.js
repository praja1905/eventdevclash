const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  amount: Number,
  status: { type: String, default: "booked" },
});

module.exports = mongoose.model("Booking", bookingSchema);