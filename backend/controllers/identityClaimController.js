const IdentityClaim = require("../models/IdentityClaim");
const User = require("../models/User");

// Public figures database
const PUBLIC_FIGURES = [
  "Elon Musk", "Sundar Pichai", "Satya Nadella", "Jeff Bezos",
  "Bill Gates", "Mark Zuckerberg", "Tim Cook", "Mukesh Ambani",
  "Ratan Tata", "Narendra Modi", "Joe Biden", "Donald Trump"
];

// Calculate risk score
function calculateRiskScore(claimedName, linkedinUrl, companyEmail) {
  let riskScore = 0;
  let riskFactors = [];
  
  if (PUBLIC_FIGURES.some(figure => figure.toLowerCase() === claimedName.toLowerCase())) {
    riskScore += 50;
    riskFactors.push("Name matches known public figure");
  }
  
  if (claimedName.split(" ").length >= 2 && claimedName.length > 10) {
    riskScore += 15;
    riskFactors.push("Professional name format");
  }
  
  if (!linkedinUrl || linkedinUrl === "") {
    riskScore += 20;
    riskFactors.push("No LinkedIn profile provided");
  } else {
    riskScore -= 10;
    riskFactors.push("LinkedIn profile provided");
  }
  
  if (!companyEmail || companyEmail === "") {
    riskScore += 15;
    riskFactors.push("No company email provided");
  } else {
    riskScore -= 10;
    riskFactors.push("Company email provided");
  }
  
  return { riskScore: Math.min(riskScore, 100), riskFactors };
}

// Submit identity claim
exports.submitIdentityClaim = async (req, res) => {
  try {
    console.log("Identity claim submitted:", req.body);
    console.log("User ID:", req.user.id);
    
    const { claimedName, linkedinUrl, companyEmail, officialWebsite } = req.body;
    
    if (!claimedName) {
      return res.status(400).json({ message: "Claimed name is required" });
    }
    
    let existingClaim = await IdentityClaim.findOne({ userId: req.user.id });
    
    const { riskScore, riskFactors } = calculateRiskScore(claimedName, linkedinUrl, companyEmail);
    
    let verificationLevel = "basic";
    let verificationStatus = "pending";
    
    if (riskScore >= 70) {
      verificationLevel = "pro";
      verificationStatus = "in_review";
    } else if (riskScore >= 40) {
      verificationLevel = "verified";
    } else {
      verificationLevel = "standard";
    }
    
    if (existingClaim) {
      existingClaim.claimedName = claimedName;
      existingClaim.riskScore = riskScore;
      existingClaim.riskFactors = riskFactors;
      existingClaim.verificationStatus = verificationStatus;
      existingClaim.verificationLevel = verificationLevel;
      existingClaim.professionalProof = {
        linkedinUrl,
        companyEmail,
        officialWebsite
      };
      await existingClaim.save();
      
      return res.json({
        success: true,
        riskScore,
        riskFactors,
        verificationLevel,
        requiresManualReview: riskScore >= 70,
        message: "Identity claim updated successfully"
      });
    }
    
    const claim = await IdentityClaim.create({
      userId: req.user.id,
      claimedName,
      riskScore,
      riskFactors,
      verificationStatus,
      verificationLevel,
      professionalProof: {
        linkedinUrl,
        companyEmail,
        officialWebsite
      }
    });
    
    await User.findByIdAndUpdate(req.user.id, {
      verificationStatus,
      verificationLevel
    });
    
    res.json({
      success: true,
      riskScore,
      riskFactors,
      verificationLevel,
      requiresManualReview: riskScore >= 70,
      message: riskScore >= 70 ? "Your claim requires manual review by admin" : "Your identity claim has been submitted"
    });
    
  } catch (error) {
    console.error("Submit claim error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get claim status
exports.getClaimStatus = async (req, res) => {
  try {
    const claim = await IdentityClaim.findOne({ userId: req.user.id }).sort({ createdAt: -1 });
    
    if (!claim) {
      return res.json({ hasClaim: false });
    }
    
    res.json({
      hasClaim: true,
      claimedName: claim.claimedName,
      riskScore: claim.riskScore,
      verificationStatus: claim.verificationStatus,
      verificationLevel: claim.verificationLevel,
      verifiedAt: claim.verifiedAt,
      expiresAt: claim.expiresAt
    });
    
  } catch (error) {
    console.error("Get claim status error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get all pending claims
exports.getPendingClaims = async (req, res) => {
  try {
    const claims = await IdentityClaim.find({
      verificationStatus: { $in: ["pending", "in_review"] }
    }).populate("userId", "name email");
    
    res.json(claims);
  } catch (error) {
    console.error("Get pending claims error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Admin: Review claim
exports.reviewClaim = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, adminNotes } = req.body;
    
    const claim = await IdentityClaim.findById(id);
    
    if (!claim) {
      return res.status(404).json({ message: "Claim not found" });
    }
    
    if (action === "approve") {
      claim.verificationStatus = "verified";
      claim.verifiedBy = req.user.id;
      claim.verifiedAt = new Date();
      
      await User.findByIdAndUpdate(claim.userId, {
        verificationStatus: "verified",
        verificationLevel: claim.verificationLevel,
        trustScore: claim.verificationLevel === "pro" ? 100 : 85
      });
    } else if (action === "reject") {
      claim.verificationStatus = "rejected";
    }
    
    claim.adminNotes = adminNotes;
    await claim.save();
    
    res.json({ success: true, status: claim.verificationStatus });
    
  } catch (error) {
    console.error("Review claim error:", error);
    res.status(500).json({ message: error.message });
  }
};