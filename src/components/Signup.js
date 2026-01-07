import React, { useState } from "react";
import "./login.css";
import chronixLogo from "./chronix final.png";

const Signup = ({ onBackToLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert(`Welcome, ${name}! Your account has been created (frontend only for now).`);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="left-panel">
          <img src={chronixLogo} alt="chronIX Logo" className="logo" />
          <h1>Join chronIX</h1>
          <p className="welcome-text">
            Share your stories, connect with others — be part of the chronix community.
          </p>
        </div>

        <div className="right-panel">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Create Account</h2>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit">Sign Up</button>
            <button
                type="button"
                className="signup-button"
                onClick={onBackToLogin}>
                 Back to Login
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
