const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

// Register (Attendee / Organizer)
router.post("/register", register);

// Login (Admin / Attendee / Organizer)
router.post("/login", login);

module.exports = router;