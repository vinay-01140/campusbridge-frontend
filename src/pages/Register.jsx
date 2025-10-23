// frontend/src/pages/Register.jsx
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles.css";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [err,setErr]=useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await register(name,email,password);
      navigate("/student");
    } catch (error) {
      setErr(error.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create account</h2>
        <p className="muted">Join CampusBridge to improve your campus</p>

        <form onSubmit={submit} className="auth-form">
          {err && <div className="alert error">{err}</div>}
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" required />
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required />
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required />
          <button className="btn btn-primary" type="submit">Create account</button>

          <div className="auth-foot">
            <span>Already have an account?</span>
            <Link to="/" className="link">Sign in</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
