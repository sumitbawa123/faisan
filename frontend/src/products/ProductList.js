import React, { useState } from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";

// ✅ Bootstrap icon (hamburger menu)
import { FaFilter } from "react-icons/fa";

export default function ProductList() {
  const [sortOption, setSortOption] = useState("price-asc");
  const [category, setCategory] = useState("all");
  const [showSidebar, setShowSidebar] = useState(false);

  // ✅ Step 1: Filter products by category
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((p) =>
        p.title.toLowerCase().includes(category.toLowerCase())
      );

  // ✅ Step 2: Sort filtered products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortOption) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "name-asc":
        return a.title.localeCompare(b.title);
      case "name-desc":
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });

  return (
    <div className="container my-4">
      {/* Toggle Button with Icon */}
      <div className="mb-3">
        <button
          className="btn"
          style={{
            border: "2px solid #ff1493", // dark pink border
            color: "#ff1493", // dark pink icon
            background: "transparent", // transparent background
            borderRadius: "6px",
            padding: "8px 16px", // ✅ width aur height badhane ke liye
            minWidth: "50px",   // ✅ ensure width thoda zyada ho
          }}
          onClick={() => setShowSidebar(!showSidebar)}
        >Shop Filter
          <FaFilter size={20} />
        </button>

      </div>

      <div className="row">
        {/* ✅ Sidebar (toggle hoga) */}
        {showSidebar && (
          <div className="col-md-3 mb-3">
            <div
              className="p-3"
              style={{
                background: "transparent", // transparent background
                border: "2px solid #ff1493", // dark pink border
                borderRadius: "8px",
              }}
            >
              <h5 className="mb-3 text-dark">Filters</h5>

              {/* Category Filter */}
              <div className="mb-3">
                <label className="form-label fw-bold">Category</label>
                <select
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ border: "1px solid #ff1493" }}
                >
                  <option value="all">All Products</option>
                  <option value="t-shirt">T-Shirts</option>
                  <option value="jeans">Jeans</option>
                </select>
              </div>

              {/* Sorting Options */}
              <div>
                <label className="form-label fw-bold">Sort By</label>
                <select
                  className="form-select"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  style={{ border: "1px solid #ff1493" }}
                >
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="name-asc">Name: A → Z</option>
                  <option value="name-desc">Name: Z → A</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* ✅ Products Grid */}
        <div className={showSidebar ? "col-md-9" : "col-md-12"}>
          <div className="row">
            {sortedProducts.length > 0 ? (
              sortedProducts.map((p) => (
                <div key={p.id} className="col-md-4 mb-3">
                  <ProductCard product={p} />
                </div>
              ))
            ) : (
              <p className="text-center">No products found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
