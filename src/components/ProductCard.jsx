import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image} 
          alt={product.name}
          loading="lazy"
        />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">
          {product.description}
        </p>
        <Link to={`/product/${product.id}`}>
          <button className="inquiry-btn">Customize This Piece</button>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;