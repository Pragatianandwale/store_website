import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../../api/axios';
import Layout from '../../components/Layout';
import '../../styles/Admin.css';

const AddUser = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    role: 'user'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    // Name validation: 20-60 characters
    if (formData.name.trim().length < 20) {
      newErrors.name = 'Name must be at least 20 characters';
    } else if (formData.name.trim().length > 60) {
      newErrors.name = 'Name must not exceed 60 characters';
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    
    // Password validation: 8-16 chars, at least one uppercase and one special character
    if (formData.password.length < 8 || formData.password.length > 16) {
      newErrors.password = 'Password must be between 8 and 16 characters';
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter';
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one special character';
    }
    
    // Address validation: max 400 characters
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
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setSuccess('');

    try {
      await axios.post('/admin/users', formData);
      setSuccess('User created successfully!');
      setTimeout(() => {
        navigate('/admin/users');
      }, 1500);
    } catch (err) {
      if (err.response?.data?.errors) {
        const serverErrors = {};
        err.response.data.errors.forEach(error => {
          serverErrors[error.field] = error.message;
        });
        setErrors(serverErrors);
      } else {
        setErrors({ general: err.response?.data?.message || 'Failed to create user. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="admin-container">
        <div className="page-header">
          <h1>Add New User</h1>
          <Link to="/admin/users" className="btn-secondary">Back to List</Link>
        </div>
        
        {errors.general && <div className="error-message">{errors.general}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <div className="form-card">
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter full name (20-60 characters)"
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
              <small className="helper-text">Must be between 20 and 60 characters</small>
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter email address"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password *</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter password"
              />
              {errors.password && <span className="error-text">{errors.password}</span>}
              <small className="helper-text">8-16 characters, at least one uppercase and one special character</small>
            </div>
            
            <div className="form-group">
              <label htmlFor="address">Address *</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="3"
                placeholder="Enter address (max 400 characters)"
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
              <small className="helper-text">Maximum 400 characters</small>
            </div>
            
            <div className="form-group">
              <label htmlFor="role">Role *</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="user">Normal User</option>
                <option value="admin">Admin</option>
                <option value="store_owner">Store Owner</option>
              </select>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading}>
                {loading ? 'Creating User...' : 'Create User'}
              </button>
              <Link to="/admin/users" className="btn-secondary">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default AddUser;
