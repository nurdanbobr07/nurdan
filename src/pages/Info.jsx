import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import '../styles/Info.css'

export default function Info() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => String(p.id) === String(id));
  const { addToCart, toggleLike, likes } = useCart() || {};

  if (!product) {
    return (
      <section className="info-page">
        <div className="info-not-found">
          <h1>Product not found</h1>
          <button onClick={() => navigate(-1)} className="back-button">← Go back</button>
        </div>
      </section>
    )
  }

  const isLiked = (likes || []).includes(product.id);

  return (
    <section className="info-page">
      <div className="info-container">
        <div className="info-image-section">
          <div className="info-image-main">
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        <div className="info-details">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          
          <div className="price-section">
            <span className="info-price">${product.price}</span>
            <span className="price-badge">In Stock</span>
          </div>

          {product.specs && product.specs.length > 0 && (
            <div className="specs-section">
              <h3>Specifications</h3>
              <ul>
                {product.specs.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}

          <div className="info-actions">
            <button className="add-to-cart" onClick={() => addToCart && addToCart(product, 1)}>
              🛒 Add to Cart
            </button>
            <button 
              className={`like-icon ${isLiked ? 'liked' : ''}`} 
              onClick={() => toggleLike && toggleLike(product.id)}
              title={isLiked ? 'Remove from likes' : 'Add to likes'}
            >
              {isLiked ? '♥' : '♡'}
            </button>
          </div>

          <button onClick={() => navigate(-1)} className="back-button">← Go back</button>
        </div>
      </div>
    </section>
  )
}
