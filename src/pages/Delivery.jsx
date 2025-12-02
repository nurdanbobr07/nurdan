// src/pages/Delivery.jsx
import React from 'react';
import { 
  FaTruck, 
  FaCheckCircle, 
  FaClock, 
  FaMapMarkerAlt,
  FaShieldAlt,
  FaGift
} from 'react-icons/fa';
import "../styles/Delivery.css";

export default function Delivery() {
  return (
    <div className="delivery-page">
      {/* Hero */}
      <section className="delivery-hero">
        <h1>Fast & Reliable Delivery</h1>
        <p>We bring your favorite products right to your doorstep — quickly and safely.</p>
      </section>

      {/* How It Works */}
      <section className="delivery-section">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon"><FaTruck /></div>
              <h3>1. Order Online</h3>
              <p>Choose your products and checkout securely.</p>
            </div>
            <div className="step-card">
              <div className="step-icon"><FaClock /></div>
              <h3>2. We Prepare</h3>
              <p>Our team packs your order with care.</p>
            </div>
            <div className="step-card">
              <div className="step-icon"><FaMapMarkerAlt /></div>
              <h3>3. Fast Delivery</h3>
              <p>Get your order in as little as 2 hours!</p>
            </div>
            <div className="step-card">
              <div className="step-icon"><FaCheckCircle /></div>
              <h3>4. Enjoy!</h3>
              <p>Unbox and enjoy your new purchase.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Info */}
      <section className="delivery-info">
        <div className="container">
          <h2>Delivery Options</h2>
          <div className="options-grid">
            <div className="option-card">
              <h3>Express Delivery</h3>
              <p><strong>2 hours</strong> — For urgent orders</p>
              <p>Available in major cities</p>
              <span className="price-tag">$4.99</span>
            </div>
            <div className="option-card">
              <h3>Standard Delivery</h3>
              <p><strong>1–3 business days</strong></p>
              <p>Free on orders over $50</p>
              <span className="price-tag">Free</span>
            </div>
            <div className="option-card">
              <h3>Same-Day Delivery</h3>
              <p><strong>Before 8 PM</strong></p>
              <p>Order before 2 PM</p>
              <span className="price-tag">$2.99</span>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="delivery-guarantees">
        <div className="container">
          <h2>Our Guarantees</h2>
          <div className="guarantees-grid">
            <div className="guarantee-item">
              <FaShieldAlt className="guarantee-icon" />
              <h3>Secure Packaging</h3>
              <p>All items are packed with protective materials.</p>
            </div>
            <div className="guarantee-item">
              <FaGift className="guarantee-icon" />
              <h3>Gift Wrapping</h3>
              <p>Add gift wrap at checkout — free of charge!</p>
            </div>
            <div className="guarantee-item">
              <FaTruck className="guarantee-icon" />
              <h3>Track Your Order</h3>
              <p>Real-time tracking from warehouse to doorstep.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}