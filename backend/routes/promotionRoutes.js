const express = require("express");
const router = express.Router();

router.post("/campaign", (req, res) => {
  res.json({ success: true, message: "Campaign launched successfully!" });
});

router.get("/campaigns", (req, res) => {
  res.json([
    { id: 1, name: "Professional Growth Campaign", type: "profile", budget: 299, spent: 187, impressions: 15420, clicks: 892, conversions: 45, status: "active" }
  ]);
});

router.put("/campaign/:id/stats", (req, res) => {
  res.json({ success: true });
});

module.exports = router;