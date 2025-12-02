import Router from './router'
import './App.css'
import { CartProvider } from './context/CartContext'

function App() {
  return (
    <CartProvider>
      <Router />
    </CartProvider>
  )
}

export default App
