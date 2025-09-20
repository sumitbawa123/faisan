// src/components/Footer.js
import React, { useState, useEffect } from "react";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setMessage("❌ Please enter a valid email address");
      return;
    }
    setMessage("✅ Subscription successful! Thank you.");
    setEmail("");
  }

  // ✅ Message auto-hide after 3 sec
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <footer className="footer">
      <div className="container footer-top">
        {/* Left: Logo & Copy */}
        <div className="footer-col">
          <h2 className="footer-logo">
            K A R L <span>FASHION</span>
          </h2>
          <p className="footer-copy">
            Copyright ©2025 All rights reserved | Made with ♡ by Colorlib &
            distributed by ThemeWagon
          </p>
        </div>

        {/* Middle Links */}
        <div className="footer-col">
          <ul>
            <li>About</li>
            <li>Blog</li>
            <li>FAQ</li>
            <li>Returns</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-col">
          <ul>
            <li>My Account</li>
            <li>Shipping</li>
            <li>Our Policies</li>
            <li>Affiliates</li>
          </ul>
        </div>

        {/* Right: Newsletter */}
        <div className="footer-col newsletter">
          <h5>Subscribe to our newsletter</h5>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Your email here"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">SUBSCRIBE</button>
          </form>
          {message && <p className="newsletter-msg">{message}</p>}
        </div>
      </div>

      {/* Social Icons */}
      <div className="footer-social">
        <i className="fab fa-pinterest"></i>
        <i className="fab fa-facebook"></i>
        <i className="fab fa-twitter"></i>
        <i className="fab fa-linkedin"></i>
      </div>

      
    </footer>
  );
}
