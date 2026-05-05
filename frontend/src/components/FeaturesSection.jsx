import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../animations/variants';
import { FiBox, FiTrendingUp, FiShield, FiZap, FiUsers, FiPieChart } from 'react-icons/fi';

const features = [
  {
    icon: <FiZap size={24} />,
    title: 'Lightning Fast',
    description: 'Built on a modern stack, OrderFlow processes thousands of transactions with zero latency.'
  },
  {
    icon: <FiBox size={24} />,
    title: 'Smart Inventory',
    description: 'Automated stock tracking and low inventory alerts keep your business running smoothly.'
  },
  {
    icon: <FiTrendingUp size={24} />,
    title: 'Real-time Analytics',
    description: 'Beautiful, actionable insights to help you understand your growth and revenue.'
  },
  {
    icon: <FiShield size={24} />,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and secure role-based access for your team.'
  },
  {
    icon: <FiUsers size={24} />,
    title: 'Team Collaboration',
    description: 'Easily manage staff permissions and track who processed which order.'
  },
  {
    icon: <FiPieChart size={24} />,
    title: 'Custom Reports',
    description: 'Export your data or view custom reports tailored to your business needs.'
  }
];

const FeaturesSection = () => {
  return (
    <section style={{ padding: '100px 0', backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 64px' }}
        >
          <h2 style={{ marginBottom: '16px', fontSize: '2.5rem' }}>Everything you need to scale</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem' }}>
            Powerful features designed to reduce manual work and increase your bottom line.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '32px' 
          }}
        >
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              variants={fadeInUp}
              className="card"
              style={{
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border-light)'
              }}
            >
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '12px', 
                backgroundColor: 'var(--accent-light)', 
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
