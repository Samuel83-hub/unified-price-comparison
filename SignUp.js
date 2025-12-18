// src/SignUp.js
import React, { useState } from 'react';
import { auth } from './firebase'; // Your Firebase auth instance
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useHistory } from "react-router-dom"; // useHistory instead of useNavigate
import './AuthForm.css'; // Or your specific CSS file e.g., './SignUp.css'

const SignUp = () => { // Renamed from Registration
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(''); // Optional success message
  const [loading, setLoading] = useState(false);
  const history = useHistory(); // <-- useHistory here

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    console.log(`Attempting registration for email: ${email}`);

    if (!email || !password) {
      setError("Email and password are required.");
      setLoading(false);
      return;
    }
    if (password.length < 6) {
      setError("Password should be at least 6 characters long.");
      setLoading(false);
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      // Firebase automatically signs in the user upon successful registration.
      // App.js onAuthStateChanged will detect this and handle UI update.
      history.push("/"); // <-- use history.push here
    } catch (err) {
      console.error("Registration error - Code:", err.code, "Message:", err.message);
      if (err.code === 'auth/email-already-in-use') {
        setError("This email is already registered. Please try logging in or use a different email.");
      } else if (err.code === 'auth/weak-password') {
        setError("The password is too weak. Please choose a stronger password.");
      } else if (err.code === 'auth/invalid-email') {
        setError("The email address is not valid. Please enter a correct email format.");
      } else {
        setError(`Registration failed: ${err.message}.`);
      }
    } finally {
      setLoading(false);
    }
  };

  const switchToLogin = () => {
    history.push("/login"); // <-- use history.push here
  };

  return (
    <div className="auth-container"> {/* Or your specific container class e.g., signup-container */}
      <form className="auth-form" onSubmit={handleSignUp}>
        <h2>Create New Account</h2>
        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}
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
            placeholder="Password (min. 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
        <p>
          Already have an account?{' '}
          <button
            type="button"
            onClick={switchToLogin}
            className="switch-auth-button"
            disabled={loading}
          >
            Login here
          </button>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
