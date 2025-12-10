import React from "react";
import "../styles/About.css"; 
import onlineImage from "../assets/online.jpg"; // Correct import

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-heading">About Us</h1>
      <p className="about-description">
        We are dedicated to providing high-quality online education with a
        focus on practical learning and student success.
      </p>

      <img
        src={onlineImage} // Use imported image
        alt="About Us"
        className="about-image"
      />

      <p className="about-description">
        Our mission is to create an inclusive learning platform that helps
        students and professionals upgrade their skills. With experienced
        instructors and interactive content, we make online education engaging
        and effective.
      </p>

      <div className="stats-container">
        <div className="stats-box">
          <h2 className="stats-number">200+</h2>
          <p className="stats-label">Courses</p>
        </div>
        <div className="stats-box">
          <h2 className="stats-number">30</h2>
          <p className="stats-label">Instructors</p>
        </div>
        <div className="stats-box">
          <h2 className="stats-number">4000+</h2>
          <p className="stats-label">Students</p>
        </div>
      </div>
    </div>
  );
};

export default About;
