import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fadeInUp, pageTransition } from '../animations/variants';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const result = await login(email, password);
    if (result.success) {
      navigate('/orders');
    } else {
      setError(result.error);
    }
  };

  return (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="container" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div variants={fadeInUp} className="card" style={{ width: '100%', maxWidth: '450px', padding: '40px' }}>
          <h2 style={{ marginBottom: '8px', textAlign: 'center' }}>Welcome back</h2>
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '32px' }}>
            Enter your credentials to access your account.
          </p>

          {error && (
            <div style={{ padding: '12px', backgroundColor: 'var(--danger-bg)', color: 'var(--danger)', borderRadius: 'var(--radius-md)', marginBottom: '24px', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label" htmlFor="email">Email</label>
              <input 
                type="email" 
                id="email" 
                className="input-field" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                placeholder="name@company.com"
              />
            </div>
            <div className="input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <label className="input-label" htmlFor="password">Password</label>
                <Link to="#" style={{ fontSize: '0.875rem', color: 'var(--accent)' }}>Forgot password?</Link>
              </div>
              <input 
                type="password" 
                id="password" 
                className="input-field" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                placeholder="••••••••"
              />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }}>
              Sign In
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-secondary)' }}>
            Don't have an account? <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 500 }}>Sign up</Link>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Login;
