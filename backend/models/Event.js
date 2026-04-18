const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: String,
  description: String,
  type: String,
  date: Date,
  price: Number,
  capacity: Number,
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  status: { type: String, default: "pending" },
});

module.exports = mongoose.model("Event", eventSchema);