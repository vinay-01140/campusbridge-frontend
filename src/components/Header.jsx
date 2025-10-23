// frontend/src/components/Header.jsx
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles.css";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();
  const handleLogout = () => { logout(); nav("/"); };

  return (
    <header className="cb-header">
      <div className="cb-left" onClick={() => nav("/")}>
        <div className="cb-logo">CB</div>
        <div className="cb-brand-text">
          <div className="cb-name">CampusBridge</div>
          <div className="cb-tag">Connect • Report • Improve</div>
        </div>
      </div>

      <nav className="cb-right">
        {!user ? (
          <>
            <Link to="/login" className="cb-link">Login</Link>
            <Link to="/register" className="cb-btn cb-btn-outline">Register</Link>
          </>
        ) : (
          <>
            <div className="cb-user">
              <div className="cb-user-name">Hi, {user.name}</div>
              <div className="cb-user-role">{user.role}</div>
            </div>
            <button className="cb-btn cb-btn-ghost" onClick={handleLogout}>Logout</button>
          </>
        )}
      </nav>
    </header>
  );
}
