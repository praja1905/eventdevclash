const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: { type: String, enum: ["admin", "organizer", "attendee"] },
  trustScore: { type: Number, default: 50 },
  address: String,
});

module.exports = mongoose.model("User", userSchema);