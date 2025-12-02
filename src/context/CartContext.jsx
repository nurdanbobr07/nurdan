import React, { createContext, useContext, useEffect, useReducer } from 'react';

const CartContext = createContext();

const STORAGE_KEY = 'nurdan_cart_v1';

function cartReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.payload || { items: [], likes: [] };
    case 'ADD': {
      const { product, qty = 1 } = action.payload;
      const existing = state.items.find((it) => it.product.id === product.id);
      let items;
      if (existing) {
        items = state.items.map((it) => it.product.id === product.id ? { ...it, qty: it.qty + qty } : it);
      } else {
        items = [...state.items, { product, qty }];
      }
      return { ...state, items };
    }
    case 'REMOVE': {
      const id = action.payload;
      const items = state.items.filter((it) => it.product.id !== id);
      return { ...state, items };
    }
    case 'SET_QTY': {
      const { id, qty } = action.payload;
      const items = state.items.map((it) => it.product.id === id ? { ...it, qty: qty } : it).filter(it => it.qty > 0);
      return { ...state, items };
    }
    case 'TOGGLE_LIKE': {
      const id = action.payload;
      const likes = state.likes.includes(id) ? state.likes.filter(l => l !== id) : [...state.likes, id];
      return { ...state, likes };
    }
    case 'CLEAR':
      return { items: [], likes: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], likes: [] });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: 'INIT', payload: JSON.parse(raw) });
    } catch (e) {
      console.warn('Failed to read cart from storage', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to write cart to storage', e);
    }
  }, [state]);

  const addToCart = (product, qty = 1) => dispatch({ type: 'ADD', payload: { product, qty } });
  const removeFromCart = (id) => dispatch({ type: 'REMOVE', payload: id });
  const setQty = (id, qty) => dispatch({ type: 'SET_QTY', payload: { id, qty } });
  const toggleLike = (id) => dispatch({ type: 'TOGGLE_LIKE', payload: id });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const totalItems = state.items.reduce((s, it) => s + it.qty, 0);
  const totalPrice = state.items.reduce((s, it) => s + it.qty * (Number(it.product.price) || 0), 0);

  return (
    <CartContext.Provider value={{ ...state, addToCart, removeFromCart, setQty, toggleLike, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

export default CartContext;
