// frontend/src/pages/Landing.jsx
import React from "react";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Landing(){
  return (
    <div className="landing-root">
      <div className="landing-hero" role="main" aria-label="CampusBridge hero">
        <div className="hero-left">
          <div className="brand-large">
            <div className="logo-hero">CB</div>
            <div className="brand-title">
              <h1>CampusBridge</h1>
              <div className="lead">Make campus life better — report issues, suggest improvements, and stay informed with fast updates.</div>
            </div>
          </div>

          <div className="hero-ctas">
            <Link to="/login" className="btn btn-primary large">Get Started</Link>
            <Link to="/register" className="btn btn-primary large">Create Account</Link>
          </div>

          <div className="hero-features" aria-hidden>
            <div className="feat"><strong>Quick Suggestions</strong><div className="muted">Report maintenance, academics or canteen issues in seconds.</div></div>
            <div className="feat"><strong>Admin Tools</strong><div className="muted">Review & update suggestion statuses and post announcements.</div></div>
            <div className="feat"><strong>Announcements</strong><div className="muted">Students get timely campus updates and notices.</div></div>
          </div>
        </div>

        <div className="hero-right" aria-hidden>
          <div className="mock-card">
            <div className="chip">Announcement</div>
            <h4>Washroom Maintenance</h4>
            <div className="muted small">Work scheduled tomorrow 10AM–2PM</div>
          </div>

          <div className="mock-card">
            <div className="chip">Suggestion</div>
            <h4>Canteen Options</h4>
            <div className="muted small">Students requested healthier & veg options</div>
          </div>
        </div>
      </div>

      <footer className="landing-foot">© {new Date().getFullYear()} CampusBridge — Built for students</footer>
    </div>
  );
}
