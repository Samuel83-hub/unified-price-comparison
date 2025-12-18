import React, { useState } from "react";
import { rtdb } from "./firebase";
import { ref, push, serverTimestamp, set } from "firebase/database";

const ContactForm = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!name.trim() || !message.trim()) {
      setError("Name and message cannot be empty.");
      setLoading(false);
      return;
    }

    try {
      const contactsRef = ref(rtdb, "contacts");
      const newMessageRef = push(contactsRef);

      const contactData = {
        name,
        message,
        createdAt: serverTimestamp(),
      };

      await set(newMessageRef, contactData);

      setSuccess("Message sent successfully!");
      setName("");
      setMessage("");
    } catch (err) {
      setError(`Failed to send message: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Updated styles:
  const containerStyle = {
    padding: "40px 30px",
    maxWidth: "450px",
    margin: "50px auto",
    backgroundColor: "#1e1e2f",
    borderRadius: "16px",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.3)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#e0e0e0",
  };

  const headingStyle = {
    fontSize: "2.4rem",
    fontWeight: "700",
    marginBottom: "30px",
    color: "#ffffff",
    textAlign: "center",
    letterSpacing: "1.5px",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    fontSize: "1.0rem",
    color: "#9ca3af",
  };

  const inputStyle = {
    width: "95%",
    padding: "14px 15px",
    marginBottom: "25px",
    borderRadius: "10px",
    border: "2px solid #44475a",
    backgroundColor: "#2c2c42",
    color: "#e0e0e0",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.3s ease",
  };

  const inputFocusStyle = {
    borderColor: "#7f5af0",
    boxShadow: "0 0 8px #7f5af0",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: "#7f5af0",
    border: "none",
    borderRadius: "12px",
    color: "#fff",
    fontWeight: "700",
    fontSize: "1.2rem",
    cursor: loading ? "not-allowed" : "pointer",
    opacity: loading ? 0.75 : 1,
    transition: "background-color 0.3s ease",
  };

  const buttonHoverStyle = {
    backgroundColor: "#5a3dcf",
  };

  const messageStyle = {
    padding: "14px 20px",
    borderRadius: "12px",
    marginBottom: "20px",
    fontWeight: "600",
    textAlign: "center",
  };

  const errorStyle = {
    ...messageStyle,
    backgroundColor: "#ff4c4c",
    color: "#fff",
  };

  const successStyle = {
    ...messageStyle,
    backgroundColor: "#4caf50",
    color: "#fff",
  };

  // To add input focus effect, we'll use React state:
  const [focusName, setFocusName] = useState(false);
  const [focusMsg, setFocusMsg] = useState(false);

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Contact Us</h2>

      {error && <div style={errorStyle}>{error}</div>}
      {success && <div style={successStyle}>{success}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="contact-name" style={labelStyle}>
          Name:
        </label>
        <input
          id="contact-name"
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onFocus={() => setFocusName(true)}
          onBlur={() => setFocusName(false)}
          style={{
            ...inputStyle,
            ...(focusName ? inputFocusStyle : {}),
          }}
          disabled={loading}
          required
        />

        <label htmlFor="contact-message" style={labelStyle}>
          Message:
        </label>
        <textarea
          id="contact-message"
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onFocus={() => setFocusMsg(true)}
          onBlur={() => setFocusMsg(false)}
          style={{
            ...inputStyle,
            height: "140px",
            resize: "vertical",
            ...(focusMsg ? inputFocusStyle : {}),
          }}
          disabled={loading}
          required
        />

        <button
          type="submit"
          style={buttonStyle}
          disabled={loading}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = buttonHoverStyle.backgroundColor;
          }}
          onMouseLeave={(e) => {
            if (!loading) e.currentTarget.style.backgroundColor = buttonStyle.backgroundColor;
          }}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
