import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p>© 2025 DealDashStreet. All Rights Reserved.</p>
      <p>
        <a href="/contact">Contact Us</a> | <a href="/about">About</a> |{" "}
        <a href="https://twitter.com">Twitter</a> |{" "}
        <a href="https://facebook.com">Facebook</a>
      </p>
    </footer>
  );
};

export default Footer;
