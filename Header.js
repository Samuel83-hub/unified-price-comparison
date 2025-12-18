import React from "react";
import { useHistory, useLocation, Link } from "react-router-dom"; // useHistory instead of useNavigate
import { auth } from "./firebase"; // Your Firebase auth instance
import { signOut } from "firebase/auth";

const Header = ({ currentUser, darkMode, setDarkMode }) => {
  const history = useHistory(); // <-- useHistory here
  const location = useLocation();

  const headerStyle = {
    backgroundColor: "#2C3E50",
    color: "#ffffff",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "1.1em",
    fontFamily: "'Roboto', sans-serif",
    boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
  };

  const logoStyle = {
    fontWeight: "bold",
    fontSize: "1.5em",
    textTransform: "uppercase",
    letterSpacing: "2px",
    color: "#ffffff",
    textDecoration: "none",
  };

  const navLinksStyle = {
    listStyleType: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    gap: "20px",
    alignItems: "center",
  };

  const navLinkStyle = {
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "500",
    padding: "10px 15px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    borderRadius: "25px",
    transition: "background-color 0.3s ease, transform 0.3s ease",
    border: "none",
    backgroundColor: "transparent",
    fontFamily: "'Roboto', sans-serif",
    fontSize: "1em",
  };

  const iconStyle = {
    marginRight: "8px",
    fontSize: "1.2em",
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      history.push("/login"); // <-- use history.push here
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  const getActiveStyle = (path) => {
    return location.pathname === path
      ? {
          backgroundColor: "#3498DB",
          color: "#ffffff",
        }
      : {};
  };

  return (
    <header style={headerStyle}>
      <Link to="/" style={logoStyle}>Price_Mitra</Link>
      <nav>
        <ul style={navLinksStyle}>
          <li>
            <Link to="/" style={{ ...navLinkStyle, ...getActiveStyle("/") }}>
              <i className="fas fa-home" style={iconStyle}></i> Home
            </Link>
          </li>
          <li>
            <Link to="/about" style={{ ...navLinkStyle, ...getActiveStyle("/about") }}>
              <i className="fas fa-info-circle" style={iconStyle}></i> About
            </Link>
          </li>
          <li>
            <Link to="/contact" style={{ ...navLinkStyle, ...getActiveStyle("/contact") }}>
              <i className="fas fa-phone-alt" style={iconStyle}></i> Contact Us
            </Link>
          </li>
          <li>
            <Link to="/follow" style={{ ...navLinkStyle, ...getActiveStyle("/follow") }}>
              <i className="fas fa-share-alt" style={iconStyle}></i> Follow Us
            </Link>
          </li>
          <li>
            {currentUser ? (
              <button
                onClick={handleLogout}
                style={{ ...navLinkStyle }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#c0392b'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <i className="fas fa-sign-out-alt" style={iconStyle}></i> Logout
              </button>
            ) : (
              <Link
                to="/login"
                style={{ ...navLinkStyle, ...getActiveStyle("/login") }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#3498DB'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = getActiveStyle("/login").backgroundColor || 'transparent'}
              >
                <i className="fas fa-sign-in-alt" style={iconStyle}></i> Login
              </Link>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
