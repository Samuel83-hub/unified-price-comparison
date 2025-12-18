import React from "react";
import "./CategoryFilter.css"; // Optional for custom filter styles

const CategoryFilter = ({ category, setCategory }) => {
  return (
    <div className="filter-container">
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Home Appliances">Home Appliances</option>
      </select>
    </div>
  );
};

export default CategoryFilter;
