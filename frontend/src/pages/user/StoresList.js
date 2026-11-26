import React, { useState, useEffect } from 'react';
import axios from '../../api/axios';
import Layout from '../../components/Layout';
import '../../styles/User.css';
import dmartImage from '../../images/dmart.png';
import retailImage from '../../images/retail.png';

const StoresList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const params = searchTerm ? { name: searchTerm } : {};
      const response = await axios.get('/stores', { params });
      setStores(response.data.stores);
    } catch (err) {
      setError('Failed to load stores');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchStores();
  };

  const handleRating = async (storeId, rating, existingRatingId) => {
    try {
      if (existingRatingId) {
        await axios.put(`/ratings/${existingRatingId}`, { rating });
        setSuccess('Rating updated successfully!');
      } else {
        await axios.post('/ratings', { store_id: storeId, rating });
        setSuccess('Rating submitted successfully!');
      }
      fetchStores();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating');
      setTimeout(() => setError(''), 3000);
    }
  };

  const getStoreImage = (storeName, index) => {
    // First card shows Reliance/retail image, second shows D-Mart
    if (index === 0) {
      return retailImage; // Reliance Digital
    } else if (index === 1) {
      return dmartImage; // D-Mart
    }
    // For additional stores, check name
    const lowerName = storeName.toLowerCase();
    if (lowerName.includes('dmart') || lowerName.includes('d-mart') || lowerName.includes('d mart')) {
      return dmartImage;
    }
    return retailImage;
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading stores...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="browse-stores-container">
        <div className="browse-header">
          <h1>Browse Stores</h1>
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search stores by name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-btn">🔍</button>
            </div>
          </form>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="stores-grid">
          {stores.length === 0 ? (
            <div className="no-data">No stores found</div>
          ) : (
            stores.map((store, index) => (
              <div key={store.id} className="store-card">
                <div className="store-image-container">
                  <img src={getStoreImage(store.name, index)} alt={store.name} className="store-img" />
                </div>
                <div className="store-content">
                  <h3 className="store-name">{store.name}</h3>
                  <p className="store-location">
                    <span className="location-icon">📍</span>
                    {store.address.split(',').slice(-2).join(',').trim()}
                  </p>
                  
                  <div className="store-rating-row">
                    <div className="rating-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span 
                          key={star} 
                          className={star <= Math.round(store.average_rating) ? 'star filled' : 'star empty'}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="rating-count">
                      {parseFloat(store.average_rating).toFixed(1)} ({store.total_ratings} ratings)
                    </span>
                  </div>

                  <div className="your-rating-section">
                    <label className="rating-label">Your Rating:</label>
                    <div className="rating-stars-input">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          className={star <= (store.user_rating || 0) ? 'star-btn active' : 'star-btn inactive'}
                          onClick={() => handleRating(store.id, star, store.user_rating_id)}
                          title={`Rate ${star} star${star > 1 ? 's' : ''}`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="store-actions">
                    <button 
                      className="btn-update"
                      onClick={() => handleRating(store.id, store.user_rating || 1, store.user_rating_id)}
                    >
                      Update Rating
                    </button>
                    <button className="btn-rate">
                      Rate Store
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default StoresList;
