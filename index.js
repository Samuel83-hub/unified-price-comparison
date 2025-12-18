import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';  // Import BrowserRouter (No need for alias)
import './index.css';  // Import CSS
import App from './App';  // Main app component
import reportWebVitals from './reportWebVitals';  // Performance monitoring

// Create the root and wrap the App component with BrowserRouter (Only one instance needed)
const root = ReactDOM.createRoot(document.getElementById('root')); // Create root for React 18+
root.render(
  <React.StrictMode>
    <BrowserRouter> {/* Wrapping the App in BrowserRouter for routing */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
