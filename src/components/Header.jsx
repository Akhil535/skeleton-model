import React from 'react';
import { Link } from 'react-router-dom';
import GoldPriceBar from './GoldPriceBar';

const Header = () => {
  return (
    <>
      <GoldPriceBar />
      <header className="header">
        <nav className="nav">
          <div className="logo">
            <Link to="/">✨ Luxury Jewelers</Link>
          </div>
          
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;