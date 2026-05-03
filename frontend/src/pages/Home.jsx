import { useState, useEffect } from 'react'
import ProductCard from '../components/product/ProductCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import api from '../services/api'
import toast from 'react-hot-toast'

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [categories] = useState(['All', 'Electronics', 'Fashion', 'Home'])

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      console.log('Fetching products from:', api.defaults.baseURL + '/products?limit=16')
      const { data } = await api.get('/products', {
        params: { limit: 16 }
      })
      console.log('API Response:', data)
      setFeaturedProducts(data.products)
    } catch (error) {
      console.error('API Error:', error)
      console.error('API Error response:', error.response?.status, error.response?.data)
      toast.error('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <section className="text-center mb-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-gray-900 to-primary-700 bg-clip-text text-transparent mb-6 animate-float">
            Premium Shopping
            <span className="block text-4xl md:text-5xl mt-4">Experience Awaits</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover curated collections of high-quality products designed for modern lifestyles.
          </p>
          <a href="/products" className="btn-primary text-lg px-8 py-4 inline-block">
            Shop Collection
          </a>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mb-20">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-primary-600 bg-clip-text text-transparent">
            Featured Products
          </h2>
          <a href="/products" className="btn-primary px-8 py-3 mt-4 md:mt-0">
            View All
          </a>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
