const mongoose = require("mongoose");

const companyVerificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  companyName: {
    type: String,
    required: true
  },
  registrationNumber: String,
  companyEmail: {
    type: String,
    required: true
  },
  website: String,
  linkedinCompanyUrl: String,
  businessDocument: String,
  
  // AI Scoring
  aiTrustScore: {
    type: Number,
    default: 0
  },
  aiFactors: [{
    name: String,
    score: Number,
    status: String,
    message: String
  }],
  
  // Verification Status
  verificationStatus: {
    type: String,
    enum: ["pending", "ai_analyzing", "email_pending", "in_review", "verified", "rejected"],
    default: "pending"
  },
  
  // Email Verification
  emailVerificationToken: String,
  emailVerifiedAt: Date,
  
  // Admin Review
  adminNotes: String,
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  verifiedAt: Date,
  
  // Blockchain Record (simulated)
  blockchainTxId: String,
  
  // Expiry
  expiresAt: Date
}, { timestamps: true });

module.exports = mongoose.model("CompanyVerification", companyVerificationSchema);