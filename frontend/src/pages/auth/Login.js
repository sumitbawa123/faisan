import React, { useState } from "react";
import { useHistory, Link } from "react-router-dom"; // ✅ Link import v5

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const history = useHistory();

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(
      (u) => u.email === form.email && u.password === form.password
    );
    if (found) {
      localStorage.setItem("auth", JSON.stringify(found));

      // ✅ Trigger header refresh
      window.dispatchEvent(new Event("storage"));

      alert(`Welcome, ${found.name}`);
      history.push("/"); // Homepage redirect
    } else {
      alert("Invalid credentials");
    }
  }

  return (
    <div style={styles.authContainer}>
      <h3 style={styles.heading}>Login</h3>
      <form onSubmit={submit}>
        <input
          style={styles.input}
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={change}
          onFocus={(e) => (e.target.style.borderColor = "#f50057")}
          onBlur={(e) => (e.target.style.borderColor = "#ddd")}
        />
        <input
          style={styles.input}
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={change}
          onFocus={(e) => (e.target.style.borderColor = "#f50057")}
          onBlur={(e) => (e.target.style.borderColor = "#ddd")}
        />
        <button style={styles.button}>Login</button>

        {/* ✅ Forgot Password Link */}
        <div style={styles.extraLinks}>
          <Link to="/auth/forgot" style={styles.link}>
            Forgot password?
          </Link>
        </div>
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
    background: "#f50057",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
  },
  extraLinks: {
    textAlign: "center",
    marginTop: "15px",
  },
  link: {
    color: "#f50057",
    fontWeight: "500",
    textDecoration: "none",
  },
};
