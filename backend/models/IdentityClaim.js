const mongoose = require("mongoose");

const identityClaimSchema = new mongoose.Schema({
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
    enum: ["pending", "in_review", "verified", "rejected", "appeal"],
    default: "pending"
  },
  verificationLevel: {
    type: String,
    enum: ["basic", "standard", "verified", "pro"],
    default: "basic"
  },
  documents: [{
    type: String,
    fileUrl: String,
    verifiedAt: Date
  }],
  professionalProof: {
    linkedinUrl: String,
    linkedinVerified: { type: Boolean, default: false },
    companyEmail: String,
    companyEmailVerified: { type: Boolean, default: false },
    officialWebsite: String
  },
  adminNotes: String,
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  verifiedAt: Date,
  expiresAt: Date
}, { timestamps: true });

// ✅ FIXED - NO 'next' parameter for async function
identityClaimSchema.pre("save", async function() {
  if (this.verificationStatus === 'verified' && !this.expiresAt) {
    this.expiresAt = new Date();
    this.expiresAt.setMonth(this.expiresAt.getMonth() + 6);
  }
});

module.exports = mongoose.model("IdentityClaim", identityClaimSchema);