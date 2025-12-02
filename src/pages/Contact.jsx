// src/pages/Contact.jsx
import React, { useState } from "react";
import { 
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane
} from "react-icons/fa";
import "../styles/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Your message has been sent! We'll reply within 24 hours.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* Hero Banner */}
      <section className="contact-hero">
        <div className="hero-content">
          <h1>Let’s Talk</h1>
          <p>We’re here for you — questions, feedback, or just to say hi.</p>
        </div>
        <div className="hero-image">
          <FaPaperPlane className="hero-icon" />
        </div>
      </section>

      <div className="contact-main">
        {/* Info Section */}
        <div className="contact-info">
          <h2>Contact Information</h2>
          <div className="info-cards">
            <div className="info-card">
              <div className="icon-wrapper"><FaMapMarkerAlt /></div>
              <div className="info-text">
                <h3>Visit Us</h3>
                <p>123 Shopping Street<br />Commerce City, CC 12345</p>
              </div>
            </div>
            <div className="info-card">
              <div className="icon-wrapper"><FaPhoneAlt /></div>
              <div className="info-text">
                <h3>Call Us</h3>
                <p>+1 (555) 123-4567</p>
                <p>Mon–Fri: 9AM–6PM EST</p>
              </div>
            </div>
            <div className="info-card">
              <div className="icon-wrapper"><FaEnvelope /></div>
              <div className="info-text">
                <h3>Email Us</h3>
                <p>support@shophub.com</p>
                <p>sales@shophub.com</p>
              </div>
            </div>
            <div className="info-card">
              <div className="icon-wrapper"><FaClock /></div>
              <div className="info-text">
                <h3>Business Hours</h3>
                <p>Monday–Friday: 9AM–6PM</p>
                <p>Saturday: 10AM–4PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="contact-form">
          <h2>Send Us a Message</h2>
          <div className="form-grid">
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Tell us how we can help..."
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit" className="btn-submit">
            Send Message →
          </button>
        </form>
      </div>

      {/* Social Links */}
      <section className="contact-social">
        <h2>Connect With Us</h2>
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn />
          </a>
        </div>
        <p className="social-desc">Follow us for exclusive deals and updates!</p>
      </section>
    </div>
  );
}