const express = require("express");
const cors = require("cors");
const { fetchFoodData } = require("./models/foodComparison");

const app = express();
app.use(cors());
app.use(express.json());

// Function to simulate ride price and add website URLs
const generateRideEstimate = (distance, service) => {
  const baseFare = {
    Uber: 30,
    Ola: 28,
    Rapido: 20,
  };

  const perKmRate = {
    Uber: 12,
    Ola: 10,
    Rapido: 8,
  };

  const surgeMultiplier = [1, 1.2, 1.5]; // Random surge pricing
  const surge = surgeMultiplier[Math.floor(Math.random() * surgeMultiplier.length)];

  const price = (baseFare[service] + distance * perKmRate[service]) * surge;

  // Website URLs for each service
  const serviceUrls = {
    Uber: "https://www.uber.com/ride",  // Uber website URL
    Ola: "https://www.olacabs.com/ride",  // Ola website URL
    Rapido: "https://www.rapido.bike/Home",  // Rapido website URL
  };

  return {
    service,
    rating: (4 + Math.random() * 1).toFixed(1), // Generate ratings between 4.0 - 5.0
    arrivalTime: Math.floor(Math.random() * 10) + 3, // Arrival time between 3 - 10 min
    tripDuration: Math.floor(distance * 3) + 10, // Rough estimate (3 min/km + base 10 min)
    price: price.toFixed(2),
    estimatedDistance: distance.toFixed(1),
    features: [
      "Cashless payment",
      Math.random() > 0.5 ? "Professional driver" : "Shared rides available",
    ],
    url: serviceUrls[service], // Add the website URL for each service
  };
};

// API Endpoint for Simulated Ride Prices
app.post("/getPrices", (req, res) => {
  const { pickup, destination } = req.body;

  if (!pickup || !destination) {
    return res.status(400).json({ error: "Pickup and destination required" });
  }

  const distance = Math.random() * (10 - 2) + 2; // Simulating random distances (2 - 10 km)
  const rides = ["Uber", "Ola", "Rapido"].map((service) =>
    generateRideEstimate(distance, service)
  );

  res.json({ rides });
});

// API Endpoint for Food Comparison
app.get("/compare-food", async (req, res) => {
  const { dish } = req.query;
  if (!dish) {
    return res.status(400).json({ error: "Dish name is required" });
  }

  const comparison = await fetchFoodData(dish);
  if (!comparison) {
    return res.status(500).json({ error: "Failed to fetch food prices" });
  }

  res.json(comparison);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
