// src/products/ProductCard.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; 
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const [activeIndex, setActiveIndex] = useState(0);

  // ✅ Auto slide every 3s if multiple images
  useEffect(() => {
    if (product?.images?.length > 1) {
      const interval = setInterval(() => {
        setActiveIndex((prev) =>
          prev === product.images.length - 1 ? 0 : prev + 1
        );
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [product]);

  // ✅ Fallback image if no product image
  const mainImage =
    product?.images?.[activeIndex] ||
    "https://via.placeholder.com/400x400?text=No+Image";

  return (
    <div className="product-card card h-100 shadow-sm border-0">
      {/* 🔹 Product Image */}
      <div className="product-img-wrapper" onClick={() => window.scrollTo(0, 0)}>
        <img src={mainImage} alt={product?.title || "Product"} />
      </div>

      {/* 🔹 Thumbnails */}
      {product?.images?.length > 1 && (
        <div className="thumb-row">
          {product.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`thumb-${idx}`}
              className={`thumb ${activeIndex === idx ? "active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      )}

      {/* 🔹 Card Body */}
      <div className="card-body d-flex flex-column text-center">
        <h5 className="card-title">{product?.title || "Untitled Product"}</h5>
        <p className="price">₹{product?.price || "N/A"}</p>
        <p className="desc">
          {product?.description
            ? product.description.substring(0, 60) + "..."
            : "No description available"}
        </p>

        {/* 🔹 View Details Button */}
        <Link
          to={`/product/${product?.id}`}
          className="btn btn-buy w-100 mt-auto"
          onClick={() => window.scrollTo(0, 0)} // ✅ scroll top on navigation
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
