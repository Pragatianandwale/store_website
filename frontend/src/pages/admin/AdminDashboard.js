import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';
import Layout from '../../components/Layout';
import '../../styles/Admin.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0
  });
  const [stores, setStores] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, storesRes, usersRes] = await Promise.all([
        axios.get('/admin/dashboard'),
        axios.get('/admin/stores?limit=4'),
        axios.get('/admin/users?limit=4')
      ]);
      
      setStats(statsRes.data);
      setStores(storesRes.data.stores || []);
      setUsers(usersRes.data.users || []);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="loading">Loading dashboard...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="admin-dashboard-container">
        <h1 className="dashboard-title">Admin Dashboard</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">🏪</div>
            <div className="stat-info">
              <div className="stat-label">Total Stores</div>
              <div className="stat-value">{stats.totalStores}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon blue">👥</div>
            <div className="stat-info">
              <div className="stat-label">Total Users</div>
              <div className="stat-value">{stats.totalUsers}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon orange">⭐</div>
            <div className="stat-info">
              <div className="stat-label">Total Ratings</div>
              <div className="stat-value">{stats.totalRatings}</div>
            </div>
          </div>
        </div>

        <div className="dashboard-sections">
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Stores Overview</h2>
              <Link to="/admin/stores" className="view-all-link">View All →</Link>
            </div>
            <div className="data-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Store Name</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.slice(0, 4).map((store) => (
                    <tr key={store.id}>
                      <td>{store.name}</td>
                      <td>{store.email}</td>
                      <td>{store.address.substring(0, 30)}...</td>
                      <td>
                        <span className="rating-badge">
                          {parseFloat(store.average_rating).toFixed(1)} ⭐
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dashboard-section">
            <div className="section-header">
              <h2>Users Overview</h2>
              <Link to="/admin/users" className="view-all-link">View All →</Link>
            </div>
            <div className="data-table-container">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.slice(0, 4).map((user) => (
                    <tr key={user.id}>
                      <td>{user.name.substring(0, 25)}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`role-badge ${user.role}`}>
                          {user.role === 'store_owner' ? 'Owner' : user.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
