import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p><strong>Price:</strong> {product.price}</p>
      <p><strong>Store:</strong> {product.store}</p>
      <a href={product.link} target="_blank" rel="noopener noreferrer">Buy Now</a>
    </div>
  );
};

export default ProductCard;
