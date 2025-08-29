// src/pages/Booking.jsx
import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import services from "../data/servicesData";
import { toast } from "react-toastify";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation Schema
const schema = yup.object({
  name: yup.string().required("Name is required").min(3, "Min 3 characters"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup
    .string()
    .nullable()
    .transform((v) => (v === "" ? null : v))
    .matches(/^\+?[0-9\s-]{7,}$/, "Phone looks invalid")
    .optional(),
  datetime: yup.string().required("Please pick date & time"),
  serviceId: yup.string().required("Please choose a service"),
  message: yup
    .string()
    .required("Message is required")
    .min(10, "At least 10 characters"),
});

export default function Booking() {
  const { id } = useParams();
  const preselectedService = useMemo(
    () => services.find((s) => s.id === id) || null,
    [id]
  );

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      datetime: "",
      serviceId: preselectedService ? preselectedService.id : "",
      message: "",
    },
  });

  const selectedId = watch("serviceId");
  const selectedService =
    services.find((s) => s.id === selectedId) || preselectedService;

  const onSubmit = async (data) => {
    setLoading(true);
    console.log("Booking Data:", data);

    // simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success(
      `Booking Confirmed! ${services.find((s) => s.id === data.serviceId)?.name}`
    );
    setLoading(false);
  };

  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div className="text-center mb-4" style={{ marginTop: "60px" }}>
        <h2 className="fw-bold text-primary">Book a Session</h2>
      </div>

      <div
        className="card shadow p-4"
        style={{ maxWidth: "700px", width: "100%" }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Name</label>
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              placeholder="Your name"
              {...register("name")}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name.message}</div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email.message}</div>
            )}
          </div>

          {/* Phone */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Phone (optional)</label>
            <input
              type="tel"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              placeholder="+20 1X XXX XXXX"
              {...register("phone")}
            />
            {errors.phone && (
              <div className="invalid-feedback">{errors.phone.message}</div>
            )}
          </div>

          {/* Date & Time */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Date & Time</label>
            <input
              type="datetime-local"
              className={`form-control ${errors.datetime ? "is-invalid" : ""}`}
              {...register("datetime")}
            />
            {errors.datetime && (
              <div className="invalid-feedback">{errors.datetime.message}</div>
            )}
          </div>

          {/* Service */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Service</label>
            <select
              className={`form-select ${errors.serviceId ? "is-invalid" : ""}`}
              {...register("serviceId")}
              onChange={(e) => setValue("serviceId", e.target.value)}
            >
              <option value="">Select...</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            {errors.serviceId && (
              <div className="invalid-feedback">{errors.serviceId.message}</div>
            )}

            {selectedService && (
              <div className="mt-3 p-3 rounded bg-light">
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={selectedService.img}
                    alt={selectedService.name}
                    style={{
                      width: 80,
                      height: 60,
                      objectFit: "cover",
                      borderRadius: 6,
                    }}
                  />
                  <div>
                    <strong>{selectedService.name}</strong>
                    <div className="text-muted" style={{ fontSize: 14 }}>
                      ${selectedService.price} • {selectedService.duration}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Message */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Message</label>
            <textarea
              rows={4}
              className={`form-control ${errors.message ? "is-invalid" : ""}`}
              placeholder="Tell us a bit about your goals..."
              {...register("message")}
            />
            {errors.message && (
              <div className="invalid-feedback">{errors.message.message}</div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary w-100 fw-semibold"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}
