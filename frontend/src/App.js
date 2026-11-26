import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';

import Login from './pages/Login';
import Signup from './pages/Signup';
import ChangePassword from './pages/ChangePassword';

import AdminDashboard from './pages/admin/AdminDashboard';
import UsersList from './pages/admin/UsersList';
import UserDetail from './pages/admin/UserDetail';
import AddUser from './pages/admin/AddUser';
import StoresList from './pages/admin/StoresList';
import StoreDetail from './pages/admin/StoreDetail';
import AddStore from './pages/admin/AddStore';

import UserStoresList from './pages/user/StoresList';

import StoreOwnerDashboard from './pages/storeOwner/StoreOwnerDashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route
          path="/change-password"
          element={
            <PrivateRoute>
              <ChangePassword />
            </PrivateRoute>
          }
        />
        
        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <UsersList />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/users/:id"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <UserDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/add-user"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <AddUser />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/stores"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <StoresList />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/stores/:id"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <StoreDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/add-store"
          element={
            <PrivateRoute allowedRoles={['admin']}>
              <AddStore />
            </PrivateRoute>
          }
        />
        
        {/* User Routes */}
        <Route
          path="/stores"
          element={
            <PrivateRoute allowedRoles={['user']}>
              <UserStoresList />
            </PrivateRoute>
          }
        />
        
        {/* Store Owner Routes */}
        <Route
          path="/store-owner/dashboard"
          element={
            <PrivateRoute allowedRoles={['store_owner']}>
              <StoreOwnerDashboard />
            </PrivateRoute>
          }
        />
        
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;
