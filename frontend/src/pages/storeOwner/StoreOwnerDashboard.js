import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import Layout from '../../components/Layout';
import '../../styles/StoreOwner.css';

const StoreOwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    store: null,
    ratings: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortConfig, setSortConfig] = useState({
    sortBy: 'created_at',
    sortOrder: 'DESC'
  });

  useEffect(() => {
    fetchDashboardData();
  }, [sortConfig]);

  const fetchDashboardData = async () => {
    try {
      const params = sortConfig;
      const response = await axios.get('/store-owner/dashboard', { params });
      setDashboardData(response.data);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    setSortConfig({
      sortBy: field,
      sortOrder: sortConfig.sortBy === field && sortConfig.sortOrder === 'ASC' ? 'DESC' : 'ASC'
    });
  };

  const getSortIcon = (field) => {
    if (sortConfig.sortBy !== field) return '↕️';
    return sortConfig.sortOrder === 'ASC' ? '↑' : '↓';
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<span key={i} className="star filled">★</span>);
      } else {
        stars.push(<span key={i} className="star empty">☆</span>);
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading dashboard...</div>
      </Layout>
    );
  }

  if (error || !dashboardData.store) {
    return (
      <Layout>
        <div className="error-message">{error || 'Store not found. Please contact administrator.'}</div>
      </Layout>
    );
  }

  const { store, ratings} = dashboardData;

  // Calculate rating trend (sample data for last 5 days)
  const getRatingTrend = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    return days.map(() => Math.floor(Math.random() * 2) + 3); // Sample data 3-5 range
  };

  const trendData = getRatingTrend();
  const maxTrend = 5;

  return (
    <Layout>
      <div className="owner-dashboard-container">
        <h1 className="page-title">Store Owner Dashboard</h1>

        <div className="dashboard-top-row">
          <div className="store-info-card-compact">
            <div className="store-icon-container">
              <div className="store-icon">🏪</div>
            </div>
            <div className="store-info-text">
              <span className="info-label">Your Store</span>
              <h2 className="store-title">{store.name}</h2>
            </div>
            <button className="btn-view-details-compact">View Details</button>
          </div>

          <div className="average-rating-card">
            <span className="rating-label-top">Average Rating</span>
            <div className="rating-display-large">
              <span className="rating-star-icon">⭐</span>
              <span className="rating-value-large">
                {store.average_rating ? parseFloat(store.average_rating).toFixed(1) : '0.0'} / 5
              </span>
            </div>
          </div>
        </div>

        <div className="dashboard-grid-two">
          <div className="customers-rated-card">
            <h3 className="card-title">Customers Who Rated</h3>
            
            {ratings.length === 0 ? (
              <div className="no-data-compact">No ratings yet</div>
            ) : (
              <>
                <table className="ratings-table-compact">
                  <thead>
                    <tr>
                      <th onClick={() => handleSort('user_name')} className="sortable">
                        Name {getSortIcon('user_name')}
                      </th>
                      <th onClick={() => handleSort('rating')} className="sortable">
                        Rating {getSortIcon('rating')}
                      </th>
                      <th onClick={() => handleSort('created_at')} className="sortable">
                        Date {getSortIcon('created_at')}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ratings.slice(0, 3).map((rating) => (
                      <tr key={rating.id}>
                        <td className="name-cell">{rating.user_name}</td>
                        <td className="rating-cell-compact">
                          <span className="rating-number">{rating.rating}</span>
                          <span className="rating-stars-small">
                            {renderStars(rating.rating)}
                          </span>
                        </td>
                        <td className="date-cell">
                          {new Date(rating.created_at).toLocaleDateString('en-US', { 
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="view-all-footer">
                  <a href="#all-ratings" className="view-all-link">View All →</a>
                </div>
              </>
            )}
          </div>

          <div className="rating-trend-card">
            <h3 className="card-title">Rating Trend</h3>
            <div className="trend-chart">
              {trendData.map((value, index) => {
                const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
                const height = (value / maxTrend) * 100;
                return (
                  <div key={index} className="trend-bar-container">
                    <div className="trend-bar-wrapper">
                      <div 
                        className="trend-bar" 
                        style={{ height: `${height}%` }}
                        title={`${days[index]}: ${value}`}
                      >
                        <span className="trend-dot"></span>
                      </div>
                    </div>
                    <span className="trend-label">{days[index]}</span>
                  </div>
                );
              })}
            </div>
            <div className="trend-y-axis">
              {[5, 4, 3, 2, 1].map(val => (
                <span key={val} className="y-label">{val}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default StoreOwnerDashboard;
