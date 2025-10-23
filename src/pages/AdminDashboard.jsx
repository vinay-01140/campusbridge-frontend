// frontend/src/pages/AdminDashboard.jsx
import React from "react";
import Header from "../components/Header";
import "../styles.css";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <>
      <Header />
      <div className="admin-dashboard-gradient">
        <div className="admin-dashboard-content">
          <h1 className="admin-dashboard-title">Admin Dashboard</h1>
          <p className="admin-dashboard-subtitle">
            Manage campus updates, monitor student suggestions, and keep communication flowing.
          </p>

          <div className="admin-cards-grid">
            <Link to="/admin/suggestions" className="admin-card-link">
              <div className="admin-card glass-card purple">
                <h2>View Suggestions</h2>
                <p>Check all student feedback and update their statuses.</p>
              </div>
            </Link>

            <Link to="/admin/announcements" className="admin-card-link">
              <div className="admin-card glass-card teal">
                <h2>Announcements</h2>
                <p>Post important campus updates and alerts instantly.</p>
              </div>
            </Link>

            <Link to="/admin/resolved" className="admin-card-link">
              <div className="admin-card glass-card pink">
                <h2>Resolved Suggestions</h2>
                <p>View completed issues and remove old entries when needed.</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
