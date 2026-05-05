import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../animations/variants';

const StatsSection = () => {
  return (
    <section style={{ padding: '80px 0', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          style={{ 
            background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))',
            borderRadius: 'var(--radius-xl)',
            padding: '64px',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-around',
            boxShadow: '0 20px 40px rgba(99, 102, 241, 0.3)'
          }}
        >
          <motion.div variants={fadeInUp} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '8px' }}>99.9%</div>
            <div style={{ fontSize: '1.125rem', opacity: 0.9 }}>Uptime SLA</div>
          </motion.div>
          <motion.div variants={fadeInUp} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '8px' }}>50M+</div>
            <div style={{ fontSize: '1.125rem', opacity: 0.9 }}>Orders Processed</div>
          </motion.div>
          <motion.div variants={fadeInUp} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '8px' }}>24/7</div>
            <div style={{ fontSize: '1.125rem', opacity: 0.9 }}>Expert Support</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
