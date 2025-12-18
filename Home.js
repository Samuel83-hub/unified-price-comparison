import React, { useState, useEffect } from "react";
import "./Home.css";
import ad1 from "./a-1.jpeg";
import ad2 from "./a-2.jpeg";
import ad3 from "./a-3.jpeg";

const Home = () => {
  const images = [ad1, ad2, ad3];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  // Example URLs for Amazon and Flipkart — replace with actual product links
  const productLinks = {
    "Apple iPhone 14": {
      amazon: "https://www.amazon.in/dp/B0BDJFMZK8",
      flipkart: "https://www.flipkart.com/apple-iphone-14/p/itm03d6e03bc403d",
    },
    "Samsung Galaxy S22": {
      amazon: "https://www.amazon.in/dp/B09QJ6N5LR",
      flipkart: "https://www.flipkart.com/samsung-galaxy-s22/p/itmce9dd13377e25",
    },
    "Sony WH-1000XM4": {
      amazon: "https://www.amazon.in/dp/B0863TXGM3",
      flipkart: "https://www.flipkart.com/sony-wh-1000xm4/p/itm3f7f6b7c58e4c",
    },
    "Dell XPS 13": {
      amazon: "https://www.amazon.in/dp/B09J5TVJLT",
      flipkart: "https://www.flipkart.com/dell-xps-13/p/itm123456789",
    },
  };

  const products = [
    {
      name: "Apple iPhone 14",
      imageUrl: "https://m.media-amazon.com/images/I/61bK6PMOC3L._AC_UF1000,1000_QL80_.jpg",
      amazon: { price: 69999 },
      flipkart: { price: 68999 },
    },
    {
      name: "Samsung Galaxy S22",
      imageUrl: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6472/6472835_sd.jpg",
      amazon: { price: 64999 },
      flipkart: { price: 63999 },
    },
    {
      name: "Sony WH-1000XM4",
      imageUrl: "https://m.media-amazon.com/images/I/71o8Q5XJS5L._AC_UF1000,1000_QL80_.jpg",
      amazon: { price: 29999 },
      flipkart: { price: 28999 },
    },
    {
      name: "Dell XPS 13",
      imageUrl: "https://th.bing.com/th/id/OIP.u-WMhEdVK8Djt3-3mB5x_AHaF7?w=208&h=180&c=7&r=0&o=7&cb=iwp2&dpr=1.1&pid=1.7&rm=3",
      amazon: { price: 99999 },
      flipkart: { price: 97999 },
    },
  ];

  return (
    <div className="home-container">
      {/* 🚀 Advertisement Carousel */}
      <div className="advertisement-carousel">
        <img
          src={images[currentIndex]}
          alt={`Advertisement ${currentIndex + 1}`}
          className="carousel-image"
        />
      </div>

      {/* 🌟 Trending Deals */}
      <section className="trending-deals" aria-labelledby="trending-deals-heading">
        <h2 id="trending-deals-heading">Trending Deals</h2>
        <div className="deals-grid">
          {products.map((product, index) => (
            <div key={index} className="deal-card" role="group" aria-label={`Deal for ${product.name}`}>
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="product-image"
                  loading="lazy"
                />
              ) : (
                <div className="product-image-placeholder">No Image</div>
              )}
              <h4>{product.name}</h4>
              <p>
                <strong>Amazon:</strong> {product.amazon.price ? `₹${product.amazon.price}` : "N/A"}
              </p>
              <p>
                <strong>Flipkart:</strong> {product.flipkart.price ? `₹${product.flipkart.price}` : "N/A"}
              </p>

              <div className="deal-buttons">
                <a
                  href={productLinks[product.name]?.amazon || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="deal-button amazon"
                >
                  Amazon
                </a>
                <a
                  href={productLinks[product.name]?.flipkart || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="deal-button flipkart"
                >
                  Flipkart
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🔍 Explore Categories */}
      <section className="explore-categories">
        <h2>Explore Categories</h2>
        <div className="category-list">
          <button className="category" onClick={() => window.location.href = "/productcomparison"}>
            E-commerce
          </button>
          <button className="category" onClick={() => window.location.href = "/ridecomparison/bike"}>
            Rides
          </button>
          <button className="category" onClick={() => window.location.href = "/foodcomparison"}>
            Foods
          </button>
        </div>
      </section>

      {/* 💡 How it Works */}
      <section className="how-it-works" aria-labelledby="how-it-works-heading">
        <h2 id="how-it-works-heading">How This Website Works</h2>
        <p>
          This platform compares prices across E-commerce, Ride and Food platforms to get you the best deal in seconds.
        </p>
      </section>
    </div>
  );
};

export default Home;
