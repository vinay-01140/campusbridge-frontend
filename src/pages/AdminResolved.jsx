// frontend/src/pages/AdminResolved.jsx
import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import api from "../utils/api";
import "../styles.css";

export default function AdminResolved(){
  const [resolved, setResolved] = useState([]);
  const [msg, setMsg] = useState("");

  const fetchResolved = async () => {
    try {
      const res = await api.get("/suggestions");
      // server returns all; filter resolved on client
      setResolved((res.data || []).filter(s => s.status === "resolved"));
    } catch (err) {
      console.error(err); setMsg("Failed to load resolved suggestions");
      setTimeout(()=>setMsg(""),2000);
    }
  };

  useEffect(()=>{ fetchResolved(); }, []);

  const remove = async (id) => {
    if(!window.confirm("Delete resolved suggestion?")) return;
    try {
      const res = await api.delete(`/suggestions/${id}`);
      setResolved(prev => prev.filter(x => x._id !== id));
      setMsg(res.data?.message || "Deleted");
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.message || "Delete failed (backend may not support delete)");
    } finally { setTimeout(()=>setMsg(""),2000); }
  };

  return (
    <>
      <Header />
      <div className="admin-dashboard-gradient" style={{paddingTop:28, paddingBottom:40}}>
        <div className="admin-dashboard-content container">
          <h1 style={{margin:0}}>Resolved Suggestions</h1>
          <div className="muted" style={{marginTop:6}}>These suggestions are marked resolved. You may delete old entries here.</div>

          {msg && <div style={{marginTop:12}} className={`alert ${msg.includes("failed") ? "error" : "success"}`}>{msg}</div>}

          <div style={{marginTop:18}} className="cards">
            {resolved.length === 0 && <div className="muted">No resolved suggestions.</div>}
            {resolved.map(r => (
              <div className="card" key={r._id} style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
                <div style={{flex:1}}>
                  <h4>{r.title || "(no title)"}</h4>
                  <p style={{marginTop:6}}>{r.description}</p>
                  <div className="card-meta" style={{marginTop:8}}>
                    <div>Category: <strong>{r.category}</strong></div>
                    <div>By: <strong>{r.user?.name || r.user?.email || "Unknown"}</strong></div>
                    <div className="small muted">Submitted: {new Date(r.createdAt).toLocaleString()}</div>
                  </div>
                </div>

                <div style={{display:"flex", flexDirection:"column", gap:8, marginLeft:12}}>
                  <button className="btn btn-outline" onClick={()=>remove(r._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
