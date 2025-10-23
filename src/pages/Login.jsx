// frontend/src/pages/Login.jsx
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles.css";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const handle = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await login(email, password);
      if (res.user.role === "admin") navigate("/admin");
      else navigate("/student");
    } catch (error) {
      setErr(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p className="muted">Sign in to access CampusBridge</p>

        <form onSubmit={handle} className="auth-form">
          {err && <div className="alert error">{err}</div>}
          <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />

          <button className="btn btn-primary" type="submit">Sign in</button>

          <div className="auth-foot">
            <span>Don't have an account?</span>
            <Link to="/register" className="link">Create one</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
