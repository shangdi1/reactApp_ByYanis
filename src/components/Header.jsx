// src/components/Header.jsx
import React from 'react';
import Navigation from './Navigation';

const Header = () => {
  return (
    <header style={{ backgroundColor: '#f8f9fa', padding: '20px' }}>
      <h1>Mon Header</h1>
      <Navigation />
    </header>
  );
};

export default Header;
