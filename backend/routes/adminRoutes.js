const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  changeTrustScore,
  releaseEscrow,
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// All admin routes protected
router.use(protect, authorizeRoles("admin"));

// Get all users
router.get("/users", getAllUsers);

// Adjust organizer trust score
router.put("/trust/:userId", changeTrustScore);

// Release escrow manually
router.put("/release/:eventId", releaseEscrow);

module.exports = router;