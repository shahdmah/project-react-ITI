// src/components/Navbar.jsx
import React from "react";
import { NavLink, Link } from "react-router-dom";
import "../assets/styles/Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark app-navbar fixed-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">MentorHub</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="navMain" className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink end to="/" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/services" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Our Services</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/booking" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Book a Session</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className={({isActive}) => "nav-link" + (isActive ? " active" : "")}>Contact Us</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
