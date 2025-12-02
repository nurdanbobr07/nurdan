import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import '../styles/Cart.css'

export default function Cart() {
  const { items, totalItems, totalPrice, setQty, removeFromCart, clearCart } = useCart() || {};

  if (!items) return null;

  return (
    <section className="cart-page">
      <div className="cart-header">
        <h1>Your Cart ({totalItems})</h1>
        <Link to="/" className="cart-link">Continue shopping</Link>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/catalog">Go to Catalog</Link>
        </div>
      ) : (
        <>
          <div className="cart-container">
            <div className="cart-table-wrapper">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => (
                    <tr key={it.product.id}>
                      <td>
                        <Link to={`/info/${it.product.id}`} className="product-link">{it.product.name}</Link>
                      </td>
                      <td className="price-cell">${it.product.price}</td>
                      <td>
                        <input 
                          type="number" 
                          min="1" 
                          value={it.qty} 
                          onChange={(e) => setQty(it.product.id, Number(e.target.value) || 1)} 
                          className="qty-input"
                        />
                      </td>
                      <td className="price-cell">${(it.qty * it.product.price).toFixed(2)}</td>
                      <td>
                        <button onClick={() => removeFromCart(it.product.id)} className="remove-btn">Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="cart-summary">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <div className="summary-row">
                <span>Tax:</span>
                <span>$0</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
              <button className="clear-cart-btn" onClick={() => clearCart()}>Clear Cart</button>
            </div>
          </div>

          <div className="cart-actions">
            <div className="cart-actions-left">
              <Link to="/catalog" className="continue-shopping-btn">← Continue Shopping</Link>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
