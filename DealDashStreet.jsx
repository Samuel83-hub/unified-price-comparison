import React, { useState, useEffect } from "react";
import productData from "./productData.json";
import "./DealDashStreet.css";

const DealDashStreet = () => {
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  // Fetch Trending Products (Top 4 Featured Products)
  useEffect(() => {
    const featuredProducts = productData.filter((product) => product.featured);
    setTrendingProducts(featuredProducts.slice(0, 4)); // Show 4 featured items
  }, []);

  // Toggle Dark Mode
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode);
  };

  return (
    <div className={`deal-dash-street ${darkMode ? "dark-mode" : ""}`}>
      {/* Toggle Button */}
      <div className="toggle-container">
        <label className="switch">
          <input type="checkbox" checked={darkMode} onChange={toggleDarkMode} />
          <span className="slider round"></span>
        </label>
        <span className="toggle-text">
          {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </span>
      </div>

      <h1>🔥 Trending Deals You Can't Miss!</h1>
      <div className="product-list">
        {trendingProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="image-container">
              <img src={product.image} alt={product.name} />
              <div className="overlay">
                <button className="view-deal-btn">View Deal</button>
              </div>
            </div>
            <div className="product-info">
              <h4>{product.name}</h4>
              <p className="category">{product.category}</p>
              <p className="rating">⭐ {product.rating}/5</p>
              <div className="price-section">
                <p>
                  🛒 Amazon: <span>₹{product.prices[0].finalPrice}</span>{" "}
                  ({product.prices[0].discount}% off)
                </p>
                <p>🚚 Delivery: {product.prices[0].deliveryTime} mins</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DealDashStreet;
