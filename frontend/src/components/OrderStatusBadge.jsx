import React from 'react';

const OrderStatusBadge = ({ status }) => {
  let bgColor, textColor;

  switch (status.toLowerCase()) {
    case 'placed':
      bgColor = 'var(--info-bg)';
      textColor = 'var(--info)';
      break;
    case 'processing':
      bgColor = 'var(--warning-bg)';
      textColor = 'var(--warning)';
      break;
    case 'shipped':
      bgColor = 'var(--accent-light)';
      textColor = 'var(--accent)';
      break;
    case 'delivered':
      bgColor = 'var(--success-bg)';
      textColor = 'var(--success)';
      break;
    default:
      bgColor = 'var(--bg-secondary)';
      textColor = 'var(--text-secondary)';
  }

  return (
    <span style={{
      backgroundColor: bgColor,
      color: textColor,
      padding: '6px 12px',
      borderRadius: 'var(--radius-full)',
      fontSize: '0.75rem',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    }}>
      {status}
    </span>
  );
};

export default OrderStatusBadge;
