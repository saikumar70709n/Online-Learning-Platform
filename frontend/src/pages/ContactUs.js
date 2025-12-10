import React, { useState } from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import "./ContactUs.css";


const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const isFormValid = () => {
    return formData.name && formData.email && formData.subject && formData.message;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData), // ✅ Corrected variable
      });
    

      if (response.ok) {
        alert("Message Sent Successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error, try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="contact-box">
        <div className="form-container">
          <h2>Contact Us</h2>
          <p>Feel free to reach out to us for any inquiries!</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              aria-label="Your Name"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              aria-label="Your Email"
              required
            />
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              aria-label="Subject"
              required
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="4"
              aria-label="Your Message"
              required
            ></textarea>

            <button type="submit" disabled={!isFormValid() || loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        <div className="info-container">
          <p>📍 534320 Penugonda, Ap, India</p>
          <p>📞 +91 9177605366</p>
          <p>✉️ saikumarbhai59@gmail.com</p>

          <div className="social-icons">
            <a href="https://www.facebook.com/saikumar.ramoju.33/"><FaFacebook /></a>
            <a href="https://x.com/home"><FaTwitter /></a>
            <a href="https://www.instagram.com/born__2__hurt/"><FaInstagram /></a>
          </div>
        </div>
      </div>

      <iframe
        title="Google Map"
        className="map"
        src="https://www.google.com/maps/embed?pb=!1m18..."
        loading="lazy"
      ></iframe>

      <footer>
        <p>All Access Membership</p>
        <button>Subscribe & Save</button>
      </footer>
    </div>
  );
};

export default ContactUs;
