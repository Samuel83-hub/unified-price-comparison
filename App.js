import React, { useState, useEffect } from "react";
import { Switch, Route, useHistory, useLocation, Redirect } from "react-router-dom";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

// Import your page/layout components
import Categories from "./Categories";
import ProductComparison from "./ProductComparison";
import FoodComparison from "./FoodComparison";
import RideComparison from "./RideComparison";
import Footer from "./Footer";
import Header from "./Header";
import Login from "./Login";
import SignUp from "./SignUp";
import About from "./About";
import Contact from "./Contact";
import DealDashStreet from "./DealDashStreet";
import Home from "./Home";
import FollowUs from "./FollowUs";

import "./Categories.css";
import "./App.css";

const App = () => {
  const history = useHistory();
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(localStorage.getItem("darkMode") === "true");
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  // Dark mode effect
  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Firebase auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  const handleCategorySelect = (category) => {
    if (category === "bike" || category === "cab" || category === "auto") {
      history.push(`/ridecomparison/${category.toLowerCase()}`);
    } else if (category === "foods") {
      history.push("/foodcomparison");
    } else if (category === "ecommerce") {
      history.push("/productcomparison");
    }
  };

  if (loadingAuth) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        Loading...
      </div>
    );
  }

  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div className={darkMode ? "dark-mode" : "light-mode"}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} currentUser={currentUser} />

      <div className="main-container">
        {location.pathname === "/" && currentUser && (
          <div className="categories-container">
            <Categories onSelectCategory={handleCategorySelect} />
          </div>
        )}

        <div className="content-container">
          <Switch>
            {/* Auth routes */}
            <Route
              exact
              path="/login"
              render={() => (!currentUser ? <Login /> : <Redirect to="/" />)}
            />
            <Route
              exact
              path="/signup"
              render={() => (!currentUser ? <SignUp /> : <Redirect to="/" />)}
            />

            {/* Protected routes */}
            <Route
              exact
              path="/"
              render={() => (currentUser ? <Home /> : <Redirect to="/login" />)}
            />
            <Route
              exact
              path="/follow"
              render={() => (currentUser ? <FollowUs /> : <Redirect to="/login" />)}
            />
            <Route
              exact
              path="/about"
              render={() => (currentUser ? <About /> : <Redirect to="/login" />)}
            />
            <Route
              exact
              path="/contact"
              render={() => (currentUser ? <Contact /> : <Redirect to="/login" />)}
            />
            <Route
              exact
              path="/dealdashstreet"
              render={() => (currentUser ? <DealDashStreet /> : <Redirect to="/login" />)}
            />
            <Route
              exact
              path="/productcomparison"
              render={() => (currentUser ? <ProductComparison /> : <Redirect to="/login" />)}
            />
            <Route
              exact
              path="/foodcomparison"
              render={() => (currentUser ? <FoodComparison /> : <Redirect to="/login" />)}
            />
            <Route
              path="/ridecomparison/:type"
              render={(props) =>
                currentUser ? <RideComparison {...props} /> : <Redirect to="/login" />
              }
            />

            {/* Fallback */}
            <Route
              render={() => <Redirect to={currentUser ? "/" : "/login"} />}
            />
          </Switch>
        </div>
      </div>

      {!isAuthPage && <Footer />}
    </div>
  );
};

export default App;
