import React from 'react';

const LoadingSpinner = ({ message = 'Loading users...' }) => {
    return (
        <div className="loading-container">
            <div className="spinner-ring"></div>
            {message && <div className="spinner-text">{message}</div>}
        </div>
    );
};

export default LoadingSpinner;