const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Generate Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "secretkey", {
    expiresIn: "7d",
  });
};

// REGISTER
exports.registerUser = async (req, res) => {
  try {
    console.log("Register API hit");
    console.log("Request body:", req.body);

    const { name, email, phone, password, address } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create user - the User model's pre('save') will hash the password
    const user = new User({
      name,
      email,
      phone,
      password,
      address,
      role: "attendee",
    });

    await user.save();

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    return res.status(201).json({
      message: "Registration successful",
      token: generateToken(user._id),
      user: userResponse,
    });

  } catch (error) {
    console.log("REGISTER ERROR:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

// LOGIN
exports.loginUser = async (req, res) => {
  try {
    console.log("Login API hit");
    console.log("Login attempt for email:", req.body.email);

    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      console.log("User not found:", email);
      return res.status(401).json({ message: "User not found" });
    }

    console.log("User found:", user.email);

    // Use the comparePassword method
    const isPasswordMatch = await user.comparePassword(password);

    console.log("Password match result:", isPasswordMatch);

    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Wrong password" });
    }

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    return res.json({
      message: "Login successful",
      token: generateToken(user._id),
      user: userResponse,
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};