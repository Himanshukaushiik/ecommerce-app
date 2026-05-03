import { useState, useEffect } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export const useCart = () => {
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  const fetchCart = async () => {
    if (!user) return
    setLoading(true)
    try {
      const { data } = await api.get('/cart')
      setCart(data)
    } catch (error) {
      console.error('Failed to fetch cart:', error)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = async (productId, quantity = 1) => {
    try {
      await api.post('/cart', { productId, quantity })
      await fetchCart()
    } catch (error) {
      console.error('Failed to add to cart:', error)
      throw error
    }
  }

  const updateCartItem = async (productId, quantity) => {
    try {
      await api.put(`/cart/${productId}`, { quantity })
      await fetchCart()
    } catch (error) {
      console.error('Failed to update cart:', error)
      throw error
    }
  }

  const removeFromCart = async (productId) => {
    try {
      await api.delete(`/cart/${productId}`)
      await fetchCart()
    } catch (error) {
      console.error('Failed to remove from cart:', error)
      throw error
    }
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.Product.price * item.quantity), 0)
  }

  useEffect(() => {
    fetchCart()
  }, [user])

  return {
    cart,
    loading,
    addToCart,
    updateCartItem,
    removeFromCart,
    getCartTotal,
    refetch: fetchCart
  }
}
