// src/pages/Wishlist.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/Wishlist.css';

export default function Wishlist() {
  const navigate = useNavigate();
  const { likes = [], toggleLike, addToCart } = useCart();

  // Agar context yo'q bo'lsa — empty array qaytarish
  if (!toggleLike || !addToCart) {
    return (
      <div className="wishlist-page">
        <p>Loading...</p>
      </div>
    );
  }

  const likedProducts = products.filter(p => likes.includes(p.id));

  if (likedProducts.length === 0) {
    return (
      <section className="wishlist-empty-section">
        <h1>Your Wishlist</h1>
        <div className="empty-state">
          <h2>Nothing here yet</h2>
          <p>Add items to your wishlist by clicking ❤️ on product cards.</p>
          <Link to="/catalog" className="btn-primary">Browse Products</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="wishlist-section">
      <h1>Your Wishlist</h1>
      <div className="wishlist-grid">
        {likedProducts.map((product) => (
          <div key={product.id} className="wishlist-item">
            <img src={product.image} alt={product.name} />
            <div className="item-info">
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <div className="actions">
                <button 
                  className="btn-add" 
                  onClick={() => addToCart(product, 1)}
                >
                  Add to Cart
                </button>
                <button 
                  className="btn-remove" 
                  onClick={() => toggleLike(product.id)}
                >
                  Remove
                </button>
                <button 
                  className="btn-view" 
                  onClick={() => navigate(`/info/${product.id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}