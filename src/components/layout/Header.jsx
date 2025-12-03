// src/components/layout/Header.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import "./Header.css";

export default function Header() {
  const { totalItems, likes = [] } = useCart() || { totalItems: 0, likes: [] };
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value.trim();
    if (query) {
      navigate(`/catalog?q=${encodeURIComponent(query)}`);
    }
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  const handleLikeClick = () => {
    navigate('/wishlist');
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  const closeMenu = () => setMobileMenuOpen(false);
  const toggleMenu = () => setMobileMenuOpen(prev => !prev);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenu}>Dily</Link>

        {/* Mobil menyu — header ichida */}
        <nav className={`nav-menu ${mobileMenuOpen ? 'nav-menu--active' : ''}`}>
          <ul>
            <li><Link to="/" onClick={closeMenu}>Home</Link></li>
            <li><Link to="/about" onClick={closeMenu}>About</Link></li>
            <li><Link to="/catalog" onClick={closeMenu}>Catalog</Link></li>
            <li><Link to="/delivery" onClick={closeMenu}>Delivery</Link></li>
            <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
          </ul>
        </nav>

        <div className="header-right">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              name="search"
              placeholder="Search..."
              className="search-input"
            />
            <button type="submit" className="search-btn">
              <FaSearch />
            </button>
          </form>

          <button onClick={handleLikeClick} className="icon-btn like-btn">
            <FaHeart />
            {likes.length > 0 && <span className="badge">{likes.length}</span>}
          </button>

          <Link to="/cart" className="icon-btn cart-btn" onClick={closeMenu}>
            <FaShoppingCart />
            {totalItems > 0 && <span className="badge">{totalItems}</span>}
          </Link>

          <button
            className="mobile-menu-btn"
            onClick={toggleMenu}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}