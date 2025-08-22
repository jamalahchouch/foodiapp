import React from 'react';

const LoadingSpinner = React.memo(() => {
  return (
    <div className="loading-container">
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Chargement en cours...</p>
      </div>
    </div>
  );
});

export default LoadingSpinner;
