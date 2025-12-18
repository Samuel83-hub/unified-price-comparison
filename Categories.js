import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useHistory } from "react-router-dom";  // <-- useHistory instead of useNavigate
import "./Categories.css";
import { faShoppingCart, faCar, faUtensils } from "@fortawesome/free-solid-svg-icons";

// Category logos
import amazonLogo from "./amazon.jpeg";
import uberLogo from "./uber.jpeg";
import zomatoLogo from "./zomoto.jpeg";

// Ride subcategory icons
import bikeIcon from "./bike.jpeg";
import cabIcon from "./cab.jpg";
import autoIcon from "./auto.jpg";

const Sidebar = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isRidesCollapsed, setIsRidesCollapsed] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const history = useHistory();  // <-- useHistory here

  const categories = {
    ecommerce: [],
    rides: ["Bike", "Cab", "Auto"],
    foods: [],
  };

  const categoryIcons = {
    ecommerce: faShoppingCart,
    rides: faCar,
    foods: faUtensils,
  };

  const categoryLogos = {
    ecommerce: amazonLogo,
    rides: uberLogo,
    foods: zomatoLogo,
  };

  const rideSubcategoryIcons = {
    Bike: bikeIcon,
    Cab: cabIcon,
    Auto: autoIcon,
  };

  const collapseSidebar = () => {
    setIsSidebarCollapsed(true);
    setTimeout(() => setIsSidebarCollapsed(false), 100);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    collapseSidebar();

    if (category === "foods") {
      history.push("/foodcomparison");  // <-- use history.push instead of navigate
    } else if (category === "ecommerce") {
      history.push("/productcomparison");
    } else if (category === "rides") {
      setIsRidesCollapsed((prev) => !prev); // Toggle rides visibility
    }
  };

  const handleSubcategoryClick = (subcategory) => {
    if (selectedCategory === "rides") {
      history.push(`/ridecomparison/${subcategory.toLowerCase()}`);
      collapseSidebar();
    }
  };

  return (
    <div className={`sidebar ${isSidebarCollapsed ? "collapsed" : ""}`}>
      <h2>Categories</h2>

      {/* Main Categories */}
      <div className="main-categories">
        {Object.keys(categories).map((category) => (
          <button
            key={category}
            className={selectedCategory === category ? "active-category" : ""}
            onClick={() => handleCategoryClick(category)}
          >
            <FontAwesomeIcon icon={categoryIcons[category]} className="category-icon" />
            <img src={categoryLogos[category]} alt={category} className="category-logo" />
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Subcategories for Rides */}
      {selectedCategory === "rides" && (
        <div className={`sub-categories ${isRidesCollapsed ? "collapsed" : ""}`}>
          {categories.rides.map((item, index) => (
            <button
              key={index}
              className="sub-category-btn"
              onClick={() => handleSubcategoryClick(item)}
            >
              <img src={rideSubcategoryIcons[item]} alt={item} className="subcategory-icon" />
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sidebar;
