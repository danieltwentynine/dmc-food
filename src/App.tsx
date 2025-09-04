import { GlobalCss } from './styles'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './contexts/CartContext'
import Home from './pages/Home'
import RestaurantPage from './pages/Restaurante'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <GlobalCss />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurante/:id" element={<RestaurantPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
