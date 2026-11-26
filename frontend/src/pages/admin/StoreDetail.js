import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '../../api/axios';
import Layout from '../../components/Layout';
import '../../styles/Admin.css';

const StoreDetail = () => {
  const { id } = useParams();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStoreDetails();
  }, [id]);

  const fetchStoreDetails = async () => {
    try {
      const response = await axios.get(`/admin/stores/${id}`);
      setStore(response.data.store);
    } catch (err) {
      setError('Failed to load store details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading store details...</div>
      </Layout>
    );
  }

  if (error || !store) {
    return (
      <Layout>
        <div className="error-message">{error || 'Store not found'}</div>
        <Link to="/admin/stores" className="btn-link">Back to Stores List</Link>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="admin-container">
        <div className="page-header">
          <h1>Store Details</h1>
          <Link to="/admin/stores" className="btn-secondary">Back to List</Link>
        </div>
        
        <div className="detail-card">
          <div className="detail-row">
            <span className="detail-label">Store Name:</span>
            <span className="detail-value">{store.name}</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{store.email}</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">Address:</span>
            <span className="detail-value">{store.address}</span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">Average Rating:</span>
            <span className="detail-value">
              {store.average_rating ? (
                <span className="rating-display">
                  ⭐ {parseFloat(store.average_rating).toFixed(2)}
                </span>
              ) : (
                <span className="no-rating">No ratings yet</span>
              )}
            </span>
          </div>
          
          <div className="detail-row">
            <span className="detail-label">Total Ratings:</span>
            <span className="detail-value">{store.rating_count || 0}</span>
          </div>
          
          {store.owner && (
            <>
              <div className="detail-divider"></div>
              <h3>Store Owner Information</h3>
              
              <div className="detail-row">
                <span className="detail-label">Owner Name:</span>
                <span className="detail-value">{store.owner.name}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Owner Email:</span>
                <span className="detail-value">{store.owner.email}</span>
              </div>
              
              <div className="detail-row">
                <span className="detail-label">Owner Address:</span>
                <span className="detail-value">{store.owner.address}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default StoreDetail;
