const CompanyVerification = require("../models/CompanyVerification");
const User = require("../models/User");
const { verifyCompanyOwnership } = require("../services/aiCompanyVerification");
const crypto = require("crypto");

// Submit company for AI verification
exports.submitCompanyVerification = async (req, res) => {
  try {
    const {
      companyName,
      registrationNumber,
      companyEmail,
      website,
      linkedinCompanyUrl
    } = req.body;
    
    console.log("📝 Company verification request for:", companyName);
    console.log("User ID:", req.user.id);
    
    // Check if user already has a pending verification
    const existingVerification = await CompanyVerification.findOne({ 
      userId: req.user.id,
      verificationStatus: { $in: ["pending", "email_pending", "in_review"] }
    });
    
    if (existingVerification) {
      return res.status(400).json({ 
        message: "You already have a pending verification. Please wait for it to complete." 
      });
    }
    
    // Run AI verification
    const aiResult = await verifyCompanyOwnership({
      companyName,
      registrationNumber,
      companyEmail,
      website,
      linkedinCompanyUrl
    });
    
    // Generate email verification token
    const emailToken = crypto.randomBytes(32).toString("hex");
    console.log("🔑 Generated token:", emailToken);
    
    // Save to database
    const verification = await CompanyVerification.create({
      userId: req.user.id,
      companyName,
      registrationNumber,
      companyEmail,
      website,
      linkedinCompanyUrl,
      aiTrustScore: aiResult.aiTrustScore,
      aiFactors: aiResult.aiFactors,
      verificationStatus: aiResult.verificationStatus,
      emailVerificationToken: emailToken
    });
    
    console.log("✅ Verification record created with ID:", verification._id);
    console.log("📧 Verification email would be sent to:", companyEmail);
    console.log("🔗 VERIFICATION LINK (copy this to browser):");
    console.log(`http://localhost:5000/api/company-verification/verify-email/${emailToken}`);
    
    res.json({
      success: true,
      aiTrustScore: aiResult.aiTrustScore,
      aiFactors: aiResult.aiFactors,
      verificationStatus: aiResult.verificationStatus,
      requiresManualReview: aiResult.requiresManualReview,
      riskAssessment: aiResult.riskAssessment,
      summary: aiResult.summary,
      verificationLink: `http://localhost:5000/api/company-verification/verify-email/${emailToken}`,
      message: aiResult.requiresManualReview ? 
        "Company requires manual admin review" : 
        "Verification email sent to your company email"
    });
    
  } catch (error) {
    console.error("Company verification error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Verify email - FIXED with HTML response
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;
    
    console.log("🔍 Verifying token:", token);
    
    const verification = await CompanyVerification.findOne({ emailVerificationToken: token });
    
    if (!verification) {
      console.log("❌ No verification found for token:", token);
      return res.status(400).send(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Verification Failed</title>
          <style>
            body { font-family: system-ui; background: #0a0a0a; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
            .container { text-align: center; background: rgba(255,255,255,0.05); padding: 40px; border-radius: 24px; }
            .error { font-size: 64px; color: #FF6B6B; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="error">✗</div>
            <h1>Invalid or Expired Token</h1>
            <p>The verification link is invalid or has expired.</p>
            <a href="http://localhost:5173/verify-company" style="color: #00D4FF;">Go back to verification</a>
          </div>
        </body>
        </html>
      `);
    }
    
    // Check if already verified
    if (verification.emailVerifiedAt) {
      return res.status(400).send(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Already Verified</title>
          <style>
            body { font-family: system-ui; background: #0a0a0a; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
            .container { text-align: center; background: rgba(255,255,255,0.05); padding: 40px; border-radius: 24px; }
            .success { font-size: 64px; color: #FFB347; margin-bottom: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="success">✓</div>
            <h1>Already Verified</h1>
            <p>This company has already been verified.</p>
            <a href="http://localhost:5173/dashboard" style="color: #00D4FF;">Go to Dashboard</a>
          </div>
        </body>
        </html>
      `);
    }
    
    console.log("✅ Found verification for company:", verification.companyName);
    
    // Update verification
    verification.emailVerifiedAt = new Date();
    verification.verificationStatus = "verified";
    await verification.save();
    
    console.log("✅ Email verified for:", verification.companyName);
    
    // Update user
    await User.findByIdAndUpdate(verification.userId, {
      companyVerified: true,
      companyName: verification.companyName,
      trustScore: Math.min(100, 50 + verification.aiTrustScore / 2)
    });
    
    // Return HTML success page
    res.send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Company Verified Successfully!</title>
        <style>
          body {
            font-family: system-ui, -apple-system, sans-serif;
            background: linear-gradient(135deg, #0a0a0a, #1a1a2e);
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
            color: white;
          }
          .container {
            text-align: center;
            background: rgba(255,255,255,0.05);
            padding: 48px;
            border-radius: 32px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.1);
            max-width: 500px;
          }
          .checkmark {
            font-size: 80px;
            color: #00E5A0;
            margin-bottom: 24px;
          }
          h1 { 
            font-size: 32px;
            margin-bottom: 12px;
            background: linear-gradient(135deg, #fff, #00D4FF);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
          }
          p { 
            color: rgba(255,255,255,0.7); 
            margin-bottom: 8px;
            line-height: 1.6;
          }
          .company-name {
            font-size: 24px;
            font-weight: bold;
            color: #00D4FF;
            margin: 16px 0;
          }
          .trust-score {
            background: rgba(0,229,160,0.15);
            padding: 8px 16px;
            border-radius: 100px;
            display: inline-block;
            margin: 20px 0;
            font-size: 14px;
          }
          .button {
            background: linear-gradient(135deg, #7B68EE, #00D4FF);
            padding: 12px 32px;
            border-radius: 100px;
            color: white;
            text-decoration: none;
            display: inline-block;
            margin-top: 20px;
            font-weight: 500;
            transition: transform 0.2s;
          }
          .button:hover {
            transform: translateY(-2px);
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="checkmark">✓</div>
          <h1>Company Verified!</h1>
          <div class="company-name">${verification.companyName}</div>
          <p>has been successfully verified as your company.</p>
          <div class="trust-score">AI Trust Score: ${verification.aiTrustScore}/100</div>
          <p>Your trust score has been updated.</p>
          <a href="http://localhost:5173/dashboard" class="button">Go to Dashboard</a>
        </div>
      </body>
      </html>
    `);
    
  } catch (error) {
    console.error("Email verification error:", error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Verification Failed</title>
        <style>
          body { font-family: system-ui; background: #0a0a0a; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
          .container { text-align: center; background: rgba(255,255,255,0.05); padding: 40px; border-radius: 24px; }
          .error { font-size: 64px; color: #FF6B6B; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="error">⚠️</div>
          <h1>Verification Failed</h1>
          <p>${error.message}</p>
          <a href="http://localhost:5173/verify-company" style="color: #00D4FF;">Try Again</a>
        </div>
      </body>
      </html>
    `);
  }
};

// Get verification status
exports.getVerificationStatus = async (req, res) => {
  try {
    const verification = await CompanyVerification.findOne({ userId: req.user.id });
    
    if (!verification) {
      return res.json({ hasVerification: false });
    }
    
    res.json({
      hasVerification: true,
      companyName: verification.companyName,
      aiTrustScore: verification.aiTrustScore,
      verificationStatus: verification.verificationStatus,
      aiFactors: verification.aiFactors,
      verifiedAt: verification.verifiedAt
    });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get pending verifications
exports.getPendingVerifications = async (req, res) => {
  try {
    const pending = await CompanyVerification.find({
      verificationStatus: { $in: ["pending", "in_review"] }
    }).populate("userId", "name email");
    
    res.json(pending);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Review verification
exports.reviewVerification = async (req, res) => {
  try {
    const { id } = req.params;
    const { action, adminNotes } = req.body;
    
    const verification = await CompanyVerification.findById(id);
    
    if (!verification) {
      return res.status(404).json({ message: "Verification not found" });
    }
    
    if (action === "approve") {
      verification.verificationStatus = "verified";
      verification.verifiedBy = req.user.id;
      verification.verifiedAt = new Date();
      
      await User.findByIdAndUpdate(verification.userId, {
        companyVerified: true,
        companyName: verification.companyName,
        trustScore: 100
      });
    } else if (action === "reject") {
      verification.verificationStatus = "rejected";
    }
    
    verification.adminNotes = adminNotes;
    await verification.save();
    
    res.json({ success: true, status: verification.verificationStatus });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};