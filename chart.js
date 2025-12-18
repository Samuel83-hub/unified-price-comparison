import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import React from 'react';

// Registering chart components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const PriceHistoryGraph = ({ product }) => {
  const data = {
    labels: product.priceHistory.map(entry => entry.timestamp), // Dates
    datasets: [
      {
        label: 'Price',
        data: product.priceHistory.map(entry => entry.price), // Prices
        borderColor: 'rgba(75,192,192,1)',
        backgroundColor: 'rgba(75,192,192,0.2)',
        fill: true,
      },
    ],
  };

  return <Line data={data} />;
};

export default PriceHistoryGraph;
