const express = require("express");
const router = express.Router();
const {
  createEvent,
  getAllEvents,
  getSingleEvent,
  approveEvent,
} = require("../controllers/eventController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getAllEvents);
router.get("/:id", getSingleEvent);

// Organizer creates event
router.post("/", protect, authorizeRoles("organizer"), createEvent);

// Admin approves event
router.put("/approve/:id", protect, authorizeRoles("admin"), approveEvent);

module.exports = router;