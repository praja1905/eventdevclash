const express = require("express");
const router = express.Router();
const {
  bookEvent,
  cancelBooking,
  myBookings,
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Attendee books event
router.post("/:eventId", protect, authorizeRoles("attendee"), bookEvent);

// View my bookings
router.get("/my", protect, authorizeRoles("attendee"), myBookings);

// Cancel booking
router.put("/cancel/:bookingId", protect, authorizeRoles("attendee"), cancelBooking);

module.exports = router;