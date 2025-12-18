import React from "react";
import "./ProductGrid.css";

const ProductGrid = ({ products }) => {
  return (
    <div className="product-grid">
      {products.length > 0 ? (
        products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="info-section">
              <h3>{product.name}</h3>
              <p className="description">{product.description}</p>
              <p className="price">₹{product.price.toLocaleString()}</p>
              <button className="cart-button">Add to Cart</button>
            </div>
          </div>
        ))
      ) : (
        <p className="no-products">No products available.</p>
      )}
    </div>
  );
};

export default ProductGrid;
