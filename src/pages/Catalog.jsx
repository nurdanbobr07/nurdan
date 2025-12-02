import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import products from '../data/products'
import { useCart } from '../context/CartContext'
import '../styles/Catalog.css'

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Catalog() {
  const q = useQuery().get('q') || '';
  const { addToCart, toggleLike, likes } = useCart() || {};

  const filtered = products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase()));

  return (
    <section className="catalog-section">
      <h1>Our Catalog</h1>
      {filtered.length === 0 ? (
        <div className="catalog-empty">
          <h2>No products found</h2>
          <Link to="/">Back to Home</Link>
        </div>
      ) : (
        <div className="catalog-grid">
          {filtered.map((p) => (
            <article key={p.id} className="catalog-product">
              <Link to={`/info/${p.id}`}>
                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
              </Link>
              <p>{p.description}</p>
              <strong>${p.price}</strong>
              <div className="catalog-actions">
                <button className="add-to-cart-btn" onClick={() => addToCart && addToCart(p, 1)}>Add to cart</button>
                <button className="like-btn-catalog" onClick={() => toggleLike && toggleLike(p.id)} title={`${(likes || []).includes(p.id) ? 'Remove from' : 'Add to'} likes`}>
                  {(likes || []).includes(p.id) ? '♥' : '♡'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
