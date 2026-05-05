import React from 'react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--bg-primary)', borderTop: '1px solid var(--border)', padding: '64px 0 32px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '32px', marginBottom: '64px' }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
              Order<span style={{ color: 'var(--accent)' }}>Flow</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '250px' }}>
              The premium e-commerce order management solution for high-growth businesses.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Product</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>Features</li>
              <li>Integrations</li>
              <li>Pricing</li>
              <li>Changelog</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Company</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '16px' }}>Legal</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookie Policy</li>
            </ul>
          </div>
        </div>
        <div style={{ textAlign: 'center', color: 'var(--text-tertiary)', borderTop: '1px solid var(--border-light)', paddingTop: '32px' }}>
          &copy; {new Date().getFullYear()} OrderFlow Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
