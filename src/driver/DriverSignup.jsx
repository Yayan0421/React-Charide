
import React, { useState } from "react";
import "./driver-signup.css";

const DriverSignup = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to backend/signup API
    alert("Sign up successful! (Demo)");
  };

  return (
    <div className="driver-signup-bg">
      <form className="driver-signup-card" onSubmit={handleSubmit}>
        {/* <img src={logo} alt="Driver Logo" className="driver-signup-logo" /> */}
        <div className="driver-signup-logo" style={{background:'#a8e063',width:90,height:90,display:'flex',alignItems:'center',justifyContent:'center',marginBottom:12}}>
          <span style={{fontSize:48,color:'#fff'}}>🚗</span>
        </div>
        <div className="driver-signup-title">Driver Sign Up</div>
        <div className="driver-signup-sub">Join ChaRide as a professional driver</div>
        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
        />
        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />
        <label htmlFor="phone">Phone Number</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter your phone number"
          required
        />
        <label htmlFor="password">Password</label>
        <div className="driver-signup-password">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Create a password"
            required
          />
          <span
            className="driver-signup-eye"
            onClick={() => setShowPassword((v) => !v)}
            title={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type={showPassword ? "text" : "password"}
          id="confirmPassword"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter your password"
          required
        />
        <button className="driver-signup-btn" type="submit">
          Sign Up
        </button>
        <div className="driver-signup-footer">
          Already have an account? <a href="/driver/login">Log in</a>
        </div>
      </form>
    </div>
  );
};

export default DriverSignup;
