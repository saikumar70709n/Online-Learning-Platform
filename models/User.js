const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, unique: true, required: true, lowercase: true },
    phone: { type: String, unique: true, sparse: true }, // Optional phone number
    password: { type: String, required: true },
    role: { type: String, enum: ["student", "instructor"], default: "student" },

    // 🔹 OTP System
    otp: { type: String, select: false }, // Store OTP securely, hide from queries
    otpExpires: { type: Date, select: false }, // OTP expiry

    // 🔹 Reset Password Token (optional, for an alternative reset method)
    resetToken: { type: String, select: false },
    resetTokenExpires: { type: Date, select: false },
  },
  { timestamps: true }
);

// 🔹 Convert email to lowercase before saving
UserSchema.pre("save", async function (next) {
  if (this.isModified("email")) {
    this.email = this.email.toLowerCase();
  }
  next();
});

module.exports = mongoose.model("User", UserSchema);
