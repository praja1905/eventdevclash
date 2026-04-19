const express = require("express");
const router = express.Router();

const events = [
  { id: 1, title: "Tech Summit 2024", date: "Dec 15, 2024", location: "San Francisco", price: 299, organizer: "Verified Corp", trustScore: 98, attendees: 234, category: "Conference", description: "Join industry leaders for the biggest tech event.", refundPolicy: "Full refund if cancelled 7+ days before", escrowProtected: true },
  { id: 2, title: "AI Conference 2024", date: "Jan 10, 2025", location: "New York", price: 199, organizer: "AI Association", trustScore: 95, attendees: 567, category: "Conference", description: "Explore the future of artificial intelligence.", refundPolicy: "Full refund 14+ days before", escrowProtected: true },
  { id: 3, title: "Startup Pitch Night", date: "Dec 20, 2024", location: "Austin", price: 49, organizer: "Startup Hub", trustScore: 92, attendees: 89, category: "Networking", description: "Pitch your ideas to investors.", refundPolicy: "Full refund 3+ days before", escrowProtected: true }
];

router.get("/", (req, res) => {
  res.json(events);
});

router.get("/:id", (req, res) => {
  const event = events.find(e => e.id === parseInt(req.params.id));
  event ? res.json(event) : res.status(404).json({ message: "Event not found" });
});

router.post("/book", (req, res) => {
  res.json({ success: true, message: "Booking confirmed! Payment held in escrow", totalAmount: 299 });
});

router.delete("/cancel/:eventId", (req, res) => {
  res.json({ success: true, message: "Booking cancelled", refundPercentage: 80 });
});

router.post("/report", (req, res) => {
  res.json({ success: true, message: "Report submitted. Admin will investigate." });
});

module.exports = router;