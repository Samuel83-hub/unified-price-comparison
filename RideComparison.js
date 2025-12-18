import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./RideComparison.css";

import leftImage from "./ride-left.jpeg";
import rightImage from "./ride-right.jpeg";

import bikeIcon from "./bike.jpeg";
import cabIcon from "./cab.jpg";
import autoIcon from "./auto.jpg";

import { FaStar, FaClock, FaDollarSign } from "react-icons/fa";

const rideSubcategoryIcons = {
  bike: bikeIcon,
  cab: cabIcon,
  auto: autoIcon,
};

const externalIcons = {
  bike: "https://th.bing.com/th?q=Taxi+Bike+White+Background&w=120&h=120&c=1&rs=1&qlt=90&cb=1&dpr=1.1&pid=InlineBlock&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",
  cab: "https://th.bing.com/th/id/OIP.sMZ2SvO5auDiWbyIiNS8ygHaFQ?w=255&h=181&c=7&r=0&o=5&dpr=1.1&pid=1.7",
  auto: "https://th.bing.com/th/id/OIP.p1dwZL7M2p8sNxSS0bYPNAHaD_?w=301&h=180&c=7&r=0&o=5&dpr=1.1&pid=1.7",
  default: "https://example.com/default.png",
};

function RideComparison() {
  const { type } = useParams();
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");

  const fetchRidePrice = async () => {
    if (!pickup.trim() || !destination.trim()) {
      alert("Please enter both pickup and destination!");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/getPrices", {
        pickup,
        destination,
        type,
      });
      setRides(response.data.rides || []);
      setBookingMessage(""); // Clear booking message on new search
    } catch (error) {
      console.error("Error fetching prices:", error);
      alert("Failed to fetch ride prices. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const getRideLogo = (service) => {
    if (!service) return externalIcons.default;
    const lower = service.toLowerCase();
    return rideSubcategoryIcons[lower] || externalIcons[lower] || externalIcons.default;
  };

  const getLowestPriceRide = () => {
    if (!rides.length) return null;
    return rides.reduce((lowest, current) =>
      parseFloat(current.price) < parseFloat(lowest.price) ? current : lowest
    );
  };

  const handleBookRide = (ride) => {
    if (!ride?.url) {
      alert("Booking URL not available for this ride.");
      return;
    }
    setBookingMessage(`You have selected ${ride.service}. Redirecting to their website...`);
    window.open(ride.url, "_blank");
  };

  const lowestPriceRide = getLowestPriceRide();

  return (
    <div className="ride-comparison-layout">
      <div className="side-image left-image">
        <img src={leftImage} alt="Left Side" />
      </div>

      <div className="main-content">
        <div className="subcategory-header">
          <img
            src={rideSubcategoryIcons[type] || externalIcons[type] || externalIcons.default}
            alt={type}
            className="subcategory-icon"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = externalIcons.default;
            }}
          />
          <h2 className="subcategory-title">
            {type ? `${type.charAt(0).toUpperCase() + type.slice(1)} Rides` : "Rides"}
          </h2>
        </div>

        <h1>Compare Rides, Save Time & Money</h1>

        <div className="ride-form">
          <input
            type="text"
            placeholder="Pickup Location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
          />
          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
          <button className="compare-btn" onClick={fetchRidePrice} disabled={loading}>
            {loading ? "Fetching..." : "Compare Rides"}
          </button>
        </div>

        {rides.length > 0 && (
          <div className="rides-list">
            {rides.map((ride, index) => {
              const isLowest = parseFloat(ride.price) === parseFloat(lowestPriceRide?.price);
              return (
                <div
                  key={index}
                  className={`ride-card ${isLowest ? "highlight-lowest-price" : ""}`}
                >
                  {isLowest && <div className="lowest-price-label">Lowest Price</div>}

                  <div className="ride-info">
                    <img src={getRideLogo(ride.service)} alt={ride.service} className="ride-logo" />
                    <h2>
                      {ride.service} <FaStar className="rating-icon" /> {ride.rating || "N/A"}
                    </h2>
                  </div>

                  <p>Estimated distance: {ride.estimatedDistance || "N/A"} km</p>

                  <p>
                    <FaClock /> Arrival: {ride.arrivalTime || "N/A"} min | Trip:{" "}
                    {ride.tripDuration || "N/A"} min
                  </p>

                  <p>
                    <FaDollarSign /> Price: ₹{ride.price || "N/A"}
                  </p>

                  <div className="features">
                    {(ride.features || []).map((feature, i) => (
                      <span key={i} className="feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <button className="book-btn" onClick={() => handleBookRide(ride)}>
                    Book Ride
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {bookingMessage && (
          <div className="booking-message">
            <p>{bookingMessage}</p>
          </div>
        )}
      </div>

      <div className="side-image right-image">
        <img src={rightImage} alt="Right Side" />
      </div>
    </div>
  );
}

export default RideComparison;
