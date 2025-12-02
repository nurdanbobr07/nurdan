// src/components/layout/Header.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaSearch, FaBars } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import "./Header.css";

export default function Header() {
  const { totalItems, likes = [] } = useCart() || { totalItems: 0, likes: [] };
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value.trim();
    if (query) {
      navigate(`/catalog?q=${encodeURIComponent(query)}`);
    }
  };

  const handleLikeClick = () => {
    navigate('/wishlist');
  };

  // Like tugmasini bosishda — sevimlilarga qo'shish emas, Wishlist sahifasiga o'tish
  // (Sizning so'rovingizga ko'ra)

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">Dily</Link>

        {/* Navigation */}
        <nav className="nav-menu">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/catalog">Catalog</Link></li>
            <li><Link to="/delivery">Delivery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        {/* Search & Icons */}
        <div className="header-right">
          {/* Search */}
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

          {/* Like */}
          <button onClick={handleLikeClick} className="icon-btn like-btn">
            <FaHeart />
            {likes.length > 0 && <span className="badge">{likes.length}</span>}
          </button>

          {/* Cart */}
          <Link to="/cart" className="icon-btn cart-btn">
            <FaShoppingCart />
            {totalItems > 0 && <span className="badge">{totalItems}</span>}
          </Link>

          {/* Mobile Menu */}
          <button className="mobile-menu-btn">
            <FaBars />
          </button>
        </div>
      </div>
    </header>
  );
}