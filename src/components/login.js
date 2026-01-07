import React, { useState } from "react";
import "./login.css";
import chronixLogo from './chronix final.png';
import api from "../api/axios";
import { useNavigate } from "react-router-dom";


const Login = ({ onSignupClick }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const token = response.data.token;

    localStorage.setItem("token", token);
    localStorage.setItem("isLoggedIn", "true");

    console.log("JWT:", token);
    navigate("/feed");

  } catch (error) {
    console.error("Login error:", error);

    if (error.response && error.response.data) {
      alert(error.response.data);
    } else {
      alert("Backend server is not reachable");
    }
  }
};

return (
    <div className="login-page">
      <div className="login-container">
        <div className="left-panel">
          <img src={chronixLogo} alt="chronIX Logo" className="logo" />
          <h1>Welcome to <span>chronIX</span></h1>
          <p className="welcome-text">
            Read what matters. Join the conversation<br></br>chronix brings stories and people together.
          </p>
        </div>

        <div className="right-panel">
          <form className="login-form" onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
           <div className="password-wrapper">
             <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
             />
           <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
          >
             <i className={showPassword ? "fa-regular fa-eye-slash" : "fa-regular fa-eye"}></i>
           </span>
          </div>


            <div className="login-options">
              <a href="#forgot" className="forgot-password">Forgot password?</a>
            </div>
            <button type="submit">Login</button>
            <button type="button" className="signup-button" onClick={onSignupClick}>
            Sign Up
            </button>          
            </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

