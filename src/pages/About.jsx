// src/pages/About.jsx
import React from 'react';
import { FaRocket, FaUsers, FaGlobe, FaAward, FaHeart } from 'react-icons/fa';
import "../styles/About.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>About Dily</h1>
          <p>We’re building the future of online shopping — simple, fast, and customer-first.</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-section">
        <div className="container">
          <div className="section-grid">
            <div className="text-content">
              <h2>Our Mission</h2>
              <p>
                To empower customers with seamless access to high-quality electronics, fashion, and lifestyle products — all from the comfort of their home.
              </p>
              <p>
                We believe shopping should be joyful, trustworthy, and frictionless. That’s why we focus on fast delivery, genuine products, and 24/7 support.
              </p>
            </div>
            <div className="icon-content">
              <FaRocket className="section-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-section light">
        <div className="container">
          <div className="section-grid reverse">
            <div className="icon-content">
              <FaHeart className="section-icon" />
            </div>
            <div className="text-content">
              <h2>Our Values</h2>
              <ul className="values-list">
                <li><strong>Customer First</strong> – You come before everything.</li>
                <li><strong>Integrity</strong> – Honest pricing, real reviews, no tricks.</li>
                <li><strong>Innovation</strong> – We evolve with technology and trends.</li>
                <li><strong>Sustainability</strong> – Eco-friendly packaging & responsible sourcing.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <FaUsers className="stat-icon" />
              <h3>50K+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-item">
              <FaGlobe className="stat-icon" />
              <h3>120+</h3>
              <p>Product Brands</p>
            </div>
            <div className="stat-item">
              <FaAward className="stat-icon" />
              <h3>99.8%</h3>
              <p>Positive Reviews</p>
            </div>
            <div className="stat-item">
              <FaRocket className="stat-icon" />
              <h3>2 hrs</h3>
              <p>Fastest Delivery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Commitment */}
      <section className="about-section">
        <div className="container">
          <div className="section-grid">
            <div className="text-content">
              <h2>Our Commitment</h2>
              <p>
                Every product on Dily is verified for authenticity. Our team works tirelessly to ensure you get exactly what you see — no surprises.
              </p>
              <p>
                From warehouse to doorstep, we track every step so you don’t have to worry.
              </p>
            </div>
            <div className="icon-content">
              <FaUsers className="section-icon" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}