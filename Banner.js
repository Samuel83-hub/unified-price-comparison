import React, { useState } from "react";
import "./Banner.css";

// Import your ad images
import ad1 from './a-1.jpeg';
import ad2 from './a-2.jpeg';
import ad3 from './a-3.jpeg';

const Banner = () => {
  // Create a state for the current index of the image
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  // Ad images and text
  const ads = [
    {
      id: 1,
      title: "Big Summer Sale!",
      description: "Get amazing discounts on our website this summer.",
      image: ad1,
    },
    {
      id: 2,
      title: "Exclusive Deals",
      description: "Check out the exclusive deals we've got for you!",
      image: ad2,
    },
    {
      id: 3,
      title: "Special Offers",
      description: "Limited time offers just for you!",
      image: ad3,
    },
  ];

  // Function to move to the next image
  const handleNextAd = () => {
    setCurrentAdIndex((prevIndex) => (prevIndex + 1) % ads.length);
  };

  return (
    <div className="banner-wrapper">
      <div className="banner-content">
        <h2>{ads[currentAdIndex].title}</h2>
        <p>{ads[currentAdIndex].description}</p>
        <img
          src={ads[currentAdIndex].image}
          alt={ads[currentAdIndex].title}
          className="banner-image"
        />
      </div>
      {/* Next Button */}
      <button className="next-button" onClick={handleNextAd}>
        Next
      </button>
    </div>
  );
};

export default Banner;
