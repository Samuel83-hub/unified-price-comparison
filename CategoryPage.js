import React from "react";
import productData from "./productData.json";

const CategoryPage = ({ category }) => {
  const filteredProducts = productData.filter((product) => product.category.toLowerCase() === category.toLowerCase());

  return (
    <div>
      <h1>{category} Deals</h1>
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="rating">⭐ {product.rating}/5</p>
            <p>Price: ₹{product.prices[0].finalPrice}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
