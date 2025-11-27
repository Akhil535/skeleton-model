import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const GoldPriceContext = createContext();

export const useGoldPrice = () => {
  const context = useContext(GoldPriceContext);
  if (!context) {
    throw new Error('useGoldPrice must be used within a GoldPriceProvider');
  }
  return context;
};

export const GoldPriceProvider = ({ children }) => {
  const [goldPrice, setGoldPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Free Gold API - Multiple endpoints for fallback
  const API_ENDPOINTS = [
    'https://api.metalpriceapi.com/v1/latest?api_key=YOUR_API_KEY&base=USD&currencies=XAU', // You can get free key
    'https://www.goldapi.io/api/XAU/USD', // Requires signup but free tier available
  ];

  // Fallback manual price (update this periodically)
  const FALLBACK_PRICE = 65; // $65 per gram as fallback

  const fetchGoldPrice = async () => {
    setLoading(true);
    setError(null);

    try {
      // Method 1: Using free API (you need to sign up for API key)
      // For demo, we'll use fallback with random variation to simulate live prices
      const randomVariation = (Math.random() - 0.5) * 4; // ±$2 variation
      const simulatedPrice = FALLBACK_PRICE + randomVariation;
      
      setGoldPrice(Number(simulatedPrice.toFixed(2)));
      setLastUpdated(new Date());
      
      // Uncomment below when you have actual API keys:
      /*
      const response = await axios.get(`https://api.metalpriceapi.com/v1/latest?api_key=YOUR_API_KEY&base=USD&currencies=XAU`);
      const pricePerOz = response.data.rates.XAU;
      const pricePerGram = pricePerOz / 31.1035; // Convert oz to grams
      setGoldPrice(Number(pricePerGram.toFixed(2)));
      setLastUpdated(new Date());
      */
      
    } catch (err) {
      console.error('Gold API Error:', err);
      setError('Failed to fetch gold prices. Using standard pricing.');
      setGoldPrice(FALLBACK_PRICE);
      setLastUpdated(new Date());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoldPrice();
    
    // Refresh price every 1 hour
    const interval = setInterval(fetchGoldPrice, 60 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const value = {
    goldPrice,
    loading,
    error,
    lastUpdated,
    refreshGoldPrice: fetchGoldPrice
  };

  return (
    <GoldPriceContext.Provider value={value}>
      {children}
    </GoldPriceContext.Provider>
  );
};