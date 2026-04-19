const mongoose = require("mongoose");

const fraudReportSchema = new mongoose.Schema({
  reporterId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  type: {
    type: String,
    enum: ["stolen_document", "fake_document", "identity_theft", "high_risk_verification", "impersonation"],
    required: true
  },
  details: String,
  severity: { type: String, enum: ["low", "medium", "high", "critical"], default: "medium" },
  resolved: { type: Boolean, default: false },
  resolvedAt: Date,
  resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  adminNotes: String
}, { timestamps: true });

module.exports = mongoose.model("FraudReport", fraudReportSchema);