import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'

import Login from './pages/Login'
import Register from './pages/Register'
import Shop from './pages/Shop'
import Watches from './pages/Watches'
import Accessories from './pages/Accessories'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'

function Home() {
  return <Hero />
}

function StorePage({ children }) {
  return (
    <div className="min-h-screen bg-[#090d22]">
      <Navbar />
      {children}
    </div>
  )
}

function App() {
  return (
    <Routes>

      <Route
        path="/"
        element={
          <StorePage>
            <Home />
          </StorePage>
        }
      />

      <Route
        path="/shop"
        element={
          <StorePage>
            <Shop />
          </StorePage>
        }
      />

      <Route
        path="/watches"
        element={
          <StorePage>
            <Watches />
          </StorePage>
        }
      />

      <Route
        path="/accessories"
        element={
          <StorePage>
            <Accessories />
          </StorePage>
        }
      />

      <Route
        path="/product/:id"
        element={
          <StorePage>
            <ProductDetails />
          </StorePage>
        }
      />

      <Route
        path="/cart"
        element={
          <StorePage>
            <Cart />
          </StorePage>
        }
      />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

    </Routes>
  )
}

export default App