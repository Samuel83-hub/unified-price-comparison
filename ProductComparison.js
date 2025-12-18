import React, { useState, useEffect } from "react";
import "./ProductComparison.css";
import productData from "./productData.json";

const ProductComparison = () => {
  const [searchTerm, setSearchTerm] = useState(""); // For filtering product name
  const [selectedCategory, setSelectedCategory] = useState("all"); // For category filtering
  const [filteredProducts, setFilteredProducts] = useState(productData); // To store filtered products
  const [selectedProduct, setSelectedProduct] = useState(null); // To store the selected product
  const [activeTab, setActiveTab] = useState("specifications"); // Active tab (specifications, product details, price history)

  useEffect(() => {
    // Filter products based on search term and category
    let updatedProducts = productData;

    if (searchTerm.trim() !== "") {
      updatedProducts = updatedProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      updatedProducts = updatedProducts.filter(
        (product) => product.category.toLowerCase() === selectedCategory
      );
    }

    setFilteredProducts(updatedProducts);
    setSelectedProduct(null); // Reset the selected product whenever filters change
  }, [searchTerm, selectedCategory]);

  return (
    <div className="product-comparison">
      <h1>Compare Product Prices</h1>
      <p className="subtitle">Amazon vs Flipkart — Delivery Time, Discounts & Prices</p>

      {/* Search and Category Filter */}
      <div className="search-filter">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="home">Home Appliances</option>
        </select>
      </div>

      {/* Selected Product View */}
      {selectedProduct ? (
        <div className="product-detail-view">
          <div className="product-main">
            <div className="product-left">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>
            <div className="product-right">
              <h2>{selectedProduct.name}</h2>
              <p className="offer">{selectedProduct.priceHistory[0].offer || "No offer available"}</p>
              <p className="rating">⭐ {selectedProduct.rating}/5</p>

              {/* Display product price and availability for Amazon and Flipkart */}
              {selectedProduct.priceHistory.map((store, index) => (
                <div key={index} className="platform-box">
                  <h4>{store.store}</h4>
                  <p className="availability">{store.availability}</p>
                  <h2 className="price">Price: ₹{store.price.toLocaleString()}</h2>
                  <a href={store.url} target="_blank" rel="noopener noreferrer">
                    <button className="visit-button">{`Visit ${store.store}`}</button>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="product-tabs">
            <button
              className={activeTab === "specifications" ? "active" : ""}
              onClick={() => setActiveTab("specifications")}
            >
              Specifications
            </button>
           
            <button
              className={activeTab === "priceHistory" ? "active" : ""}
              onClick={() => setActiveTab("priceHistory")}
            >
              Price History
            </button>
          </div>

          {/* Product Info Tabs */}
          <div className="product-info-row">
            {activeTab === "specifications" && (
              <div className="product-info-column">
                <h3>📋 Specifications</h3>
                <ul>
                  {selectedProduct.specifications && Object.entries(selectedProduct.specifications).length > 0 ? (
                    Object.entries(selectedProduct.specifications).map(([key, val]) => (
                      <li key={key}>
                        <strong>{key}</strong>: {val}
                      </li>
                    ))
                  ) : (
                    <p>No specifications available</p>
                  )}
                </ul>
              </div>
            )}


            {activeTab === "priceHistory" && (
              <div className="product-info-column">
                <h3>📈 Price History</h3>
                {selectedProduct.priceHistory && selectedProduct.priceHistory.length > 0 ? (
                  <ul>
                    {selectedProduct.priceHistory.map((entry, index) => (
                      <li key={index}>
                        {entry.timestamp} - <strong>₹{entry.price.toLocaleString()}</strong>
                        <br />
                        <a href={entry.url} target="_blank" rel="noopener noreferrer">
                          {entry.store}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No price history available</p>
                )}
              </div>
            )}
          </div>

          {/* Back to List Button */}
          <button className="back-button" onClick={() => setSelectedProduct(null)}>🔙 Back to List</button>
        </div>
      ) : (
        <div className="product-list">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card" onClick={() => setSelectedProduct(product)}>
              <img src={product.image} alt={product.name} />
              <div className="product-details">
                <h3>{product.name}</h3>
                <p className="category">{product.category}</p>
                <p className="rating">⭐ {product.rating}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductComparison;