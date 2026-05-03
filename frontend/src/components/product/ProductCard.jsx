import { Link } from 'react-router-dom'
import { FiHeart } from 'react-icons/fi'
import { useCart } from '../../hooks/useCart'
import toast from 'react-hot-toast'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id)
      toast.success(`${product.title} added to cart!`)
    } catch (error) {
      toast.error('Failed to add to cart')
    }
  }

  return (
    <div className="product-card group">
      <div className="relative overflow-hidden rounded-xl mb-4">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <button className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200">
          <FiHeart className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      
      <div className="space-y-3">
        <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.title}
        </h3>
        
        <p className="text-gray-600 text-sm line-clamp-2 h-12">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary-600">
            ${product.price}
          </span>
          
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
            In Stock
          </span>
        </div>
      </div>
      
      <button
        onClick={handleAddToCart}
        className="w-full mt-6 btn-primary"
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
