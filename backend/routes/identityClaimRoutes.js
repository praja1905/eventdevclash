const express = require("express");
const router = express.Router();

router.post("/submit", (req, res) => {
  res.json({
    success: true,
    riskScore: 25,
    riskFactors: ["LinkedIn profile provided", "Company email provided"],
    verificationLevel: "standard",
    requiresManualReview: false,
    message: "Your identity claim has been submitted"
  });
});

router.get("/status", (req, res) => {
  res.json({ hasClaim: false });
});

router.get("/pending", (req, res) => {
  res.json([]);
});

router.put("/review/:id", (req, res) => {
  res.json({ success: true });
});

module.exports = router;