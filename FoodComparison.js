import React, { useState } from "react";
import { foodItems } from "./foodItems.ts";
import "./FoodComparison.css";

const FoodComparison = () => {
  const [dish, setDish] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);

  // Swiggy and Zomato logo URLs
  const swiggyLogo =
    "https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png";
  const zomatoLogo =
    "https://upload.wikimedia.org/wikipedia/commons/7/75/Zomato_logo.png";

  // Swiggy and Zomato URLs
  const swiggyURL = "https://www.swiggy.com/";
  const zomatoURL = "https://www.zomato.com/";

  // Handle search and filter items
  const handleSearch = () => {
    const filteredData = foodItems.filter((item) =>
      item.name.toLowerCase().includes(dish.toLowerCase())
    );
    setFilteredItems(filteredData);
  };

  return (
    <div className="food-comparison-container">
      <h2>Compare Food Prices</h2>

      {/* Search Section */}
      <div className="food-search">
        <input
          type="text"
          placeholder="Enter dish name..."
          value={dish}
          onChange={(e) => setDish(e.target.value)}
        />
        <button onClick={handleSearch}>Compare Prices</button>
      </div>

      {/* Render Filtered Items or No Food Found */}
      {filteredItems.length > 0 ? (
        <div className="food-cards-container">
          {filteredItems.map((item) => (
            <div key={item.id} className="food-card">
              <img src={item.image} alt={item.name} className="food-image" />
              <h3>{item.name}</h3>
              <p>
                <strong>Restaurant:</strong> {item.restaurant}
              </p>
              <p>
                <strong>Category:</strong> {item.category}
              </p>

              {/* Price Section */}
              <div className="price-container">
                <div className="price-item">
                  <img
                    src={swiggyLogo}
                    alt="Swiggy"
                    className="platform-logo"
                  />
                  <p>
                    <strong>Swiggy:</strong> ₹{item.swiggyPrice}
                  </p>
                  {/* Swiggy URL */}
                  <a
                    href={swiggyURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="platform-link"
                  >
                    Order from Swiggy
                  </a>
                </div>
                <div className="price-item">
                  <img
                    src={zomatoLogo}
                    alt="Zomato"
                    className="platform-logo"
                  />
                  <p>
                    <strong>Zomato:</strong> ₹{item.zomatoPrice}
                  </p>
                  {/* Zomato URL */}
                  <a
                    href={zomatoURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="platform-link"
                  >
                    Order from Zomato
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-food">No food item found!</p>
      )}
    </div>
  );
};

export default FoodComparison;
