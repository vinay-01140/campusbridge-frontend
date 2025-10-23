import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import api from "../utils/api";
import "../styles.css";

export default function AdminAnnouncements(){
  const [ann, setAnn] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const fetch = async ()=> {
    try {
      const res = await api.get("/announcements");
      setAnn(res.data || []);
    } catch (err) {
      console.error(err); setMsg("Failed to load announcements");
      setTimeout(()=>setMsg(""),2000);
    }
  };

  useEffect(()=>{ fetch(); }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.post("/announcements", { title, description, date: new Date() });
      setAnn(prev => [res.data, ...prev]);
      setTitle(""); setDescription("");
      setMsg("Announcement posted");
      setTimeout(()=>setMsg(""),2000);
    } catch (err) {
      console.error(err); setMsg("Post failed");
    } finally { setLoading(false); }
  };

  const remove = async (id) => {
    if(!window.confirm("Delete this announcement?")) return;
    try {
      const res = await api.delete(`/announcements/${id}`);
      setAnn(prev => prev.filter(a => a._id !== id));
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
          <h1 style={{margin:0}}>Announcements</h1>
          <div className="muted" style={{marginTop:6}}>Create and manage campus-wide announcements.</div>

          <form onSubmit={create} style={{marginTop:18, display:"grid", gap:10}}>
            <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
            <textarea placeholder="Description" rows={4} value={description} onChange={e=>setDescription(e.target.value)} />
            <div style={{display:"flex", gap:10}}>
              <button className="btn btn-primary" disabled={loading}>{loading ? "Posting..." : "Post Announcement"}</button>
              <button type="button" className="btn btn-ghost" onClick={()=>{ setTitle(""); setDescription(""); }}>Reset</button>
            </div>
          </form>

          {msg && <div style={{marginTop:12}} className={`alert ${msg.includes("failed") ? "error" : "success"}`}>{msg}</div>}

          <div style={{marginTop:18, display:"grid", gap:12}}>
            {ann.length === 0 && <div className="muted">No announcements yet.</div>}
            {ann.map(a => (
              <div key={a._id} className="card" style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start"}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex", gap:10, alignItems:"center"}}>
                    <div style={{padding:"6px 10px", borderRadius:999, background:"#dcfce7", color:"#065f46", fontWeight:800}}>Notice</div>
                    <strong>{a.title}</strong>
                  </div>
                  <div className="small muted" style={{marginTop:8}}>{a.description}</div>
                  <div className="small muted" style={{marginTop:8}}>Posted: {new Date(a.date || a.createdAt).toLocaleString()}</div>
                </div>
                <div style={{display:"flex", flexDirection:"column", gap:8, marginLeft:12}}>
                  <button className="btn btn-outline" onClick={()=>remove(a._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
