import React from 'react';
import { motion } from 'framer-motion';
import { cardHover } from '../animations/variants';
import { FiShoppingCart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      variants={cardHover}
      initial="rest"
      whileHover="hover"
      className="card"
      style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
    >
      <div style={{ position: 'relative', height: '240px', backgroundColor: 'var(--bg-secondary)' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        {product.stock <= 5 && product.stock > 0 && (
          <span style={{ 
            position: 'absolute', top: '16px', right: '16px', 
            backgroundColor: 'var(--warning-bg)', color: 'var(--warning)', 
            padding: '4px 12px', borderRadius: 'var(--radius-full)', 
            fontSize: '0.75rem', fontWeight: 600 
          }}>
            Only {product.stock} left
          </span>
        )}
        {product.stock === 0 && (
          <span style={{ 
            position: 'absolute', top: '16px', right: '16px', 
            backgroundColor: 'var(--danger-bg)', color: 'var(--danger)', 
            padding: '4px 12px', borderRadius: 'var(--radius-full)', 
            fontSize: '0.75rem', fontWeight: 600 
          }}>
            Out of Stock
          </span>
        )}
      </div>
      <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
          {product.category}
        </div>
        <h3 style={{ fontSize: '1.125rem', marginBottom: '8px' }}>{product.name}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '24px', flex: 1 }}>
          {product.description.length > 80 ? product.description.substring(0, 80) + '...' : product.description}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
            ${product.price.toFixed(2)}
          </div>
          <button 
            className="btn btn-primary" 
            style={{ padding: '8px 16px', borderRadius: 'var(--radius-full)' }}
            disabled={product.stock === 0}
          >
            <FiShoppingCart style={{ marginRight: '8px' }} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
