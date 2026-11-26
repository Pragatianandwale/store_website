import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';
import '../styles/Auth.css';
import storeImage from '../images/store.png';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (formData.name.trim().length < 20) {
      newErrors.name = 'Name must be at least 20 characters';
    } else if (formData.name.trim().length > 60) {
      newErrors.name = 'Name must not exceed 60 characters';
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    
    if (formData.password.length < 8 || formData.password.length > 16) {
      newErrors.password = 'Password must be between 8 and 16 characters';
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter';
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one special character';
    }
    
    if (formData.address.trim().length === 0) {
      newErrors.address = 'Address is required';
    } else if (formData.address.trim().length > 400) {
      newErrors.address = 'Address must not exceed 400 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);

    try {
      const response = await axios.post('/auth/signup', formData);
      login(response.data.token, response.data.user);
      navigate('/stores');
    } catch (err) {
      if (err.response?.data?.errors) {
        const serverErrors = {};
        err.response.data.errors.forEach(error => {
          serverErrors[error.field] = error.message;
        });
        setErrors(serverErrors);
      } else {
        setErrors({ general: err.response?.data?.message || 'Signup failed. Please try again.' });
      }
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
          
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-description">Join us to rate stores</p>
          
          {errors.general && <div className="error-message">{errors.general}</div>}
          
          <form onSubmit={handleSubmit} className="auth-form-modern">
            <div className="form-group-modern">
              <div className="input-icon">👤</div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Full Name (20-60 characters)"
                className="input-modern"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>
            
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
              {errors.email && <span className="error-text">{errors.email}</span>}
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
              {errors.password && <span className="error-text">{errors.password}</span>}
              <small className="helper-text">8-16 chars, uppercase & special character</small>
            </div>
            
            <div className="form-group-modern">
              <div className="input-icon">📍</div>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="3"
                placeholder="Address (max 400 characters)"
                className="input-modern"
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>
            
            <button type="submit" className="btn-modern-primary" disabled={loading}>
              {loading ? 'Creating Account...' : 'Sign Up →'}
            </button>
          </form>
          
          <div className="auth-footer-modern">
            <p>Already have an account?</p>
            <Link to="/login" className="link-modern">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
