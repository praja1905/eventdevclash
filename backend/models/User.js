const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "organizer", "attendee"], default: "attendee" },
  trustScore: { type: Number, default: 50 },
  address: String,
  rewardPoints: { type: Number, default: 0 },
  verificationStatus: { type: String, default: "pending" },
  verificationLevel: { type: String, default: "basic" }
}, { timestamps: true });

// ✅ CORRECT way - NO 'next' parameter for async function
userSchema.pre("save", async function() {
  if (!this.isModified("password")) return;
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Method to check password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);