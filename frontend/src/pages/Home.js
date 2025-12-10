import React, { useState } from "react";
import "./Home.css"; // Import CSS file for styling
import htmlCssImg from "../assets/html5-css3.png";
import wordpressImg from "../assets/wordpress.jpeg";
import ecommerceImg from "../assets/th.jpeg";

const Home = () => {
  // Sample Courses Data
  const courses = [
    {
      title: "HTML5/CSS3 Essentials",
      description: "Learn the basics of HTML5 and CSS3.",
      image: htmlCssImg,
      video: "https://www.youtube.com/embed/mU6anWqZJcc",
    },
    {
      title: "WordPress Basic Tutorial",
      description: "Master the basics of WordPress development.",
      image: wordpressImg,
      video: "https://www.youtube.com/embed/JBqJwJCk9fE",
    },
    {
      title: "E-Commerce Course",
      description: "Build your own e-commerce website from scratch.",
      image: ecommerceImg,
      video: "https://www.youtube.com/embed/P8YuWEkTeuE?start=496",
    },
  ];

  // State for Progress Tracking
  const [progress, setProgress] = useState(20); // Default progress
  
  // Quiz Data
  const quizData = {
    ReactJS: [
      { question: "What is React?", options: ["Library", "Framework", "Language"], answer: "Library" },
      { question: "What hook is used for state in React?", options: ["useState", "useEffect", "useContext"], answer: "useState" }
    ],
    WebDevelopment: [
      { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language"], answer: "Hyper Text Markup Language" },
      { question: "Which CSS property is used for text color?", options: ["color", "text-color", "font-color"], answer: "color" }
    ],
    ECommerce: [
      { question: "Which platform is widely used for eCommerce?", options: ["WordPress", "Shopify", "React"], answer: "Shopify" },
      { question: "Which payment gateway is commonly used?", options: ["PayPal", "Google Maps", "MySQL"], answer: "PayPal" }
    ]
  };

  const [selectedCategory, setSelectedCategory] = useState("ReactJS");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleAnswer = (option) => {
    const currentQuiz = quizData[selectedCategory];
    if (option === currentQuiz[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
    if (currentQuestionIndex + 1 < currentQuiz.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Education Opens up the Mind</h1>
          <p>Start learning today with our online courses.</p>
          <div className="hero-buttons">
            <button className="btn-primary">Start Course</button>
            <button className="btn-secondary">All Courses</button>
          </div>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="progress-section">
        <h2>Your Progress</h2>
        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%`, background: "#4caf50" }}></div>
        </div>
        <p>{progress}% Completed</p>
      </section>

      {/* Courses Section */}
      <section className="courses">
        <h2>Popular Courses</h2>
        <div className="course-list">
          {courses.map((course, index) => (
            <div key={index} className="course-card">
              <img src={course.image} alt={course.title} className="course-image" />
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <iframe
                width="100%"
                height="200"
                src={course.video}
                title={course.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              ></iframe>
              <button className="btn-enroll">Enroll Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Quiz Section */}
      <section className="quiz-section">
        <h2>Test Your Knowledge</h2>
        <select onChange={(e) => { setSelectedCategory(e.target.value); setCurrentQuestionIndex(0); setQuizFinished(false); setScore(0); }}>
          <option value="ReactJS">ReactJS</option>
          <option value="WebDevelopment">Web Development</option>
          <option value="ECommerce">E-Commerce</option>
        </select>
        {!quizFinished ? (
          <div>
            <p>{quizData[selectedCategory][currentQuestionIndex].question}</p>
            {quizData[selectedCategory][currentQuestionIndex].options.map((option, index) => (
              <button key={index} onClick={() => handleAnswer(option)} className="quiz-btn">{option}</button>
            ))}
          </div>
        ) : (
          <p>Your score: {score}/{quizData[selectedCategory].length} <br/> {score > 1 ? "Great Job! 🎉" : "Keep Practicing! 💪"}</p>
        )}
      </section>
    </div>
  );
};

export default Home;
