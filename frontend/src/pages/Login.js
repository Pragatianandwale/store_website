import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';
import '../styles/Auth.css';
import storeImage from '../images/store.png';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('/auth/login', formData);
      login(response.data.token, response.data.user);
      
      // Redirect based on role
      if (response.data.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (response.data.user.role === 'user') {
        navigate('/stores');
      } else if (response.data.user.role === 'store_owner') {
        navigate('/store-owner/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left" style={{ backgroundImage: `url(${storeImage})` }}>
      </div>

      <div className="auth-right">
        <div className="auth-card-modern">
          <div className="auth-icon">
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <circle cx="30" cy="30" r="30" fill="#5B4FE8"/>
              <path d="M30 15L34.635 24.39L45 25.905L37.5 33.21L39.27 43.545L30 38.655L20.73 43.545L22.5 33.21L15 25.905L25.365 24.39L30 15Z" fill="white"/>
            </svg>
          </div>
          
          <h2 className="auth-title">Welcome Back!</h2>
          <p className="auth-description">Login to your account</p>
          
          {error && <div className="error-message">{error}</div>}
          
          <form onSubmit={handleSubmit} className="auth-form-modern">
            <div className="form-group-modern">
              <div className="input-icon">📧</div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email Address"
                className="input-modern"
              />
            </div>
            
            <div className="form-group-modern">
              <div className="input-icon">🔒</div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Password"
                className="input-modern"
              />
            </div>
            
            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>
            </div>
            
            <button type="submit" className="btn-modern-primary" disabled={loading}>
              {loading ? 'Logging in...' : 'Login →'}
            </button>
          </form>
          
          <div className="auth-footer-modern">
            <p>New User?</p>
            <Link to="/signup" className="link-modern">Sign Up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
