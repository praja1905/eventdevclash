const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    { id: 1, name: "TechStart AI", founder: "Sarah Johnson", verified: true, ask: 500000, equity: 10, valuation: 5000000, industry: "AI", growth: 156, roi: 28.5, minInvestment: 10000, maxInvestment: 500000 },
    { id: 2, name: "Green Energy Solutions", founder: "Mike Chen", verified: true, ask: 1000000, equity: 15, valuation: 6666667, industry: "Clean Energy", growth: 89, roi: 18.5, minInvestment: 5000, maxInvestment: 1000000 }
  ]);
});

router.get("/:id", (req, res) => {
  res.json({ id: req.params.id, name: "Sample Company", verified: true });
});

router.post("/", (req, res) => {
  res.json({ success: true, message: "Company created" });
});

module.exports = router;