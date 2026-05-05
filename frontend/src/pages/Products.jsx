import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, pageTransition, staggerContainer } from '../animations/variants';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import api from '../services/api';
import { FiSearch, FiFilter } from 'react-icons/fi';

// Placeholder data for demonstration (real API would be called here)
const DUMMY_PRODUCTS = [
  {
    _id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-fidelity audio with active noise cancellation and 30-hour battery life.',
    price: 299.99,
    category: 'Electronics',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: '2',
    name: 'Minimalist Smartwatch',
    description: 'Track your health and stay connected with this sleek, lightweight smartwatch.',
    price: 199.50,
    category: 'Wearables',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: '3',
    name: 'Ergonomic Desk Chair',
    description: 'Premium mesh back with adjustable lumbar support for all-day comfort.',
    price: 450.00,
    category: 'Furniture',
    stock: 3,
    image: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: '4',
    name: 'Mechanical Keyboard Pro',
    description: 'Tactile switches and customizable RGB lighting for the ultimate typing experience.',
    price: 149.99,
    category: 'Accessories',
    stock: 0,
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: '5',
    name: 'Ultra-slim Laptop Stand',
    description: 'Aircraft-grade aluminum stand that folds flat for travel.',
    price: 59.99,
    category: 'Accessories',
    stock: 120,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80'
  },
  {
    _id: '6',
    name: '4K Creator Monitor',
    description: 'Color-accurate 27-inch display designed for creative professionals.',
    price: 699.00,
    category: 'Electronics',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'
  }
];

const Products = () => {
  const [products, setProducts] = useState(DUMMY_PRODUCTS); // Using dummy data for smooth UI presentation initially
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Commented out real API call to maintain visual quality with Unsplash images
  /*
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProducts();
  }, []);
  */

  const categories = ['All', ...new Set(DUMMY_PRODUCTS.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <div className="container" style={{ flex: 1, padding: '40px 24px 80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Our Collection</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Premium products designed for modern professionals.</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1', minWidth: '300px' }}>
            <FiSearch style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="input-field" 
              style={{ paddingLeft: '48px', borderRadius: 'var(--radius-full)' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px' }}>
            {categories.map(category => (
              <button 
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid',
                  borderColor: selectedCategory === category ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: selectedCategory === category ? 'var(--accent)' : 'transparent',
                  color: selectedCategory === category ? 'white' : 'var(--text-secondary)',
                  fontWeight: 500,
                  transition: 'all 0.2s',
                  whiteSpace: 'nowrap'
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
            gap: '32px' 
          }}
        >
          {filteredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-tertiary)' }}>
            <FiBox size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <h3>No products found</h3>
            <p>Try adjusting your search or filters.</p>
          </div>
        )}
      </div>

      <Footer />
    </motion.div>
  );
};

export default Products;
