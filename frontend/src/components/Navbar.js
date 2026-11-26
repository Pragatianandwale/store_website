import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">Store Rating</Link>
        
        <div className="navbar-menu">
          {user.role === 'admin' && (
            <>
              <Link to="/admin/dashboard" className="navbar-link">Dashboard</Link>
              <Link to="/admin/users" className="navbar-link">Users</Link>
              <Link to="/admin/stores" className="navbar-link">Stores</Link>
              <Link to="/admin/add-user" className="navbar-link">Add User</Link>
              <Link to="/admin/add-store" className="navbar-link">Add Store</Link>
            </>
          )}
          
          {user.role === 'user' && (
            <>
              <Link to="/stores" className="navbar-link">Stores</Link>
            </>
          )}
          
          {user.role === 'store_owner' && (
            <>
              <Link to="/store-owner/dashboard" className="navbar-link">Dashboard</Link>
            </>
          )}
          
          <Link to="/change-password" className="navbar-link">Change Password</Link>
          <span className="navbar-user">Hello, {user.name}</span>
          <button onClick={handleLogout} className="navbar-logout">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
