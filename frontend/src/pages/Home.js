import React, { useEffect } from "react";
import ProductList from "../products/ProductList";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Home.css";
import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <>
      {/* ✅ Full Width Slider Section */}
      <section className="slider-section">
        <div
          id="fullWidthCarousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">

            {/* Slide 1 */}
            <div className="carousel-item active">
              <img
                src="https://www.wings2fashion.com/pageimage/banner-custom-jeans-6102ee16db2c3.jpg"
                className="d-block slider-img"
                alt="Slide 1"
                data-aos="zoom-in"
              />
              <div className="carousel-caption left-caption" data-aos="fade-up">
                <h1>Welcome</h1>
                <p>This is the first full width slide</p>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/020/735/775/small_2x/white-t-shirt-realistic-mockup-front-view-template-design-eps10-illustration-vector.jpg"
                className="d-block slider-img"
                alt="Slide 2"
                data-aos="zoom-in"
              />
              <div className="carousel-caption left-caption" data-aos="fade-up">
                <h1>Explore</h1>
                <p>This is the second full width slide</p>
              </div>
            </div>

            {/* Slide 3 */}
            <div className="carousel-item">
              <img
                src="https://www.tistabene.com/cdn/shop/articles/WhatsApp_Image_2023-04-13_at_5.36.43_PM.jpg?v=1694073904"
                className="d-block slider-img"
                alt="Slide 3"
                data-aos="zoom-in"
              />
              <div className="carousel-caption left-caption" data-aos="fade-up">
                <h1>Enjoy</h1>
                <p>This is the third full width slide</p>
              </div>
            </div>
          </div>

          {/* Prev Button */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#fullWidthCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
            <span className="visually-hidden">Previous</span>
          </button>

          {/* Next Button */}
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#fullWidthCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* ✅ Products Section */}
      <section className="container mt-4">
        <h1 style={{ fontWeight: "bold", color: "#333" }}>
          <Typewriter
            words={["New Arrivals"]}
            loop={0} // infinite
            cursor
            cursorStyle="|"
            typeSpeed={50}   // typing speed (ms per char)
            deleteSpeed={90} // deleting speed
            delaySpeed={1000} // delay before deleting
          />
        </h1>

        {/* 👉 Paragraph below heading */}
        <p className=" custom-paragraph col-6" style={{ color: "#555", fontSize: "16px", marginTop: "8px" }}>
          Discover our latest collection of stylish and premium products, crafted to
          give you the best experience. Shop now and enjoy exclusive offers!
        </p>

        <ProductList />
      </section>

      <section className="discount-row">
        <div className="discount-content">
          <h1> Get 30% OFF </h1>
          <a href="/shop" className="discount-btn">Shop Now</a>
        </div>
      </section>


    </>
  );
}
