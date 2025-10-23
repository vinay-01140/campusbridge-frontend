// frontend/src/pages/AdminSuggestions.jsx
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import api from "../utils/api";
import "../styles.css";

export default function AdminSuggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const fetchAll = async () => {
    setLoading(true);
    try {
      const res = await api.get("/suggestions");
      setSuggestions(res.data || []);
    } catch (err) {
      console.error(err);
      setMsg("Failed to load suggestions");
    } finally {
      setLoading(false);
      setTimeout(()=>setMsg(""), 3000);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/suggestions/${id}/status`, { status });
      setSuggestions(prev => prev.map(s => s._id === id ? { ...s, status } : s));
      setMsg("Status updated");
      setTimeout(()=>setMsg(""),2000);
    } catch (err) {
      console.error(err);
      setMsg("Update failed");
    }
  };

  // Optional delete - backend may not have DELETE. handle errors gracefully.
  const remove = async (id) => {
    if (!window.confirm("Delete this suggestion?")) return;
    try {
      const res = await api.delete(`/suggestions/${id}`);
      // if backend doesn't support delete, this may 404 — handle gracefully
      setSuggestions(prev => prev.filter(s => s._id !== id));
      setMsg(res.data?.message || "Deleted");
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.message || "Delete failed (check backend)");
    } finally {
      setTimeout(()=>setMsg(""), 2500);
    }
  };

  const filtered = suggestions.filter(s => filter === "all" ? true : s.status === filter);

  return (
    <>
      <Header />
      <div className="admin-dashboard-gradient" style={{paddingTop:28, paddingBottom:40}}>
        <div className="admin-dashboard-content container">
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
            <div>
              <h1 style={{margin:0}}>All Suggestions</h1>
              <div className="muted" style={{marginTop:6}}>Review student submissions and manage statuses.</div>
            </div>

            <div style={{display:"flex", gap:10, alignItems:"center"}}>
              <select value={filter} onChange={e=>setFilter(e.target.value)} style={{padding:8, borderRadius:8, border:"1px solid rgba(7,17,42,0.06)"}}>
                <option value="all">All</option>
                <option value="pending">Pending</option>
                <option value="reviewed">Reviewed</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
              <button className="btn btn-primary" onClick={fetchAll}>{loading ? "Refreshing..." : "Refresh"}</button>
            </div>
          </div>

          {msg && <div style={{marginTop:12}} className={`alert ${msg.startsWith("Status")||msg.startsWith("Deleted") ? "success" : "error"}`}>{msg}</div>}

          <div style={{marginTop:18}} className="cards">
            {filtered.length === 0 && <div className="muted">No suggestions found.</div>}
            {filtered.map(s => (
              <div className="card" key={s._id}>
                <div style={{display:"flex", justifyContent:"space-between", gap:12}}>
                  <div style={{flex:1}}>
                    <h4>{s.title || "(no title)"}</h4>
                    <p style={{marginTop:6}}>{s.description}</p>

                    <div className="card-meta" style={{marginTop:10}}>
                      <div>Category: <strong>{s.category}</strong></div>
                      <div>By: <strong>{s.user?.name || s.user?.email || "Unknown"}</strong></div>
                      <div>Submitted: <span className="small muted">{new Date(s.createdAt).toLocaleString()}</span></div>
                    </div>
                  </div>

                  <div style={{minWidth:220, display:"flex", flexDirection:"column", alignItems:"flex-end", gap:10}}>
                    <select value={s.status} onChange={e=>updateStatus(s._id, e.target.value)} className="filter-select">
                      <option value="pending">pending</option>
                      <option value="reviewed">reviewed</option>
                      <option value="in_progress">in_progress</option>
                      <option value="resolved">resolved</option>
                    </select>

                    <div className="controls">
                      <button className="btn btn-ghost" onClick={()=>updateStatus(s._id,"in_progress")}>Mark In Progress</button>
                      <button className="btn btn-primary" onClick={()=>updateStatus(s._id,"resolved")}>Mark Resolved</button>
                      <button className="btn btn-outline" onClick={()=>remove(s._id)}>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
