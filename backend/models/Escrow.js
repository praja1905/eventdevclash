const mongoose = require("mongoose");

const escrowSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  totalAmount: { type: Number, default: 0 },
  isReleased: { type: Boolean, default: false },
});

module.exports = mongoose.model("Escrow", escrowSchema);