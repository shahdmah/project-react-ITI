import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import services from "../data/servicesData";

export default function Services() {
  useEffect(() => {
    const cards = document.querySelectorAll(".service-card");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("show"), index * 400);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    cards.forEach(card => observer.observe(card));
  }, []);

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-5" style={{ marginTop: "30px", color: "#007bff" }}>Our Services</h2>
        <div className="row g-4">
          {services.map(service => (
            <div className="col-md-6 col-lg-3" key={service.id}>
              <div className="card h-100 shadow service-card">
                <img src={service.img} alt={service.name} className="card-img-top" style={{height:"200px",objectFit:"cover"}} />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{service.name}</h5>
                  <p className="card-text">{service.desc}</p>
                  <p className="text-primary fw-bold">${service.price} • {service.duration}</p>
                  <Link to={`/services/${service.id}`} className="btn btn-outline-primary btn-sm">Learn More</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
