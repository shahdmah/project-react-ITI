// src/components/Hero.jsx
import React from "react";
import "../assets/styles/Hero.css";

const Hero = () => {
  return (
    <div
      id="home"
      className="hero-carousel carousel slide"
      data-bs-ride="carousel"
      data-bs-interval="900"
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=70"
            className="d-block w-100 hero-img"
            alt="Mentoring"
          />
          <div className="hero-overlay d-flex justify-content-center align-items-center">
            <div className="text-center text-white">
              <h1 data-aos="fade-up" className="hero-title">MentorHub</h1>
              <p data-aos="fade-up" data-aos-delay="200" className="hero-subtitle">
                Book your online mentoring & guidance session
              </p>
              <button data-aos="zoom-in" data-aos-delay="400" className="btn btn-primary mt-3">
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=70"
            className="d-block w-100 hero-img"
            alt="Teamwork"
          />
          <div className="hero-overlay d-flex justify-content-center align-items-center">
            <div className="text-center text-white">
              <h1 data-aos="fade-up" className="hero-title">Grow Together</h1>
              <p data-aos="fade-up" data-aos-delay="200" className="hero-subtitle">
                Learn, share, and succeed with experts
              </p>
              <button data-aos="zoom-in" data-aos-delay="400" className="btn btn-primary mt-3">
                Join Now
              </button>
            </div>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <img
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=70"
            className="d-block w-100 hero-img"
            alt="Learning"
          />
          <div className="hero-overlay d-flex justify-content-center align-items-center">
            <div className="text-center text-white">
              <h1 data-aos="fade-up" className="hero-title">Achieve More</h1>
              <p data-aos="fade-up" data-aos-delay="200" className="hero-subtitle">
                Personalized coaching for your career
              </p>
              <button data-aos="zoom-in" data-aos-delay="400" className="btn btn-primary mt-3">
                Start Today
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
