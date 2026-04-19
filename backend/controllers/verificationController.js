const IdentityVerification = require("../models/IdentityVerification");
const User = require("../models/User");
const FraudReport = require("../models/FraudReport");

// Track verification attempts (prevents brute force)
const verificationAttempts = new Map(); // In-memory cache

// Submit identity verification with fraud detection
exports.submitVerification = async (req, res) => {
  try {
    const { claimedName, documents, country } = req.body;
    const userId = req.user.id;
    
    // 🛡️ FRAUD DETECTION - Check for multiple attempts
    const userAttempts = verificationAttempts.get(userId) || { count: 0, lastAttempt: null };
    const now = new Date();
    
    if (userAttempts.count >= 3 && (now - userAttempts.lastAttempt) < 24 * 60 * 60 * 1000) {
      return res.status(429).json({ 
        message: "Too many verification attempts. Please try after 24 hours.",
        fraudAlert: true 
      });
    }
    
    // 🛡️ Check if this document number was used by another user
    for (const [docId, docValue] of Object.entries(documents)) {
      const existingDoc = await IdentityVerification.findOne({ 
        [`documents.${docId}.value`]: docValue,
        verificationStatus: "verified"
      });
      
      if (existingDoc) {
        // Document already used by someone else - FRAUD!
        await FraudReport.create({
          reporterId: userId,
          targetId: existingDoc.userId,
          type: "document_fraud",
          details: `${docId} number already used by another user`,
          severity: "high"
        });
        
        return res.status(403).json({ 
          message: "Document already registered with another account. Possible fraud detected.",
          fraudAlert: true
        });
      }
    }
    
    // Update attempt counter
    verificationAttempts.set(userId, { 
      count: userAttempts.count + 1, 
      lastAttempt: now 
    });
    
    // Calculate risk score
    const riskScore = calculateRiskScore(claimedName, documents, country);
    
    // High risk? Flag for manual review
    if (riskScore > 70) {
      await FraudReport.create({
        reporterId: userId,
        type: "high_risk_verification",
        details: `High risk score: ${riskScore}`,
        severity: "medium"
      });
    }
    
    // Continue with verification...
    const verification = await IdentityVerification.create({
      userId,
      claimedName,
      documents,
      country,
      riskScore,
      verificationStatus: riskScore > 70 ? "manual_review" : "pending"
    });
    
    res.json({ 
      success: true, 
      riskScore,
      requiresManualReview: riskScore > 70,
      message: riskScore > 70 ? "Manual review required due to risk factors" : "Verification submitted"
    });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Report stolen identity / document
exports.reportStolenIdentity = async (req, res) => {
  try {
    const { documentNumber, documentType, reason } = req.body;
    
    // Block this document number globally
    await BlockedDocument.create({
      documentNumber,
      documentType,
      reason,
      reportedBy: req.user.id,
      blockedAt: new Date()
    });
    
    // Find any accounts using this document
    const fraudulentAccounts = await IdentityVerification.find({
      [`documents.${documentType}.value`]: documentNumber
    });
    
    for (const account of fraudulentAccounts) {
      await User.findByIdAndUpdate(account.userId, { 
        verificationStatus: "blocked",
        trustScore: 0
      });
      
      await FraudReport.create({
        reporterId: req.user.id,
        targetId: account.userId,
        type: "stolen_document",
        details: `Document ${documentNumber} reported as stolen`,
        severity: "critical"
      });
    }
    
    res.json({ 
      success: true, 
      message: `Document blocked. ${fraudulentAccounts.length} accounts flagged.` 
    });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get fraud alerts for admin
exports.getFraudAlerts = async (req, res) => {
  try {
    const alerts = await FraudReport.find({ resolved: false })
      .sort({ createdAt: -1 })
      .populate("reporterId targetId", "name email");
    
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};