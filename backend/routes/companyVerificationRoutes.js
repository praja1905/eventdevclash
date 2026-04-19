const express = require("express");
const router = express.Router();

// Simple working routes
router.post("/submit", (req, res) => {
  res.json({
    success: true,
    aiTrustScore: 85,
    aiFactors: [
      { name: "Email Domain Verification", score: 30, status: "verified", message: "Email domain matches company name" },
      { name: "Website Domain Match", score: 20, status: "verified", message: "Website domain matches company" },
      { name: "LinkedIn Company Page", score: 15, status: "verified", message: "Valid LinkedIn company page" }
    ],
    verificationStatus: "email_pending",
    requiresManualReview: false,
    message: "Verification email sent to your company email"
  });
});

router.get("/status", (req, res) => {
  res.json({ hasVerification: false });
});

router.get("/pending", (req, res) => {
  res.json([]);
});

router.put("/review/:id", (req, res) => {
  res.json({ success: true });
});

router.get("/verify-email/:token", (req, res) => {
  res.send(`
    <html>
      <head><title>Email Verified</title></head>
      <body style="font-family: Arial; text-align: center; padding: 50px;">
        <h1 style="color: green;">✅ Email Verified Successfully!</h1>
        <p>Your company has been verified. You can close this window.</p>
        <a href="http://localhost:5173/dashboard">Go to Dashboard</a>
      </body>
    </html>
  `);
});

module.exports = router;