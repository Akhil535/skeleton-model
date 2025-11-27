import React from 'react';
import { useGoldPrice } from '../context/GoldPriceContext';

const GoldPriceBar = () => {
  const { goldPrice, loading, error, lastUpdated, refreshGoldPrice } = useGoldPrice();

  const formatTime = (date) => {
    return date ? date.toLocaleTimeString() : '';
  };

  if (loading) {
    return (
      <div className="gold-price-bar loading">
        <div className="container">
          <span>🔄 Loading current gold prices...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="gold-price-bar">
      <div className="container">
        <div className="gold-price-content">
          <div className="gold-price-info">
            <span className="gold-icon">💰</span>
            <span className="price-label">Live Gold Price:</span>
            <span className="price-value">${goldPrice?.toFixed(2)}/gram</span>
            {lastUpdated && (
              <span className="last-updated">
                (Updated: {formatTime(lastUpdated)})
              </span>
            )}
          </div>
          
          {error && (
            <div className="gold-price-error">
              <span>⚠️ {error}</span>
            </div>
          )}

          <button 
            className="refresh-btn"
            onClick={refreshGoldPrice}
            title="Refresh gold price"
          >
            🔄
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoldPriceBar;