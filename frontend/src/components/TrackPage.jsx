// src/components/TrackPage.jsx
import React, { useState } from "react";

export default function TrackPage() {
  const [awb, setAwb] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  // Backend API (Dev vs Prod switch)
  const SERVER_URL =
    process.env.NODE_ENV === "development"
      ? "http://localhost:5000/api/track"
      : "/api/track";

  async function handleTrack(e) {
    e.preventDefault();
    setError(null);
    setResult(null);

    if (!awb.trim()) {
      setError("कृपया AWB नंबर डालें।");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${SERVER_URL}/${awb.trim()}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Tracking API Error");
      }

      if (data.success && data.data) {
        setResult(data.data);
      } else {
        setError(data.message || "कोई tracking data नहीं मिला।");
      }
    } catch (err) {
      console.error("❌ Frontend Fetch Error:", err);
      setError(err.message || "कुछ गलत हुआ।");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card shadow-sm border-0 rounded-3">
            <div className="card-body">
              <h3 className="card-title mb-4 text-center">
                📦 NimbusPost Tracking
              </h3>

              {/* Input Form */}
              <form onSubmit={handleTrack} className="mb-4">
                <div className="input-group input-group-lg">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="AWB / Tracking number (उदा. NP123456789)"
                    value={awb}
                    onChange={(e) => setAwb(e.target.value)}
                  />
                  <button
                    className="btn btn-primary"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        ट्रैक कर रहे हैं...
                      </>
                    ) : (
                      "Track"
                    )}
                  </button>
                </div>
              </form>

              {/* Error Message */}
              {error && <div className="alert alert-danger">{error}</div>}

              {/* Result Section */}
              {result && (
                <div>
                  <h5 className="mb-3">Tracking Result</h5>

                  {/* Shipment & Customer Info */}
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p>
                        <b>Status:</b> {result.status || "—"}
                      </p>
                      <p>
                        <b>Courier:</b> {result.courier || "—"}
                      </p>
                      <p>
                        <b>AWB:</b> {result.awb_number || "—"}
                      </p>
                      <p>
                        <b>Order ID:</b> {result.order_id || "—"}
                      </p>
                    </div>
                    <div className="col-md-6">
                      <p>
                        <b>Customer:</b> {result.customer_name || "—"}
                      </p>
                      <p>
                        <b>Address:</b> {result.customer_address || "—"}
                      </p>
                      <p>
                        <b>Product:</b> {result.product_name || "—"}
                      </p>
                    </div>
                  </div>

                  {/* Product Details */}
                  {Array.isArray(result.product_details) &&
                    result.product_details.length > 0 && (
                      <div className="mb-3">
                        <h6>🛒 Product Details</h6>
                        <ul className="list-group">
                          {result.product_details.map((p, idx) => (
                            <li key={idx} className="list-group-item">
                              {typeof p === "string"
                                ? p
                                : JSON.stringify(p, null, 2)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                  {/* Tracking History */}
                  {Array.isArray(result.history) && result.history.length > 0 ? (
                    <div className="mb-3">
                      <h6>📍 Tracking History</h6>
                      <ul className="list-group">
                        {result.history.map((h, idx) => {
                          const date =
                            h.timestamp ||
                            h.date ||
                            h.scan_date ||
                            h.event_date ||
                            "—";

                          const status =
                            h.status ||
                            h.description ||
                            h.scan_status ||
                            h.remarks ||
                            "—";

                          return (
                            <li key={idx} className="list-group-item">
                              <div>
                                <small className="text-muted">{date}</small>
                              </div>
                              <div>
                                {h.location ? `${h.location} — ` : ""}
                                {status}
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ) : (
                    <div className="text-muted">
                      🚫 कोई tracking history उपलब्ध नहीं है।
                    </div>
                  )}

                  {/* Raw API Response */}
                  <details className="mt-3">
                    <summary>🔍 Raw API Response</summary>
                    <pre style={{ whiteSpace: "pre-wrap" }}>
                      {JSON.stringify(result, null, 2)}
                    </pre>
                  </details>
                </div>
              )}

              <div className="mt-4 small text-muted text-center">
                ⚠️ Note: Backend ही NimbusPost authentication संभालता है।  
                Frontend केवल backend से सुरक्षित data fetch करता है।
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
