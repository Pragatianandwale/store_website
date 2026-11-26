import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../../api/axios';
import Layout from '../../components/Layout';
import '../../styles/Admin.css';

const AddStore = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    owner_id: ''
  });
  const [storeOwners, setStoreOwners] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchStoreOwners();
  }, []);

  const fetchStoreOwners = async () => {
    try {
      const response = await axios.get('/admin/store-owners');
      setStoreOwners(response.data.storeOwners);
    } catch (err) {
      console.error('Failed to load store owners:', err);
    }
  };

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
    
    // Address validation: max 400 characters
    if (formData.address.trim().length === 0) {
      newErrors.address = 'Address is required';
    } else if (formData.address.trim().length > 400) {
      newErrors.address = 'Address must not exceed 400 characters';
    }
    
    // Owner validation
    if (!formData.owner_id) {
      newErrors.owner_id = 'Please select a store owner';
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
      await axios.post('/admin/stores', formData);
      setSuccess('Store created successfully!');
      setTimeout(() => {
        navigate('/admin/stores');
      }, 1500);
    } catch (err) {
      if (err.response?.data?.errors) {
        const serverErrors = {};
        err.response.data.errors.forEach(error => {
          serverErrors[error.field] = error.message;
        });
        setErrors(serverErrors);
      } else {
        setErrors({ general: err.response?.data?.message || 'Failed to create store. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="admin-container">
        <div className="page-header">
          <h1>Add New Store</h1>
          <Link to="/admin/stores" className="btn-secondary">Back to List</Link>
        </div>
        
        {errors.general && <div className="error-message">{errors.general}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <div className="form-card">
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-group">
              <label htmlFor="name">Store Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter store name (20-60 characters)"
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
                placeholder="Enter store email address"
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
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
                placeholder="Enter store address (max 400 characters)"
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
              <small className="helper-text">Maximum 400 characters</small>
            </div>
            
            <div className="form-group">
              <label htmlFor="owner_id">Store Owner *</label>
              <select
                id="owner_id"
                name="owner_id"
                value={formData.owner_id}
                onChange={handleChange}
                required
              >
                <option value="">Select a store owner</option>
                {storeOwners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} ({owner.email})
                  </option>
                ))}
              </select>
              {errors.owner_id && <span className="error-text">{errors.owner_id}</span>}
              {storeOwners.length === 0 && (
                <small className="helper-text warning">No store owners available. Please create a store owner user first.</small>
              )}
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn-primary" disabled={loading || storeOwners.length === 0}>
                {loading ? 'Creating Store...' : 'Create Store'}
              </button>
              <Link to="/admin/stores" className="btn-secondary">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default AddStore;
