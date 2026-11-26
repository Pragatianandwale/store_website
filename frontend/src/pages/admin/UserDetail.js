import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '../../api/axios';
import Layout from '../../components/Layout';
import '../../styles/Admin.css';

const UserDetail = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUserDetails();
  }, [id]);

  const fetchUserDetails = async () => {
    try {
      const response = await axios.get(`/admin/users/${id}`);
      setUser(response.data.user);
    } catch (err) {
      setError('Failed to load user details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading user details...</div>
      </Layout>
    );
  }

  if (error || !user) {
    return (
      <Layout>
        <div className="error-message">{error || 'User not found'}</div>
        <Link to="/admin/users" className="btn-link">Back to Users List</Link>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="admin-container">
        <div className="page-header">
          <h1>User Details</h1>
          <Link to="/admin/users" className="btn-secondary">Back to List</Link>
        </div>
        
        <div className="detail-card">
          <div className="detail-row">
            <span className="detail-label">Name:</span>
            <span className="detail-value">{user.name}</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{user.email}</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">Address:</span>
            <span className="detail-value">{user.address}</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">Role:</span>
            <span className="detail-value">
              <span className={`role-badge ${user.role}`}>
                {user.role.replace('_', ' ').toUpperCase()}
              </span>
            </span>
          </div>
          
          {user.role === 'store_owner' && user.store && (
            <>
              <div className="detail-divider"></div>
              <h3>Store Information</h3>
              
              <div className="detail-row">
                <span className="detail-label">Store Name:</span>
                <span className="detail-value">{user.store.name}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Store Email:</span>
                <span className="detail-value">{user.store.email}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Store Address:</span>
                <span className="detail-value">{user.store.address}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Average Rating:</span>
                <span className="detail-value">
                  {user.store.average_rating ? (
                    <span className="rating-display">
                      ⭐ {parseFloat(user.store.average_rating).toFixed(2)}
                    </span>
                  ) : (
                    <span className="no-rating">No ratings yet</span>
                  )}
                </span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Total Ratings:</span>
                <span className="detail-value">{user.store.rating_count || 0}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default UserDetail;
