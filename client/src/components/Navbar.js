import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

import { FaTasks, FaSignInAlt, FaUserPlus } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left Side: Logo */}
      <div className="logo">
        <FaTasks /> {/* The Icon */}
        <span>TaskFlow</span>
      </div>
      {/* Right Side : Links */}
      <div className="nav-links">
        {/* Notice we use Link, not A */}
        <Link to="/" className="nav-link">
          Dashboard
        </Link>

        <Link to="/login" className="nav-link">
          <FaSignInAlt /> Login
        </Link>

        <Link to="/register" className="nav-link">
          <FaUserPlus /> Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
