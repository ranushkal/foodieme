import React from 'react';

function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p className="loading-text">Scanning menu and fetching food information...</p>
      <p className="loading-subtext">This may take a moment</p>
    </div>
  );
}

export default LoadingSpinner;
