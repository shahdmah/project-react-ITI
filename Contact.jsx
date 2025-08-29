// src/pages/Contact.jsx
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";

// ✅ Validation Schema
const schema = yup.object({
  name: yup.string().required("Name is required").min(3, "Min 3 characters"),
  email: yup.string().email("Invalid email").required("Email is required"),
  message: yup
    .string()
    .required("Message is required")
    .min(10, "At least 10 characters"),
});

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    console.log("Contact Data:", data);

    // ✅ محاكاة API call بانتظار ثانيتين
    await new Promise((resolve) => setTimeout(resolve, 2000));

    toast.success("Message sent! We'll get back to you soon.");
    reset();
  };

  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div className="text-center mb-4" style={{ marginTop: "60px" }}>
        <h2 className="fw-bold text-primary">Contact Us</h2>
      </div>

      <div className="card shadow p-4" style={{ maxWidth: "600px", width: "100%" }}>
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
            {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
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
            {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
          </div>

          {/* Message */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Message</label>
            <textarea
              rows={5}
              className={`form-control ${errors.message ? "is-invalid" : ""}`}
              placeholder="Write your message..."
              {...register("message")}
            />
            {errors.message && <div className="invalid-feedback">{errors.message.message}</div>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-success w-100 fw-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
