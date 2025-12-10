const express = require("express");
const Course = require("../models/Course");

const router = express.Router();

// Route to add a new course
router.post("/add", async (req, res) => {
  try {
    const { title, description, image, video } = req.body;
    const newCourse = new Course({ title, description, image, video });
    await newCourse.save();
    res.status(201).json({ message: "Course added successfully", course: newCourse });
  } catch (error) {
    res.status(500).json({ error: "Error adding course" });
  }
});

// Route to get all courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: "Error fetching courses" });
  }
});

module.exports = router;
