import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/product/ProductCard'
import LoadingSpinner from '../components/common/LoadingSpinner'
import api from '../services/api'
import toast from 'react-hot-toast'

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({})
  const category = searchParams.get('category') || 'All'
  const page = parseInt(searchParams.get('page')) || 1

  useEffect(() => {
    fetchProducts()
  }, [category, page])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const params = { page, limit: 12 }
      if (category !== 'All') params.category = category
      
      const { data } = await api.get('/products', { params })
      setProducts(data.products)
      setPagination(data.pagination)
    } catch (error) {
      toast.error('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryChange = (newCategory) => {
    setSearchParams({ category: newCategory, page: '1' })
  }

  const handlePageChange = (newPage) => {
    setSearchParams({ category, page: newPage.toString() })
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Filters */}
        <div className="lg:w-64 flex-shrink-0">
          <h3 className="text-2xl font-bold mb-8">Categories</h3>
          <div className="space-y-3">
            {['All', 'Electronics', 'Fashion', 'Home'].map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                  category === cat
                    ? 'border-primary-600 bg-primary-50 text-primary-600 font-semibold shadow-md'
                    : 'border-transparent hover:border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-primary-600 bg-clip-text text-transparent">
              {category} Products
            </h2>
            <div className="text-sm text-gray-600">
              Showing page {page} of {pagination.pages}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <LoadingSpinner />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-500 mb-4">No products found</p>
              <button
                onClick={() => handleCategoryChange('All')}
                className="btn-primary px-6 py-2"
              >
                View All Products
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex items-center justify-center space-x-2">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => handlePageChange(p)}
                      className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                        page === p
                          ? 'bg-primary-600 text-white shadow-lg'
                          : 'bg-white/50 hover:bg-white border border-gray-200 hover:shadow-md'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Products
