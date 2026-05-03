import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import LoadingSpinner from '../components/common/LoadingSpinner'
import api from '../services/api'
import { useCart } from '../hooks/useCart'
import toast from 'react-hot-toast'
import { IoArrowBack, IoHeart } from 'react-icons/io5'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const [addingToCart, setAddingToCart] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`)
      setProduct(data)
    } catch (error) {
      toast.error('Failed to load product details')
      navigate('/products')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async () => {
    if (quantity > 0) {
      setAddingToCart(true)
      try {
        await addToCart(product.id, quantity)
        toast.success(`Added ${quantity} item(s) to cart`)
        setQuantity(1)
      } catch (error) {
        toast.error('Failed to add to cart')
      } finally {
        setAddingToCart(false)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-2xl text-gray-500">Product not found</p>
        <button
          onClick={() => navigate('/products')}
          className="btn-primary flex items-center gap-2"
        >
          <IoArrowBack /> Back to Products
        </button>
      </div>
    )
  }

  const inStock = product.stock > 0
  const maxQuantity = Math.min(quantity + 10, product.stock)

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold mb-8 transition-colors"
      >
        <IoArrowBack size={20} />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 h-96 lg:h-auto">
          <img
            src={product.image || 'https://via.placeholder.com/400'}
            alt={product.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  {product.title}
                </h1>
                <p className="text-sm text-gray-500 font-medium">
                  Category: {product.category}
                </p>
              </div>
              <button className="p-3 rounded-full hover:bg-gray-100 transition-colors">
                <IoHeart size={24} className="text-gray-400" />
              </button>
            </div>

            {/* Price and Stock */}
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                ${product.price.toFixed(2)}
              </span>
              {inStock && (
                <span className="text-sm font-semibold px-3 py-1 bg-green-100 text-green-700 rounded-full">
                  In Stock ({product.stock} available)
                </span>
              )}
            </div>

            {!inStock && (
              <span className="text-sm font-semibold px-3 py-1 bg-red-100 text-red-700 rounded-full inline-block">
                Out of Stock
              </span>
            )}
          </div>

          {/* Description */}
          <div className="border-t border-b border-gray-200 py-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Quantity Selector and Add to Cart */}
          {inStock && (
            <div className="flex items-center gap-4">
              <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-50 font-bold"
                >
                  −
                </button>
                <span className="px-6 py-3 font-semibold min-w-16 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                  className="px-4 py-3 text-gray-600 hover:bg-gray-50 font-bold"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="flex-1 btn-primary py-4 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
            </div>
          )}

          {/* Product Features */}
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-6 border border-primary-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Why Choose This?</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span className="text-primary-600 font-bold">✓</span>
                <span className="text-gray-700">Premium Quality</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary-600 font-bold">✓</span>
                <span className="text-gray-700">Fast Shipping</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary-600 font-bold">✓</span>
                <span className="text-gray-700">30-Day Returns</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary-600 font-bold">✓</span>
                <span className="text-gray-700">Secure Checkout</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
