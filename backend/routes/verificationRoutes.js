const express = require("express");
const router = express.Router();

// Simple working routes (no complex dependencies)
router.get("/test", (req, res) => {
  res.json({ message: "Verification route working!" });
});

router.post("/submit", (req, res) => {
  res.json({
    success: true,
    message: "Verification submitted",
    riskScore: 45,
    verificationLevel: "standard"
  });
});

router.get("/status", (req, res) => {
  res.json({
    verified: false,
    verificationLevel: "basic"
  });
});

router.get("/pending", (req, res) => {
  res.json([]);
});

router.put("/review/:id", (req, res) => {
  res.json({ success: true });
});

// Report stolen document route
router.post("/report-stolen", (req, res) => {
  res.json({ 
    success: true, 
    message: "Document reported as stolen. Our team will investigate." 
  });
});

module.exports = router;