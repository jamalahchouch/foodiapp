import React from 'react';

const ErrorMessage = React.memo(({ message, onRetry }) => {
  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">⚠️</div>
        <h2>Une erreur s'est produite</h2>
        <p>{message}</p>
        {onRetry && (
          <button onClick={onRetry} className="retry-button">
            Réessayer
          </button>
        )}
      </div>
    </div>
  );
});

export default ErrorMessage;
