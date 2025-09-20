import React, { useState } from "react";

export default function Forgot() {
  const [email, setEmail] = useState("");

  function submit(e) {
    e.preventDefault();
    alert("Redirecting to Signup page...");
    window.location.href = "/signup";
  }

  return (
    <div style={styles.authContainer}>
      <h3 style={styles.heading}>Forgot Password</h3>
      <form onSubmit={submit}>
        <input
          style={styles.input}
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onFocus={(e) => (e.target.style.borderColor = "#f50057")}
          onBlur={(e) => (e.target.style.borderColor = "#ddd")}
        />
        <button style={styles.button}>Reset Password</button>
      </form>
    </div>
  );
}

const styles = {
  authContainer: {
    maxWidth: "450px",
    margin: "60px auto",
    padding: "30px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  },
  heading: { textAlign: "center", marginBottom: "25px", color: "#f50057" },
  input: {
    display: "block",
    width: "100%",
    marginBottom: "15px",
    padding: "12px 14px",
    border: "2px solid #ddd",
    borderRadius: "8px",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s ease",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: " #f50057",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
  },
};
