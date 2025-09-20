// src/products/ProductDetail.js
import React, { useContext, useState, useEffect } from "react";
import { useParams, useHistory } from "react-router-dom";
import products from "../data/products";
import { CartContext } from "../store/cart-context";

import "./ProductDetail.css"; // ✅ separate CSS

export default function ProductDetail() {
  const { id } = useParams();
  const history = useHistory();
  const { addToCart } = useContext(CartContext);

  const product = Array.isArray(products)
    ? products.find((p) => String(p.id) === String(id))
    : null;

  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [displayImages, setDisplayImages] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (product) {
      const firstColor = product.colors ? product.colors[0] : null;
      setSelectedColor(firstColor);
      setDisplayImages(
        firstColor?.images?.length ? firstColor.images : product.images || []
      );
      setActiveIndex(0);
    }
  }, [product]);

  useEffect(() => {
    if (selectedColor?.images?.length) {
      setDisplayImages(selectedColor.images);
      setActiveIndex(0);
    } else if (product) {
      setDisplayImages(product.images || []);
      setActiveIndex(0);
    }
  }, [selectedColor, product]);

  useEffect(() => {
    if (displayImages.length > 1) {
      const interval = setInterval(() => {
        setActiveIndex((prev) =>
          prev === displayImages.length - 1 ? 0 : prev + 1
        );
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [displayImages]);

  if (!product) {
    return <h4 className="text-center mt-5">❌ Product not found</h4>;
  }

  function handleAddToCart() {
    addToCart(product, selectedSize, selectedColor);
  }

  return (
    <div className="product-detail container py-5">
      <div className="row g-5">
        {/* Left: Slider */}
        <div className="col-md-6">
          <div className="image-viewer shadow-sm rounded">
            <img
              src={displayImages[activeIndex]}
              alt={product.title}
              className="main-img"
            />
            {displayImages.length > 1 && (
              <>
                <button
                  className="nav-btn left"
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === 0
                        ? displayImages.length - 1
                        : activeIndex - 1
                    )
                  }
                >
                  ‹
                </button>
                <button
                  className="nav-btn right"
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === displayImages.length - 1
                        ? 0
                        : activeIndex + 1
                    )
                  }
                >
                  ›
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          <div className="thumbs mt-3">
            {displayImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`thumb-${i}`}
                className={`thumb ${activeIndex === i ? "active" : ""}`}
                onClick={() => setActiveIndex(i)}
              />
            ))}
          </div>

          {/* Colors */}
          {product.colors && (
            <div className="colors mt-3">
              {product.colors.map((color, i) => (
                <div
                  key={i}
                  title={color.name}
                  className={`color-circle ${
                    selectedColor?.name === color.name ? "selected" : ""
                  }`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => setSelectedColor(color)}
                ></div>
              ))}
              <span className="ms-2">
                Selected: <b>{selectedColor?.name || "Default"}</b>
              </span>
            </div>
          )}
        </div>

        {/* Right: Info */}
        <div className="col-md-6">
          <h2 className="title">{product.title}</h2>
          <h4 className="price">₹{product.price}</h4>
          <p className="desc">{product.description}</p>
          <p className="delivery">{product.delivery}</p>

          {/* Sizes */}
          {product.sizes && (
            <div className="mb-3">
              <h6>Select Size:</h6>
              <div className="sizes">
                {product.sizes.map((size, i) => (
                  <button
                    key={i}
                    className={`size-btn ${
                      selectedSize === size ? "active" : ""
                    }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="action-buttons mt-4">
            <button
              className="btn btn-cart"
              onClick={() => {
                handleAddToCart();
                history.push("/cart");
              }}
            >
              Add to Cart
            </button>
            <button
              className="btn btn-buy"
              onClick={() => {
                handleAddToCart();
                history.push("/checkout");
              }}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5">
        <ul className="nav nav-tabs" role="tablist">
          <li className="nav-item">
            <button
              className="nav-link active"
              data-bs-toggle="tab"
              data-bs-target="#desc"
              type="button"
            >
              Description
            </button>
          </li>
          <li className="nav-item">
            <button
              className="nav-link"
              data-bs-toggle="tab"
              data-bs-target="#specs"
              type="button"
            >
              Specifications
            </button>
          </li>
          <li className="nav-item">
            <button
              className="nav-link"
              data-bs-toggle="tab"
              data-bs-target="#reviews"
              type="button"
            >
              Reviews ({product.reviews.length})
            </button>
          </li>
        </ul>

        <div className="tab-content p-3 border border-top-0 bg-light rounded-bottom">
          <div className="tab-pane fade show active" id="desc">
            <p>{product.description}</p>
          </div>
          <div className="tab-pane fade" id="specs">
            {product.specifications?.length ? (
              <ul>
                {product.specifications.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">No specifications available.</p>
            )}
          </div>
          <div className="tab-pane fade" id="reviews">
            {product.reviews?.length ? (
              product.reviews.map((rev, i) => (
                <div key={i} className="review-card shadow-sm">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <strong>{rev.user}</strong>
                    <span className="stars">
                      {"⭐".repeat(rev.rating)}
                      {"☆".repeat(5 - rev.rating)}
                    </span>
                  </div>
                  <p>{rev.text}</p>
                  <small className="text-muted">{rev.date}</small>
                </div>
              ))
            ) : (
              <p className="text-muted">No reviews yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
