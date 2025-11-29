import React, { useState } from "react";
import "./Auth.css";
import { Link } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // FIX 1: Changed '=' to '=>'
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // SUCCESS!
        console.log("LOGIN SUCCESS! Token:", data.token);

        // 1. Store the Badge in the Browser's Pocket (LocalStorage)
        localStorage.setItem("token", data.token);

        alert("Login Successful! Check Console for Token.");
        // Later we will redirect to Dashboard automatically
      } else {
        alert("Error: " + data.msg);
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Server connection failed");
    }
  };

  // FIX 2: The return statement is now INSIDE the component
  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2 className="auth-title">Welcome Back</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            className="auth-input"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="auth-input"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="auth-btn">
            Log In
          </button>
        </form>

        <p style={{ marginTop: "15px" }}>
          Don't have an Account?{" "}
          <Link to="/register" style={{ color: "#3498db" }}>
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}; // <--- The component closes here now

export default Login;
