// src/pages/Checkout.js
import React, { useContext, useState } from "react";
import { CartContext } from "../store/cart-context";
import { sendOrderEmail } from "../services/emailService";
import "./Checkout.css";

export default function Checkout() {
  const { items, clear } = useContext(CartContext);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentId: "",
  });
  const [status, setStatus] = useState(null);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const total = items.reduce((sum, it) => sum + it.price * (it.quantity || 1), 0);
  const qrAmount = 100;

  const addressComplete =
    form.name && form.email && form.phone && form.address && form.city && form.pincode;

  function change(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (items.length === 0) return setStatus("⚠️ Cart is empty.");
    if (!form.paymentId) return setStatus("⚠️ Please enter Payment ID after QR payment.");

    const order = {
      customer: form,
      items: items.map((it) => ({
        title: it.title,
        selectedSize: it.selectedSize || "Not selected",
        selectedColor: it.selectedColor?.name || "Not selected",
        qty: it.quantity || 1,
        price: it.price,
      })),
      total,
      paidAmount: qrAmount,
      remainingAmount: total - qrAmount,
      paymentMethod: "QR Payment",
      paymentId: form.paymentId,
      date: new Date().toLocaleString(),
    };

    try {
      await sendOrderEmail(order);
      setStatus(`✅ Order placed! ₹${qrAmount} received. Payment ID: ${order.paymentId}`);
      setConfirmedOrder(order);
      clear();
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to send order.");
    }
  }

  return (
    <div className="checkout-container container">
      <div className="row">
        {/* Left: Address + Payment */}
        <div className="col-md-8 form-section">
          <h4 className="section-title">Shipping Details</h4>
          <form onSubmit={submit}>
            <input name="name" value={form.name} onChange={change} className="form-control mb-2" placeholder="Full Name" required />
            <input name="email" value={form.email} onChange={change} className="form-control mb-2" placeholder="Email" type="email" required />
            <input name="phone" value={form.phone} onChange={change} className="form-control mb-2" placeholder="Phone" required />
            <textarea name="address" value={form.address} onChange={change} className="form-control mb-2" placeholder="Address" required />
            <div className="row">
              <div className="col-md-6">
                <input name="city" value={form.city} onChange={change} className="form-control mb-2" placeholder="City" required />
              </div>
              <div className="col-md-6">
                <input name="pincode" value={form.pincode} onChange={change} className="form-control mb-2" placeholder="Pin Code" required />
              </div>
            </div>

            {/* ✅ QR Payment only after Address */}
            {addressComplete && (
              <div className="qr-section mt-3 text-center">
                <img src="https://i.ibb.co/sp3wqKhY/Whats-App-Image-2025-08-04-at-16-36-42.jpg" alt="QR Code" className="qr-img" />
                <p className="text-danger small">⚠️ Pay only ₹{qrAmount} to confirm your order.</p>
                <input name="paymentId" value={form.paymentId} onChange={change} className="form-control" placeholder="Enter Payment ID after ₹100 payment" required />
                <button className="btn btn-success mt-3 w-100" type="submit">
                  Confirm QR Payment — ₹{qrAmount}
                </button>
              </div>
            )}

            {status && <div className="alert alert-info mt-3">{status}</div>}
          </form>
        </div>

        {/* Right: Order Summary + Reviews */}
        <div className="col-md-4 summary-section">
          <h5>Order Summary</h5>
          {items.map((it, i) => (
            <div key={i} className="mb-2">
              <div className="fw-bold">{it.title}</div>
              <div>Size: {it.selectedSize || "Not selected"}</div>
              <div>Color: {it.selectedColor?.name || "Not selected"}</div>
              <div>₹{it.price} × {it.quantity}</div>
            </div>
          ))}
          <hr />
          <h6>Total: ₹{total}</h6>
          <h6>Advance (QR): ₹{qrAmount}</h6>
          <h6>Remaining: ₹{total - qrAmount}</h6>

          {confirmedOrder && (
            <div className="alert alert-success mt-3">
              <h6>✅ Payment Confirmed</h6>
              <p><b>Paid (QR):</b> ₹{confirmedOrder.paidAmount}</p>
              <p><b>Remaining:</b> ₹{confirmedOrder.remainingAmount}</p>
              <p><b>Payment ID:</b> {confirmedOrder.paymentId}</p>
            </div>
          )}

          {/* 🔹 Reviews Section */}
          <div className="reviews mt-4">
            <h6>Customer Reviews</h6>
            {items[0]?.reviews?.length ? (
              items[0].reviews.map((rev, i) => (
                <div key={i} className="card mb-2 shadow-sm border-0">
                  <div className="card-body p-2">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <strong>{rev.user}</strong>
                      <span className="text-warning">
                        {"⭐".repeat(rev.rating)}
                        {"☆".repeat(5 - rev.rating)}
                      </span>
                    </div>
                    <p className="mb-1 small">{rev.text}</p>
                    <small className="text-muted">{rev.date}</small>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted small">No reviews available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
