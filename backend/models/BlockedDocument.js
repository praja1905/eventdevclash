const mongoose = require("mongoose");

const blockedDocumentSchema = new mongoose.Schema({
  documentNumber: { type: String, required: true, unique: true },
  documentType: String,
  reason: String,
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  blockedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("BlockedDocument", blockedDocumentSchema);