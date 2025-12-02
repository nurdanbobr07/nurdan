// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaSearch, FaBars } from 'react-icons/fa';
import { IoMdStar, IoMdStarHalf, IoMdStarOutline } from 'react-icons/io';
import { MdLocalShipping, MdPayment, MdSupportAgent, MdAccessTime, MdDeliveryDining, MdMonetizationOn } from 'react-icons/md';
import "../styles/Home.css";
import ast from '../assets/banner/pastki-banner.png';
import samsung from '../assets/home/Samsung.png';
import xiaomi from '../assets/home/Xiaomi.png';
import honor from '../assets/home/Honor.png';
import sony from '../assets/home/Sony.png';
import tefal from '../assets/home/Tefal.png';
import apple from '../assets/home/apple.png';
import products from '../data/products.js';
import imgxiaomi from '../assets/catalog/xiaomi-redmi.png';
import banner from '../assets/banner/banner.png';
// Get first 4 products for Best Sellers
const bestSellers = products.slice(0, 4);

// Get next 4 products for New Arrivals
const newArrivals = products.slice(4, 8);

// Brand logos - using imported images
const getBrandLogo = (brandName) => {
  const logoMap = {
    "Apple": apple,
    "Samsung": samsung,
    "Xiaomi": xiaomi,
    "Honor": honor,
    "Sony": sony,
    "Tefal": tefal
  };
  return logoMap[brandName] || apple;
};

const brands = [
  { name: "Apple" },
  { name: "Samsung" },
  { name: "Xiaomi" },
  { name: "Honor" },
  { name: "Sony" },
  { name: "Tefal" }
];

export default function Home() {
  const navigate = useNavigate(); // ✅ useNavigate dan foydalanish

  const [likes, setLikes] = useState(() => {
    try {
      const raw = localStorage.getItem('home_likes');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('home_likes', JSON.stringify(likes));
    } catch (e) {
      // ignore
    }
  }, [likes]);

  const toggleLike = (id) => {
    setLikes(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>Discounts from Dily</h1>
          <h2>On Samsung Smartphones</h2>
          <Link to="/catalog" className="btn-primary">Discover More</Link>
        </div>
        <div className="hero-image">
            <img src={banner} alt="Hero Banner" />
        </div>
      </section>

      {/* Best Sellers */}
      <section className="best-sellers">
        <div className="section-header">
          <h2>Best Sellers</h2>
          <Link to="/catalog" className="view-all">View All →</Link>
        </div>
        <div className="products-grid">
          {bestSellers.map((product) => (
            <div key={product.id} className="product-card" onClick={() => navigate(`/info/${product.id}`)}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <button 
                  className="like-btn" 
                  onClick={(e) => { e.stopPropagation(); toggleLike(product.id); }}
                  aria-pressed={(likes||[]).includes(product.id)}
                >
                  <FaHeart 
                    style={{ 
                      fill: (likes || []).includes(product.id) ? '#ef4444' : 'none',
                      color: (likes || []).includes(product.id) ? '#ef4444' : '#999' 
                    }} 
                  />
                </button>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`star ${i < product.rating ? 'filled' : ''}`}>
                      {i < product.rating ? <IoMdStar /> : i < product.rating + 0.5 ? <IoMdStarHalf /> : <IoMdStarOutline />}
                    </span>
                  ))}
                  <span className="review-count">({product.reviews})</span>
                </div>
                <div className="price">${product.price}</div>
                <button 
                  className="buy-btn" 
                  onClick={(e) => { e.stopPropagation(); navigate(`/info/${product.id}`); }}
                >
                  Buy <span>🛒</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="new-arrivals">
        <div className="section-header">
          <h2>New Arrivals</h2>
          <Link to="/catalog" className="view-all">View All →</Link>
        </div>
        <div className="products-grid">
          {newArrivals.map((product) => (
            <div key={product.id} className="product-card" onClick={() => navigate(`/info/${product.id}`)}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <button 
                  className="like-btn" 
                  onClick={(e) => { e.stopPropagation(); toggleLike(product.id); }}
                  aria-pressed={(likes||[]).includes(product.id)}
                >
                  <FaHeart 
                    style={{ 
                      fill: (likes || []).includes(product.id) ? '#ef4444' : 'none',
                      color: (likes || []).includes(product.id) ? '#ef4444' : '#999' 
                    }} 
                  />
                </button>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`star ${i < product.rating ? 'filled' : ''}`}>
                      {i < product.rating ? <IoMdStar /> : i < product.rating + 0.5 ? <IoMdStarHalf /> : <IoMdStarOutline />}
                    </span>
                  ))}
                  <span className="review-count">({product.reviews})</span>
                </div>
                <div className="price">${product.price}</div>
                <button 
                  className="buy-btn" 
                  onClick={(e) => { e.stopPropagation(); navigate(`/info/${product.id}`); }}
                >
                  Buy <span>🛒</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promo Banners */}
      <section className="promo-banners">
        <div className="promo-card green">
          <div className="promo-content">
            <h3>Cashback on every purchase!</h3>
            <div className="discounts">
              <span className="badge">10%</span>
              <span className="badge">15%</span>
              <span className="badge">5%</span>
            </div>
          </div>
          <div className="promo-icon">
            <span>→</span>
          </div>
        </div>
        <div className="promo-card orange">
          <div className="promo-content">
            <h3>Express delivery in 2 hours</h3>
            <div className="delivery-info">
              
            </div>
          </div>
          <div className="promo-icon">
            <span>→</span>
          </div>
        </div>
      </section>

      {/* iPhone Slider */}
      <section className="iphone-slider">
        <div className="slider-container">
          <div className="slider-content">
            <h2>New iPhone 12</h2>
            <p>Now available in new colors</p>
            <p className="availability">Already in stock</p>
            <Link to="/catalog" className="btn-primary">Buy Now</Link>
          </div>
          <div className="slider-images">
            <img src={ast} alt="iPhone 12 Banner" className="banner-img" />
          </div>
         
        </div>
      </section>

      {/* Popular Brands */}
      <section className="popular-brands">
        <div className="section-header">
          <h2>Popular Brands</h2>
          <Link to="/catalog" className="view-all">View All →</Link>
        </div>
        <div className="brands-grid">
          {brands.map((brand, index) => (
            <div key={index} className="brand-card">
              <img src={getBrandLogo(brand.name)} alt={brand.name} className="brand-logo" />
              <p className="brand-name">{brand.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Be the first! - Newsletter */}
      <section className="newsletter-section">
        <div className="newsletter-container">
          <div className="newsletter-content">
            <h2>Be the first!</h2>
            <p>Subscribe to receive exclusive offers and updates on new arrivals.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button type="submit" className="btn-primary">Subscribe</button>
            </form>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">
                <MdLocalShipping />
              </div>
              <p>Convenient delivery</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <MdPayment />
              </div>
              <p>Any payment method</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <MdSupportAgent />
              </div>
              <p>Guaranteed service</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <MdAccessTime />
              </div>
              <p>Fast exchange & refund</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <MdDeliveryDining />
              </div>
              <p>Express delivery</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <MdMonetizationOn />
              </div>
              <p>Best prices</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}