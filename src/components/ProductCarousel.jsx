import React from 'react';
import ProductCard from './ProductCard';

const ProductCarousel = ({ products }) => {
  return (
    <div className="product-carousel">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductCarousel;