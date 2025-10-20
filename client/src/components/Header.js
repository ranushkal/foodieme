import React from 'react';

function Header() {
  return (
    <header className="app-header">
      <div className="container">
        <h1 className="logo">
          <span className="logo-icon">🍽️</span>
          FoodieMe
        </h1>
        <p className="tagline">Scan, Discover, Enjoy</p>
      </div>
    </header>
  );
}

export default Header;
