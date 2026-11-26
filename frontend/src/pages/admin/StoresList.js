import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';
import Layout from '../../components/Layout';
import '../../styles/Admin.css';

const StoresList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    name: '',
    email: '',
    address: ''
  });
  const [sortConfig, setSortConfig] = useState({
    sortBy: 'created_at',
    sortOrder: 'DESC'
  });

  useEffect(() => {
    fetchStores();
  }, [filters, sortConfig]);

  const fetchStores = async () => {
    try {
      const params = {
        ...filters,
        ...sortConfig
      };
      
      // Remove empty filters
      Object.keys(params).forEach(key => {
        if (params[key] === '') delete params[key];
      });
      
      const response = await axios.get('/admin/stores', { params });
      setStores(response.data.stores);
    } catch (err) {
      setError('Failed to load stores');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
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

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading stores...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="admin-container">
        <div className="page-header">
          <h1>Stores Management</h1>
          <Link to="/admin/add-store" className="btn-primary">Add New Store</Link>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="filters-container">
          <input
            type="text"
            name="name"
            placeholder="Filter by name"
            value={filters.name}
            onChange={handleFilterChange}
            className="filter-input"
          />
          <input
            type="text"
            name="email"
            placeholder="Filter by email"
            value={filters.email}
            onChange={handleFilterChange}
            className="filter-input"
          />
          <input
            type="text"
            name="address"
            placeholder="Filter by address"
            value={filters.address}
            onChange={handleFilterChange}
            className="filter-input"
          />
        </div>
        
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} className="sortable">
                  Name {getSortIcon('name')}
                </th>
                <th onClick={() => handleSort('email')} className="sortable">
                  Email {getSortIcon('email')}
                </th>
                <th onClick={() => handleSort('address')} className="sortable">
                  Address {getSortIcon('address')}
                </th>
                <th onClick={() => handleSort('average_rating')} className="sortable">
                  Rating {getSortIcon('average_rating')}
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stores.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-data">No stores found</td>
                </tr>
              ) : (
                stores.map((store) => (
                  <tr key={store.id}>
                    <td>{store.name}</td>
                    <td>{store.email}</td>
                    <td>{store.address}</td>
                    <td>
                      {store.average_rating ? (
                        <span className="rating-display">
                          ⭐ {parseFloat(store.average_rating).toFixed(2)}
                        </span>
                      ) : (
                        <span className="no-rating">No ratings</span>
                      )}
                    </td>
                    <td>
                      <Link to={`/admin/stores/${store.id}`} className="btn-link">View</Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default StoresList;
