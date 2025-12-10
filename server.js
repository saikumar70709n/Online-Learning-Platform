require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");

const Contact = require("./models/Contact");
const Course = require("./models/Course");
const User = require("./models/User");

const app = express();

// ✅ Validate Required Environment Variables
const requiredEnv = ["MONGO_URI", "JWT_SECRET", "PORT", "EMAIL_USER", "EMAIL_PASS"];
const missingEnv = requiredEnv.filter((env) => !process.env[env]);

if (missingEnv.length > 0) {
  console.error(`❌ Missing environment variables: ${missingEnv.join(", ")}`);
  process.exit(1);
}

// ✅ Nodemailer Transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ✅ Middleware
app.use(express.json());
app.use(cookieParser());
app.use(helmet()); // Security headers
app.use(morgan("dev")); // Logger
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  })
);

// ✅ Rate Limiter (Prevents brute-force attacks)
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests, please try again later.",
  })
);

// ✅ Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  }
};
connectDB();

// Close MongoDB connection on server exit
process.on("SIGINT", async () => {
  console.log("Closing MongoDB Connection...");
  await mongoose.connection.close();
  process.exit(0);
});

// ✅ Authentication Middleware
const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ error: "Unauthorized: No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: "Forbidden: Invalid token" });
  }
};

// ✅ User Authentication Routes
app.post("/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }
    if (await User.findOne({ email })) {
      return res.status(400).json({ error: "Email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: "✅ User Registered Successfully" });
  } catch (error) {
    console.error("❌ Registration Error:", error);
    res.status(500).json({ error: "Server error, please try again later" });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "❌ User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "❌ Invalid credentials" });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 3600000,
    });

    res.json({ message: "✅ Login Successful", user: { name: user.name, email: user.email } });
  } catch (error) {
    console.error("❌ Login Error:", error);
    res.status(500).json({ error: "Server error, please try again later" });
  }
});

app.post("/auth/logout", (req, res) => {
  res.clearCookie("token", { httpOnly: true, secure: process.env.NODE_ENV === "production" });
  res.json({ message: "✅ Logged out successfully" });
});

// ✅ Contact Form API
app.post("/api/contact", async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const newContact = new Contact({ name, email, subject, message });
    await newContact.save();
    res.status(201).json({ success: true, message: "Message received successfully!" });
  } catch (error) {
    next(error);
  }
});

// ✅ Retrieve Contact Messages (Protected)
app.get("/api/contact", authMiddleware, async (req, res, next) => {
  try {
    const messages = await Contact.find();
    res.json(messages);
  } catch (error) {
    next(error);
  }
});

// ✅ Courses API
app.get("/api/courses", async (req, res, next) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    next(error);
  }
});

app.post("/api/courses", authMiddleware, async (req, res, next) => {
  try {
    const { title, description, image, videoUrl } = req.body;
    if (!title || !description || !image || !videoUrl) {
      return res.status(400).json({ error: "All fields are required" });
    }
    if (!/^https?:\/\//.test(image)) {
      return res.status(400).json({ error: "Invalid image URL" });
    }
    const newCourse = new Course({ title, description, image, videoUrl });
    await newCourse.save();
    res.status(201).json({ message: "✅ Course Added Successfully", course: newCourse });
  } catch (error) {
    next(error);
  }
});

// ✅ Default API Route
app.get("/", (req, res) => {
  res.send("📡 Online Learning Platform API is Running!");
});

// ❌ 404 Not Found Handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// 🛠 Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.message);
  res.status(500).json({ error: "Internal Server Error. Please try again later." });
});

// 🚀 Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
