// frontend/src/pages/StudentDashboard.jsx
import React, { useContext, useState, useEffect } from "react";
import Header from "../components/Header";
import { AuthContext } from "../context/AuthContext";
import api from "../utils/api";
import "../styles.css";

export default function StudentDashboard() {
  const { user, logout } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("infrastructure");
  const [message, setMessage] = useState("");
  const [announcements, setAnnouncements] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAnnouncements();
    // eslint-disable-next-line
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const res = await api.get("/announcements");
      setAnnouncements(res.data || []);
    } catch (err) {
      console.error("fetch announcements error", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!description || description.trim().length < 5) {
      setMessage("❗ Please enter a meaningful description (5+ characters).");
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post("/suggestions", { title, description, category });
      setMessage("✅ Suggestion submitted!");
      setTitle("");
      setDescription("");
      setCategory("infrastructure");
      // optionally refresh suggestions or notify
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to submit suggestion");
    } finally {
      setSubmitting(false);
      setTimeout(()=>setMessage(""), 3500);
    }
  };

  return (
    <>
      <Header />

      <div className="container" style={{ paddingTop: 28 }}>
        <h2 style={{ margin: 0 }}>Welcome, {user?.name || "student"}</h2>
        <p className="muted" style={{ marginTop: 8 }}>
          Submit a suggestion — quick and simple
        </p>

        <div className="panel" style={{ marginTop: 18 }}>
          <form className="suggestion-form" onSubmit={handleSubmit}>
            <label className="field-label">Describe the issue</label>
            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail..."
              required
            />

            <label className="field-label">Short title (optional)</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Broken washroom faucet"
            />

            <label className="field-label">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="infrastructure">Infrastructure</option>
              <option value="academics">Academics</option>
              <option value="canteen">Canteen</option>
              <option value="others">Others</option>
            </select>

            <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Suggestion"}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setTitle("");
                  setDescription("");
                  setCategory("infrastructure");
                }}
              >
                Reset
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  logout();
                }}
              >
                Logout
              </button>
            </div>

            {message && <div style={{ marginTop: 12 }} className={`alert ${message.startsWith("✅") ? "success" : "error"}`}>{message}</div>}
          </form>
        </div>

        <h3 style={{ marginTop: 26 }}>Announcements</h3>

        <div style={{ marginTop: 12, display: "grid", gap: 12 }}>
          {announcements.length === 0 && <div className="muted">No announcements yet.</div>}
          {announcements.map((a) => (
            <div key={a._id} className="announce" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ padding: "6px 10px", borderRadius: 999, background: "#dcfce7", color: "#065f46", fontWeight: 800, fontSize: 13 }}>
                    Notice
                  </div>
                  <strong style={{ fontSize: 16 }}>{a.title}</strong>
                </div>
                <div className="small muted">{new Date(a.date || a.createdAt).toLocaleString()}</div>
              </div>
              <div style={{ color: "#334155" }}>{a.description}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
