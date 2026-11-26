import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <span className="brand-icon">⭐</span>
          <span className="brand-text">Store Rating</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {user.role === 'user' && (
          <>
            <Link to="/stores" className={`sidebar-link ${isActive('/stores')}`}>
              <span className="sidebar-icon">🏠</span>
              <span className="sidebar-text">Browse Stores</span>
            </Link>
            <Link to="/user/my-ratings" className={`sidebar-link ${isActive('/user/my-ratings')}`}>
              <span className="sidebar-icon">⭐</span>
              <span className="sidebar-text">My Ratings</span>
            </Link>
            <Link to="/change-password" className={`sidebar-link ${isActive('/change-password')}`}>
              <span className="sidebar-icon">🔒</span>
              <span className="sidebar-text">Change Password</span>
            </Link>
            <button onClick={handleLogout} className="sidebar-link sidebar-logout">
              <span className="sidebar-icon">🚪</span>
              <span className="sidebar-text">Logout</span>
            </button>
          </>
        )}

        {user.role === 'admin' && (
          <>
            <Link to="/admin/dashboard" className={`sidebar-link ${isActive('/admin/dashboard')}`}>
              <span className="sidebar-icon">📊</span>
              <span className="sidebar-text">Dashboard</span>
            </Link>
            <Link to="/admin/users" className={`sidebar-link ${isActive('/admin/users')}`}>
              <span className="sidebar-icon">👥</span>
              <span className="sidebar-text">Users</span>
            </Link>
            <Link to="/admin/stores" className={`sidebar-link ${isActive('/admin/stores')}`}>
              <span className="sidebar-icon">🏪</span>
              <span className="sidebar-text">Stores</span>
            </Link>
            <Link to="/change-password" className={`sidebar-link ${isActive('/change-password')}`}>
              <span className="sidebar-icon">🔒</span>
              <span className="sidebar-text">Change Password</span>
            </Link>
            <button onClick={handleLogout} className="sidebar-link sidebar-logout">
              <span className="sidebar-icon">🚪</span>
              <span className="sidebar-text">Logout</span>
            </button>
          </>
        )}

        {user.role === 'store_owner' && (
          <>
            <Link to="/store-owner/dashboard" className={`sidebar-link ${isActive('/store-owner/dashboard')}`}>
              <span className="sidebar-icon">📊</span>
              <span className="sidebar-text">Dashboard</span>
            </Link>
            <Link to="/change-password" className={`sidebar-link ${isActive('/change-password')}`}>
              <span className="sidebar-icon">🔒</span>
              <span className="sidebar-text">Change Password</span>
            </Link>
            <button onClick={handleLogout} className="sidebar-link sidebar-logout">
              <span className="sidebar-icon">🚪</span>
              <span className="sidebar-text">Logout</span>
            </button>
          </>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
