// src/layout/Layout.jsx
import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <Header />
      <main style={{ padding: '20px' }}>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
