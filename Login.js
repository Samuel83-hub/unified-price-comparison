// src/Login.js
import React, { useState } from "react";
import { auth } from "./firebase"; // Your Firebase auth instance
import { signInWithEmailAndPassword } from "firebase/auth";
import { useHistory } from "react-router-dom"; // useHistory instead of useNavigate
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const history = useHistory(); // <-- useHistory here

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    console.log(`Attempting login with Email: ${email}`);

    if (!email || !password) {
      setError("Email and password fields cannot be empty.");
      setLoading(false);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // App.js onAuthStateChanged handles UI update and redirect
      history.push("/"); // <-- use history.push here
    } catch (err) {
      console.error("Login Firebase Error Code:", err.code);
      console.error("Login Firebase Error Message:", err.message);

      if (err.code === "auth/user-not-found" || err.code === "auth/invalid-email") {
        setError("User not found with this email. Please check your email or register.");
      } else if (err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        setError("Incorrect email or password. Please try again.");
      } else if (err.code === "auth/too-many-requests") {
        setError(
          "Access temporarily disabled due to too many failed login attempts. Please reset your password or try again later."
        );
      } else {
        setError(`Login failed: ${err.message} (Code: ${err.code})`);
      }
    } finally {
      setLoading(false);
    }
  };

  const redirectToSignUp = () => {
    history.push("/signup"); // <-- use history.push here
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login</h2>
        <div className="input-group">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <div className="button-container">
          <button onClick={handleLogin} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
          <button onClick={redirectToSignUp} disabled={loading} type="button">
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
