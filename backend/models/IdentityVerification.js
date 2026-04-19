const mongoose = require("mongoose");

const identityVerificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  claimedName: {
    type: String,
    required: true
  },
  riskScore: {
    type: Number,
    default: 0
  },
  riskFactors: [String],
  verificationStatus: {
    type: String,
    enum: ["pending", "in_review", "verified", "rejected"],
    default: "pending"
  },
  verificationLevel: {
    type: String,
    enum: ["basic", "standard", "verified", "pro"],
    default: "basic"
  },
  documents: [{
    type: String,
    fileUrl: String
  }],
  professionalProof: {
    linkedinUrl: String,
    companyEmail: String
  },
  adminNotes: String,
  verifiedAt: Date
}, { timestamps: true });

module.exports = mongoose.model("IdentityVerification", identityVerificationSchema);