import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/Course.js"; // Ensure this path is correct

dotenv.config();

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Database connected"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

// Sample Courses Data (Keeping Paths as in Home.js)
const courses = [
    {
      title: "React Basics",
      description: "Learn the basics of React",
      image: "/logo192.png",
      videoUrl: "https://www.youtube.com/embed/SqcY0GlETPk", // ✅ Corrected
    },
    {
      title: "HTML5/CSS3 Essentials",
      description: "Learn the basics of HTML5 and CSS3.",
      image: "src/assets/html5-css3.png",
      videoUrl: "https://www.youtube.com/embed/mU6anWqZJcc", // ✅ Corrected
    },
    {
      title: "WordPress Basic Tutorial",
      description: "Master the basics of WordPress development.",
      image: "src/assets/wordpress.jpeg",
      videoUrl: "https://www.youtube.com/embed/JBqJwJCk9fE", // ✅ Corrected
    },
    {
      title: "E-Commerce Course",
      description: "Build your own e-commerce website from scratch.",
      image: "src/assets/th.jpeg",
      videoUrl: "https://www.youtube.com/embed/P8YuWEkTeuE", // ✅ Corrected
    }
  ];
  
  

// Function to seed the database
const seedDatabase = async () => {
  try {
    await Course.deleteMany(); // Remove old courses
    await Course.insertMany(courses);
    console.log("Database seeded successfully");
    mongoose.connection.close();
  } catch (err) {
    console.error("Seeding Error:", err);
  }
};

// Run seeding
seedDatabase();
