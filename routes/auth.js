const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");
const User = require("../models/User");
require("dotenv").config();

const router = express.Router();

// ✅ Email Configuration
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// 🔹 Helper function to generate OTP
const generateOTP = async () => {
  const otp = crypto.randomInt(100000, 999999).toString();
  const hashedOtp = await bcrypt.hash(otp, 10);
  return { otp, hashedOtp };
};

// ✅ Forgot Password - Generate OTP
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const normalizedEmail = email.toLowerCase();
    console.log("📩 Forgot Password request for:", normalizedEmail);

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(400).json({ message: "❌ User not found" });
    }

    // Generate OTP
    const { otp, hashedOtp } = await generateOTP();
    const otpExpires = Date.now() + 5 * 60 * 1000; // Expires in 5 minutes

    user.otp = hashedOtp;
    user.otpExpires = otpExpires;
    await user.save();
    console.log("🔑 OTP Generated:", otp);

    // Send OTP via Email
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: user.email,
      subject: "🔐 Password Reset OTP",
      text: `Your OTP for password reset is: ${otp}. It expires in 5 minutes.`,
    });

    console.log("📨 OTP Sent to:", user.email);
    res.json({ message: "✅ OTP sent successfully" });
  } catch (err) {
    console.error("❌ Forgot Password Error:", err);
    res.status(500).json({ message: "❌ Server error" });
  }
});

// ✅ Verify OTP & Reset Password
router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const normalizedEmail = email.toLowerCase();

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) return res.status(400).json({ message: "❌ User not found" });

    // Validate OTP
    const isOtpValid = await bcrypt.compare(otp, user.otp);
    if (!isOtpValid || Date.now() > user.otpExpires) {
      return res.status(400).json({ message: "❌ Invalid or expired OTP" });
    }

    // Hash & save new password
    user.password = await bcrypt.hash(newPassword, 10);
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({ message: "✅ Password reset successful" });
  } catch (err) {
    console.error("❌ Reset Password Error:", err);
    res.status(500).json({ message: "❌ Server error" });
  }
});

module.exports = router;
