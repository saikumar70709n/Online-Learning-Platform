const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact"); // Import the Mongoose model

// POST request to store contact form data
router.post("/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Create a new contact entry
    const newContact = new Contact({
      name,
      email,
      subject,
      message,
    });

    // Save to MongoDB
    await newContact.save();

    res.status(201).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error saving contact message:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
