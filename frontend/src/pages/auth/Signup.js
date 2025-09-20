import React, { useState } from "react";
import { useHistory } from "react-router-dom";

function fakeSaveUser(user) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const history = useHistory();

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function submit(e) {
    e.preventDefault();
    fakeSaveUser(form);
    localStorage.setItem("auth", JSON.stringify(form));

    // ✅ Trigger header refresh
    window.dispatchEvent(new Event("storage"));

    alert("Signup success");
    history.push("/");
  }

  return (
    <div style={styles.authContainer}>
      <h3 style={styles.heading}>Signup</h3>
      <form onSubmit={submit}>
        <input
          style={styles.input}
          name="name"
          placeholder="Full name"
          value={form.name}
          onChange={change}
          onFocus={(e) => (e.target.style.borderColor = "#f50057")}
          onBlur={(e) => (e.target.style.borderColor = "#ddd")}
        />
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
        <button style={styles.button}>Create Account</button>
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
};
