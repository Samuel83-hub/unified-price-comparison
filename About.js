import React from "react";

const About = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>✨ About <span style={styles.brand}>Price_Mitra</span></h2>
      <p style={styles.paragraph}>
        <strong>Welcome to Price_Mitra</strong>, your trusted partner in smart shopping decisions! We make your shopping experience simpler, faster, and more rewarding by showing you the best deals from your favorite platforms — all in one place.
      </p>

      {/* Vision Section */}
      <div style={styles.section}>
        <h3 style={styles.subTitle}>🔭 Our Vision</h3>
        <p style={styles.paragraph}>
          To become the most reliable price comparison hub in India, empowering users to shop confidently and cost-effectively across e-commerce, food delivery, and ride platforms.
        </p>
      </div>

      {/* Mission Section */}
      <div style={styles.section}>
        <h3 style={styles.subTitle}>🎯 Our Mission</h3>
        <p style={styles.paragraph}>
          Our mission is to help users save time and money by enabling seamless comparison of real-time prices, delivery times, and deals across platforms like Amazon, Flipkart, Swiggy, Zomato, Ola, Uber, and Rapido.
        </p>
      </div>

      {/* What We Do */}
      <div style={styles.section}>
        <h3 style={styles.subTitle}>💡 What We Do</h3>
        <p style={styles.paragraph}>
          Price_Mitra aggregates price, rating, and delivery data from leading platforms and presents it in a simple, user-friendly interface so you can make quick and smart choices — whether you're shopping for gadgets, booking a ride, or ordering food.
        </p>
      </div>

      {/* Why Choose Us */}
      <div style={styles.section}>
        <h3 style={styles.subTitle}>🚀 Why Choose Us?</h3>
        <ul style={styles.list}>
          <li style={styles.listItem}><strong>Comprehensive Listings:</strong> Compare across a wide range of vendors and services.</li>
          <li style={styles.listItem}><strong>Real-Time Updates:</strong> Stay informed with the latest prices and surge alerts.</li>
          <li style={styles.listItem}><strong>Easy to Use:</strong> A clean and responsive design that works on any device.</li>
          <li style={styles.listItem}><strong>Data Transparency:</strong> Honest comparisons with no hidden biases.</li>
        </ul>
      </div>

      {/* Community */}
      <div style={styles.section}>
        <h3 style={styles.subTitle}>🌐 Join Our Community</h3>
        <p style={styles.paragraph}>
          At Price_Mitra, we value smart shopping and shared knowledge. Connect with us, share your feedback, and be part of a smarter savings revolution.
        </p>
      </div>

      {/* Footer */}
      <div style={styles.footerContainer}>
        <p style={styles.paragraph}>Thank you for choosing Price_Mitra — where value meets clarity!</p>
        <p style={styles.footer}>🛍️ Happy Savings!</p>
        <p style={styles.footer}>— The Price_Mitra Team</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    textAlign: "left",
    maxWidth: "960px",
    margin: "40px auto",
    backgroundColor: "#fdfdfd",
    borderRadius: "14px",
    boxShadow: "0 6px 24px rgba(0,0,0,0.1)",
    fontFamily: "'Poppins', sans-serif",
  },
  title: {
    fontSize: "2.7em",
    fontWeight: "700",
    marginBottom: "15px",
    color: "#0d1b2a",
  },
  brand: {
    background: "linear-gradient(to right, #1fa2ff, #12d8fa, #a6ffcb)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subTitle: {
    fontSize: "1.6em",
    marginTop: "30px",
    marginBottom: "12px",
    color: "#102a43",
    fontWeight: "600",
  },
  paragraph: {
    fontSize: "1.1em",
    lineHeight: "1.8",
    marginBottom: "20px",
    color: "#333",
    fontWeight: "400",
  },
  list: {
    paddingLeft: "24px",
    marginBottom: "24px",
  },
  listItem: {
    marginBottom: "12px",
    fontSize: "1.1em",
    color: "#444",
  },
  footerContainer: {
    marginTop: "40px",
    borderTop: "1px solid #e3e3e3",
    paddingTop: "20px",
  },
  footer: {
    fontStyle: "italic",
    fontWeight: "500",
    color: "#0d1b2a",
  },
  section: {
    marginBottom: "30px",
  },
};

export default About;
