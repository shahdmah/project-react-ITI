// src/pages/ServiceDetails.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import services from "../data/servicesData";
import { useBooking } from "../context/BookingContext";

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setSelectedService } = useBooking();

  const service = services.find(s => s.id === id);

  if (!service) return <h2 className="text-center my-5">Service Not Found</h2>;

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-primary" style={{ marginTop: "40px" }}>
        {service.name}
      </h2>
      <img
        src={service.img}
        alt={service.name}
        className="img-fluid mb-4 rounded shadow"
        style={{ maxWidth: "500px", display: "block", margin: "0 auto" }}
      />

      <p className="lead">{service.longDesc || service.desc}</p>
      <p className="fw-bold text-primary">
        ${service.price} • {service.duration}
      </p>

      <div className="d-flex gap-3">
        <button
          className="btn btn-success"
          onClick={() => {
            setSelectedService(service); // ✅ نخزن الخدمة
            navigate("/booking");
          }}
        >
          Go to Book
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/services")}
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
