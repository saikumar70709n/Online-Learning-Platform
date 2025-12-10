import { BrowserRouter as Router, Route, Routes, Navigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import ForgotPassword from "./pages/ForgotPassword";
import AuthPage from "./pages/AuthPage";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import ContactUs from "./pages/ContactUs";
import Logout from "./pages/Logout";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load user from localStorage when app loads
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
        <Route path="/courses" element={user ? <Courses /> : <Navigate to="/login" />} />
        <Route path="/about" element={user ? <About /> : <Navigate to="/login" />} />
        <Route path="/contact" element={user ? <ContactUs /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
