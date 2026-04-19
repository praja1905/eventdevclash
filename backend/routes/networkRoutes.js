const express = require("express");
const router = express.Router();

router.get("/professionals", (req, res) => {
  res.json([
    { id: 1, name: "Alex Morgan", role: "CEO at TechCorp", location: "San Francisco", verified: true, trustScore: 98, avatar: "A", mutualConnections: 12, connected: false },
    { id: 2, name: "Priya Sharma", role: "Investor at Sequoia", location: "New York", verified: true, trustScore: 95, avatar: "P", mutualConnections: 5, connected: true },
    { id: 3, name: "Sarah Johnson", role: "CTO at AI Labs", location: "Seattle", verified: true, trustScore: 96, avatar: "S", mutualConnections: 3, connected: false }
  ]);
});

router.post("/connect/:userId", (req, res) => {
  res.json({ message: "Connection request sent" });
});

router.post("/accept/:userId", (req, res) => {
  res.json({ message: "Connection accepted" });
});

router.get("/requests", (req, res) => {
  res.json([]);
});

router.get("/connections", (req, res) => {
  res.json([]);
});

router.post("/message", (req, res) => {
  res.json({ success: true, message: "Message sent" });
});

router.get("/messages/:userId", (req, res) => {
  res.json([]);
});

router.put("/profile", (req, res) => {
  res.json({ success: true });
});

router.post("/view/:userId", (req, res) => {
  res.json({ success: true });
});

module.exports = router;