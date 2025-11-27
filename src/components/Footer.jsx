import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Luxury Jewelers</h3>
          <p>Creating custom, made-to-order jewelry pieces that tell your unique story.</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <p><Link to="/">Home</Link></p>
          <p><Link to="/about">About Us</Link></p>
          <p><Link to="/contact">Contact</Link></p>
        </div>
        
        <div className="footer-section">
          <h3>Contact Info</h3>
          <p>📞 +1 (555) 123-4567</p>
          <p>✉️ info@luxuryjewelers.com</p>
          <p>📍 123 Jewelry Street, Gold City</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Luxury Jewelers. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;