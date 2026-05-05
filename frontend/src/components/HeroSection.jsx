import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../animations/variants';

const HeroSection = () => {
  return (
    <section style={{ 
      padding: '80px 0', 
      background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)',
      minHeight: 'calc(100vh - 72px)',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '64px', 
        alignItems: 'center' 
      }}>
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          style={{ maxWidth: '600px' }}
        >
          <motion.h1 variants={fadeInUp} style={{ marginBottom: '24px', fontSize: '4rem', lineHeight: 1.1 }}>
            Manage Orders. <br/>
            <span className="text-gradient">Effortlessly.</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} style={{ 
            fontSize: '1.125rem', 
            color: 'var(--text-secondary)', 
            marginBottom: '40px',
            lineHeight: 1.6
          }}>
            Streamline your e-commerce operations with a premium, lightning-fast order management system built for high-growth SaaS environments.
          </motion.p>
          
          <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '16px' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
              Get Started
            </Link>
            <Link to="/products" className="btn btn-outline" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
              View Products
            </Link>
          </motion.div>
        </motion.div>

        {/* Dashboard Mockup built with JSX/CSS */}
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="card"
          style={{ 
            padding: '32px',
            background: 'var(--bg-primary)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: '0 20px 60px rgba(15, 23, 42, 0.08)',
            border: '1px solid var(--border-light)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.25rem' }}>Recent Orders</h3>
            <span style={{ padding: '4px 12px', background: 'var(--accent-light)', color: 'var(--accent)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600 }}>This Week</span>
          </div>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
            <div style={{ flex: 1, padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Total Revenue</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>$24,590.00</div>
            </div>
            <div style={{ flex: 1, padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Active Orders</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>142</div>
            </div>
          </div>

          <div>
            {[
              { id: '#ORD-092', user: 'Alex Morgan', total: '$129.00', status: 'Processing' },
              { id: '#ORD-091', user: 'Sarah Chen', total: '$849.00', status: 'Shipped' },
              { id: '#ORD-090', user: 'James Wilson', total: '$45.00', status: 'Delivered' }
            ].map((order, i) => (
              <div key={i} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '16px 0', 
                borderBottom: i < 2 ? '1px solid var(--border)' : 'none'
              }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{order.id}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{order.user}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600 }}>{order.total}</div>
                  <div style={{ 
                    fontSize: '0.75rem', 
                    color: order.status === 'Processing' ? 'var(--warning)' : 
                           order.status === 'Shipped' ? 'var(--accent)' : 'var(--success)',
                    fontWeight: 600 
                  }}>{order.status}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
