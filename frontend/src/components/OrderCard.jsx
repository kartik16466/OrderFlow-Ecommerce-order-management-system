import React from 'react';
import { motion } from 'framer-motion';
import { cardHover } from '../animations/variants';
import OrderStatusBadge from './OrderStatusBadge';

const OrderCard = ({ order }) => {
  const date = new Date(order.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <motion.div variants={cardHover} initial="rest" whileHover="hover" className="card" style={{ marginBottom: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid var(--border)', paddingBottom: '16px' }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: '1.125rem' }}>{order._id}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Placed on {date}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>${order.totalAmount.toFixed(2)}</div>
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      <div>
        <div style={{ fontWeight: 600, marginBottom: '12px' }}>Items</div>
        {order.items.map((item, index) => (
          <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.875rem' }}>
            <div>
              <span style={{ color: 'var(--text-secondary)', marginRight: '8px' }}>{item.quantity}x</span>
              {item.name}
            </div>
            <div style={{ fontWeight: 500 }}>${(item.price * item.quantity).toFixed(2)}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontWeight: 600, marginBottom: '8px' }}>Shipping Address</div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}
        </div>
      </div>
    </motion.div>
  );
};

export default OrderCard;
