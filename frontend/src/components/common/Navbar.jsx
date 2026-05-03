import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi'
import { useCart } from '../../hooks/useCart'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout, loading } = useAuth()
  const { cart, getCartTotal } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleLogout = () => {
    logout()
    navigate('/')
    setMobileOpen(false)
  }

  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
          ShopSphere
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className={`hover:text-primary-600 transition-colors ${location.pathname === '/' && 'text-primary-600 font-semibold'}`}>
            Home
          </Link>
          <Link to="/products" className={`hover:text-primary-600 transition-colors ${location.pathname === '/products' && 'text-primary-600 font-semibold'}`}>
            Products
          </Link>
          {user && (
            <>
              <Link to="/cart" className="relative flex items-center space-x-2 hover:text-primary-600 transition-colors">
                <FiShoppingCart size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white  rounded-full h-5 w-5 flex items-center justify-center text-xs">
                    {cartCount}
                  </span>
                )}
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:text-primary-600 transition-colors">
                  Admin
                </Link>
              )}
            </>
          )}
          <div className="flex items-center space-x-2">
            {user ? (
              <>
                <span className="text-sm font-medium">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="btn-primary text-sm px-4 py-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium hover:text-primary-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-sm px-4 py-2"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-4 pb-4 space-y-4 border-t border-white/20 pt-4">
          <Link to="/" className="block py-2 hover:text-primary-600" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/products" className="block py-2 hover:text-primary-600" onClick={() => setMobileOpen(false)}>Products</Link>
          {user && (
            <>
              <Link to="/cart" className="block py-2 hover:text-primary-600  items-center" onClick={() => setMobileOpen(false)}>
                Cart ({cartCount})
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="block py-2 hover:text-primary-600" onClick={() => setMobileOpen(false)}>Admin</Link>
              )}
              <button onClick={handleLogout} className="block w-full text-left py-2 hover:text-primary-600">Logout</button>
            </>
          )}
          {!user && !loading && (
            <>
              <Link to="/login" className="block py-2 hover:text-primary-600" onClick={() => setMobileOpen(false)}>Login</Link>
              <Link to="/register" className="block py-2 hover:text-primary-600" onClick={() => setMobileOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar
