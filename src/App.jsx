import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GoldPriceProvider } from './context/GoldPriceContext';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <GoldPriceProvider>
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </GoldPriceProvider>
  );
}

export default App;