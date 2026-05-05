import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { navSlide } from '../animations/variants';
import '../styles/index.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.nav 
      variants={navSlide}
      initial="hidden"
      animate="visible"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-light)',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '72px' }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Order<span style={{ color: 'var(--accent)' }}>Flow</span>
        </Link>

        <div style={{ display: 'flex', gap: '32px', alignItems: 'center', fontWeight: 500 }}>
          <Link to="/" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Home</Link>
          <Link to="/products" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Products</Link>
          {user && (
            <Link to="/orders" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}>Orders</Link>
          )}
        </div>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {user ? (
            <>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Hi, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '8px 16px' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn" style={{ padding: '8px 16px', color: 'var(--text-secondary)' }}>Log in</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
