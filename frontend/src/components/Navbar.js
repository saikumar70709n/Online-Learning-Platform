import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const NavigationBar = () => {
  const user = JSON.parse(localStorage.getItem("user")); // Check user authentication

  return (
    <nav className="navbar">
      <div className="logo">ONLINE LEARNING PLATFORM</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/courses">All Courses</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>

        {/* Show Logout if user is logged in, otherwise show Login */}
        {user ? (
          <li><Link to="/logout" className="logout-btn">Logout</Link></li>
        ) : (
          <li><Link to="/login" className="login-btn">Login</Link></li>
        )}
      </ul>
    </nav>
  );
};

export default NavigationBar;
