import React, { useEffect, useState } from "react";
import "./Home.css";

import o1 from "../assets/o1.avif";
import o2 from "../assets/o2.avif";
import o3 from "../assets/o3.jpg";

const images = [o1, o2, o3];

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="hero"
      style={{
        backgroundImage: `url(${images[index]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 1s ease-in-out",
        minHeight: "100vh"
      }}
    >
      <h1>Education Opens up the Mind</h1>
      <p>Start learning today with our online courses.</p>
      <button>Start Course</button>
      <button>All Courses</button>
    </div>
  );
}

export default Hero;
import React from "react";
