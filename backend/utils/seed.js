const db = require('../config/database');
const Product = require('../models/Product');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

const seedData = async () => {
  await db.sync({ force: true });

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  await User.create({
    name: 'Admin',
    email: 'admin@ecommerce.com',
    password: hashedPassword,
    role: 'admin'
  });

  // Create demo products
  const products = [
    {
      title: 'Premium Wireless Headphones',
      price: 299.99,
      description: 'Experience crystal-clear sound with our premium wireless headphones featuring noise cancellation and 30-hour battery life.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      category: 'Electronics'
    },
    {
      title: 'Smart Watch Pro',
      price: 199.99,
      description: 'Stay connected and track your fitness with our advanced smartwatch featuring heart rate monitoring and GPS.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      category: 'Electronics'
    },
    {
      title: 'Designer Leather Backpack',
      price: 149.99,
      description: 'Premium leather backpack with multiple compartments and comfortable padded straps for everyday use.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      category: 'Fashion'
    },
    {
      title: 'Modern Ceramic Vase',
      price: 39.99,
      description: 'Stylish ceramic vase with matte finish, perfect for fresh flowers or home decor.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      category: 'Home'
    },
    {
      title: 'Wireless Charging Station',
      price: 59.99,
      description: 'Fast wireless charging station for your smartphone and earbuds with sleek modern design.',
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
      category: 'Electronics'
    },
    {
      title: 'Yoga Mat with Carry Strap',
      price: 49.99,
      description: 'Eco-friendly non-slip yoga mat for home workouts and outdoor exercise.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
      category: 'Fashion'
    },
    {
      title: 'Premium Coffee Maker',
      price: 129.99,
      description: 'Brew café-quality coffee at home with this easy-to-use drip coffee maker.',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
      category: 'Home'
    },
    {
      title: 'Slim Laptop Stand',
      price: 69.99,
      description: 'Portable aluminum laptop stand with adjustable height for better ergonomics.',
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
      category: 'Electronics'
    },
    {
      title: 'Noise Cancelling Earbuds',
      price: 129.99,
      description: 'Compact earbuds with active noise cancellation and rich bass.',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
      category: 'Electronics'
    },
    {
      title: 'Classic Sunglasses',
      price: 79.99,
      description: 'UV-protection sunglasses with timeless style and comfortable fit.',
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
      category: 'Fashion'
    },
    {
      title: 'Soft Throw Blanket',
      price: 59.99,
      description: 'Cozy knit throw blanket for living room or bedroom, available in neutral tones.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
      category: 'Home'
    },
    {
      title: 'Fitness Tracker Band',
      price: 89.99,
      description: 'Lightweight fitness tracker with heart rate monitoring and sleep tracking.',
      image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
      category: 'Electronics'
    },
    {
      title: 'Luxury Candle Set',
      price: 29.99,
      description: 'Scented candle set with a mix of relaxing and energizing fragrances.',
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400&h=400&fit=crop',
      category: 'Home'
    },
    {
      title: 'Retro Denim Jacket',
      price: 119.99,
      description: 'Stylish denim jacket with vintage wash and relaxed fit.',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
      category: 'Fashion'
    },
    {
      title: 'Bluetooth Speaker',
      price: 89.99,
      description: 'Portable Bluetooth speaker with powerful sound and long battery life.',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
      category: 'Electronics'
    },
    {
      title: 'Home Office Desk Lamp',
      price: 49.99,
      description: 'LED desk lamp with adjustable brightness and USB charging port.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      category: 'Home'
    }
  ];

  await Product.bulkCreate(products);
  console.log('✅ Database seeded successfully!');
  process.exit(0);
};

seedData().catch(console.error);
