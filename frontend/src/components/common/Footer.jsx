const Footer = () => {
  return (
    <footer className="glass mt-20 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
            ShopSphere
          </h3>
          <p className="text-gray-600 mb-4">
            Your premium shopping destination for quality products and exceptional service.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-primary-600 transition-colors">Home</a></li>
            <li><a href="/products" className="hover:text-primary-600 transition-colors">Products</a></li>
            <li><a href="/cart" className="hover:text-primary-600 transition-colors">Cart</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4">Customer Care</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-primary-600 transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-primary-600 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-primary-600 transition-colors">Returns</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4">Stay Connected</h4>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-all duration-200">
              {/* Social icons */}
            </a>
            <a href="#" className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-all duration-200">
              {/* Social icons */}
            </a>
          </div>
        </div>
      </div>
      
      <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-gray-600">
        © 2024 ShopSphere. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer

