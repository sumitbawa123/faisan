import React, { useContext, useState, useEffect } from "react";
import { Link, useHistory } from "react-router-dom";
import { CartContext } from "../store/cart-context";
import { FaUser, FaUserPlus, FaSignOutAlt } from "react-icons/fa";
import "./Header.css";

export default function Header() {
  const { items } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const history = useHistory();

  useEffect(() => {
    const authUser = JSON.parse(localStorage.getItem("auth"));
    if (authUser) setUser(authUser);

    const handleStorageChange = () => {
      const updatedUser = JSON.parse(localStorage.getItem("auth"));
      setUser(updatedUser);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("auth");
    window.dispatchEvent(new Event("storage")); // ✅ Trigger update
    alert("Logged out successfully!");
    history.push("/login");
  }

  return (
    <header className="header">
      <div className="logo-top">
        <Link to="/" className="logo-center">
          K A R L <span>FASHION</span>
        </Link>
      </div>

      <nav className="navbar">
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>HOME</Link></li>
          <li><Link to="/pages" onClick={() => setMenuOpen(false)}>PAGES ▾</Link></li>
          <li><Link to="/dresses" onClick={() => setMenuOpen(false)}>DRESSES</Link></li>
          <li><Link to="/shoes" onClick={() => setMenuOpen(false)}>SHOES</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)}>CONTACT</Link></li>
        </ul>

        <div className="nav-actions">
          <Link to="/cart" className="cart" onClick={() => setMenuOpen(false)}>
            <i className="fas fa-shopping-bag"></i>
            <span className="badge">{items.length}</span>
            Your Bag
          </Link>

          <a href="tel:+346573556778" className="phone-btn">
            <i className="fas fa-phone-alt"></i>
            +34 657 3556 778
          </a>

          {user ? (
            <>
              <span className="user-name">Hi, {user.name}</span>
              <button className="auth-icon logout-btn" onClick={handleLogout}>
                <FaSignOutAlt />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="auth-icon"><FaUser /></Link>
              <Link to="/signup" className="auth-icon"><FaUserPlus /></Link>
            </>
          )}
        </div>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <i className="fas fa-bars"></i>
        </button>
      </nav>
    </header>
  );
}
