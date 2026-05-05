import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, pageTransition, staggerContainer } from '../animations/variants';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import OrderCard from '../components/OrderCard';
import { useAuth } from '../context/AuthContext';
import { FiPackage } from 'react-icons/fi';
import api from '../services/api';

// Dummy data for visual presentation
const DUMMY_ORDERS = [
  {
    _id: 'ORD-774291',
    createdAt: '2026-05-01T10:24:00Z',
    totalAmount: 299.99,
    status: 'Shipped',
    items: [
      { name: 'Premium Wireless Headphones', quantity: 1, price: 299.99 }
    ],
    shippingAddress: { address: '123 Tech Lane', city: 'San Francisco', postalCode: '94105', country: 'USA' }
  },
  {
    _id: 'ORD-774182',
    createdAt: '2026-04-28T14:30:00Z',
    totalAmount: 199.50,
    status: 'Delivered',
    items: [
      { name: 'Minimalist Smartwatch', quantity: 1, price: 199.50 }
    ],
    shippingAddress: { address: '123 Tech Lane', city: 'San Francisco', postalCode: '94105', country: 'USA' }
  },
  {
    _id: 'ORD-774501',
    createdAt: '2026-05-05T09:15:00Z',
    totalAmount: 450.00,
    status: 'Processing',
    items: [
      { name: 'Ergonomic Desk Chair', quantity: 1, price: 450.00 }
    ],
    shippingAddress: { address: '123 Tech Lane', city: 'San Francisco', postalCode: '94105', country: 'USA' }
  }
];

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState(DUMMY_ORDERS);
  const [filter, setFilter] = useState('All');

  // Commented out real API call to maintain visual quality
  /*
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get('/orders');
        setOrders(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchOrders();
  }, []);
  */

  const filters = ['All', 'Processing', 'Shipped', 'Delivered'];

  const filteredOrders = orders.filter(order => 
    filter === 'All' ? true : order.status === filter
  );

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <div className="container" style={{ flex: 1, padding: '40px 24px 80px', maxWidth: '800px' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Your Orders</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track and manage your recent purchases.</p>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', overflowX: 'auto', paddingBottom: '8px' }}>
          {filters.map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              style={{ 
                padding: '8px 16px', 
                borderRadius: 'var(--radius-full)',
                border: '1px solid',
                borderColor: filter === f ? 'var(--accent)' : 'var(--border)',
                backgroundColor: filter === f ? 'var(--accent)' : 'transparent',
                color: filter === f ? 'white' : 'var(--text-secondary)',
                fontWeight: 500,
                transition: 'all 0.2s',
                whiteSpace: 'nowrap'
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          {filteredOrders.length > 0 ? (
            filteredOrders.map(order => (
              <OrderCard key={order._id} order={order} />
            ))
          ) : (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-tertiary)', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border)' }}>
              <FiPackage size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
              <h3>No orders found</h3>
              <p>You haven't placed any orders matching this filter.</p>
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
    </motion.div>
  );
};

export default Orders;
