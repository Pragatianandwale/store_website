import React from 'react';
import Sidebar from './Sidebar';
import '../styles/layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout-with-sidebar">
      <Sidebar />
      <main className="main-content-with-sidebar">
        {children}
      </main>
    </div>
  );
};

export default Layout;
