// src/pages/CartPage.js
import React, { useContext } from "react";
import { CartContext } from "../store/cart-context";
import { Link } from "react-router-dom";

export default function CartPage() {
  const { items, removeFromCart, increaseQty, decreaseQty } =
    useContext(CartContext);
  const total = items.reduce((s, p) => s + p.price * p.quantity, 0);

  const bannerStyle = {
    position: "relative",
    height: "100vh",
    backgroundImage:
      "url('https://img.freepik.com/premium-photo/woman-holding-fashionable-bag-street_99433-538.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "#fff",
  };

  const overlayStyle = {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
  };

  return (
    <div style={bannerStyle}>
      <div style={overlayStyle}></div>

      {/* Left Section */}
      <div
        className="d-flex flex-column justify-content-center h-100"
        style={{ position: "relative", zIndex: 2, paddingLeft: "60px" }}
      >
        <h1 className="fw-bold mb-3" style={{ fontSize: "3rem" }}>
          YOUR CART
        </h1>
        {items.length === 0 ? (
          <p className="mb-4">Looks like you haven’t added anything yet.</p>
        ) : (
          <p className="mb-4">Review your items and proceed to checkout.</p>
        )}
        <div className="d-flex justify-content-start">
          <Link
            to="/"
            className="btn px-4 py-2"
            style={{
              border: "2px solid #f50057",
              color: "#fcf9fbff",
              background: "transparent",
              fontWeight: "500",
              borderRadius: "6px",
              textDecoration: "none",
            }}
          >
            🛒 GO SHOPPING
          </Link>
        </div>
      </div>

      {/* Right Cart Drawer */}
      {items.length > 0 && (
        <div
          className="offcanvas offcanvas-end show text-dark bg-white shadow"
          tabIndex="-1"
          style={{
            visibility: "visible",
            width: "400px",
            position: "absolute",
            right: 0,
            top: 0,
            height: "100%",
            zIndex: 3,
          }}
        >
          <div className="offcanvas-header border-bottom">
            <h5 className="offcanvas-title">Your Cart</h5>
            <Link to="/" className="btn-close text-reset"></Link>
          </div>

          <div className="offcanvas-body d-flex flex-column">
            <ul className="list-group mb-3 flex-grow-1 overflow-auto">
              {items.map((it, idx) => (
                <li
                  key={idx}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div className="d-flex align-items-center gap-3">
                    <img
                      src={it.images[0]}
                      style={{ height: 50 }}
                      alt="thumb"
                      className="rounded"
                    />
                    <div>
                      <strong>{it.title}</strong>
                      <div className="text-muted small">
                        ₹{it.price} x {it.quantity} = ₹
                        {it.price * it.quantity}
                      </div>
                      <div className="small">
                        Size: <b>{it.selectedSize || "Not selected"}</b>
                      </div>
                      <div className="small d-flex align-items-center">
                        Color:
                        <span
                          style={{
                            display: "inline-block",
                            width: 16,
                            height: 16,
                            borderRadius: "50%",
                            backgroundColor: it.selectedColor?.hex || "#ccc",
                            marginLeft: 5,
                            border: "1px solid #ccc",
                          }}
                        ></span>
                        <span className="ms-2">
                          {it.selectedColor?.name || "Not selected"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => decreaseQty(idx)}
                    >
                      -
                    </button>
                    <span>{it.quantity}</span>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => increaseQty(idx)}
                    >
                      +
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => removeFromCart(idx)}
                    >
                      ✕
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-top pt-3">
              <h5>Total: ₹{total}</h5>
              <Link className="btn btn-primary w-100 mt-2" to="/checkout">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
