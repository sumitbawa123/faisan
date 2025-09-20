// src/components/MainCarousel.js
import React, { useEffect } from "react";
import "./MainCarousel.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function MainCarousel() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Custom image list
  const slides = [
    {
      id: 1,
      img: "https://static.vecteezy.com/system/resources/thumbnails/020/735/775/small_2x/white-t-shirt-realistic-mockup-front-view-template-design-eps10-illustration-vector.jpg",
      title: "Trendy Fashion",
      price: "999",
    },
    {
      id: 2,
      img: "https://i.pinimg.com/564x/76/73/42/767342e3c72ba8a8d09591a9ebdde13c.jpg",
      title: "Stylish Shoes",
      price: "1999",
    },
    {
      id: 3,
      img: "https://kalki.gumlet.io/cdn/shop/files/03-jodhpuris-580x280-23-10-24.jpg?w=709&",
      title: "Designer Dresses",
      price: "2999",
    },
  ];

  return (
    <div
      id="mainCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="4000" /* auto slide 4s */
    >
      <div className="carousel-inner">
        {slides.map((s, idx) => (
          <div
            key={s.id}
            className={`carousel-item ${idx === 0 ? "active" : ""}`}
          >
            <img
              src={s.img}
              className="d-block w-100 carousel-img zoom-effect"
              alt={s.title}
              data-aos="zoom-in"
            />
            <div
              className="carousel-caption d-none d-md-block"
              data-aos="fade-up"
            >
              <h5>{s.title}</h5>
              <p>Starting at ₹{s.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#mainCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#mainCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}
