const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  otp: { type: Number, required: true },
  createdAt: { type: Date, default: () => new Date(), expires: 300 }, // Expires after 5 minutes
});

module.exports = mongoose.model("OTP", otpSchema);
