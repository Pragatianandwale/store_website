import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import RatingStars from '../../components/RatingStars';
import '../../styles/StoreOwner.css';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get('/store-owner/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!dashboardData) {
    return <div className="error-message">No store data available</div>;
  }

  return (
    <div className="store-owner-container">
      <h1>Store Dashboard</h1>

      <div className="store-info">
        <h2>{dashboardData.store.name}</h2>
        <p>{dashboardData.store.address}</p>
        <div className="average-rating">
          <h3>Average Rating</h3>
          <RatingStars 
            rating={Math.round(dashboardData.store.averageRating)} 
            readonly 
          />
          <span className="rating-value">
            {dashboardData.store.averageRating > 0 
              ? dashboardData.store.averageRating.toFixed(2) 
              : 'No ratings yet'}
          </span>
        </div>
      </div>

      <div className="ratings-section">
        <h3>Customer Ratings</h3>
        {dashboardData.ratings.length === 0 ? (
          <p className="no-data">No ratings received yet</p>
        ) : (
          <div className="ratings-list">
            {dashboardData.ratings.map((rating) => (
              <div key={rating.id} className="rating-item">
                <div className="rating-user">
                  <strong>{rating.user_name}</strong>
                  <span className="user-email">{rating.user_email}</span>
                </div>
                <div className="rating-stars">
                  <RatingStars rating={rating.rating} readonly />
                </div>
                <div className="rating-date">
                  {new Date(rating.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
