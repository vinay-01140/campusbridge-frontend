import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminSuggestions from "./pages/AdminSuggestions";
import AdminAnnouncements from "./pages/AdminAnnouncements";
import AdminResolved from "./pages/AdminResolved";
import RequireAuth from "./components/RequireAuth";
import "./styles.css";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student" element={<RequireAuth role="student"><StudentDashboard/></RequireAuth>} />
        <Route path="/admin" element={<RequireAuth role="admin"><AdminDashboard/></RequireAuth>} />
        <Route path="/admin/suggestions" element={<RequireAuth role="admin"><AdminSuggestions/></RequireAuth>} />
        <Route path="/admin/announcements" element={<RequireAuth role="admin"><AdminAnnouncements/></RequireAuth>} />
        <Route path="/admin/resolved" element={<RequireAuth role="admin"><AdminResolved/></RequireAuth>} />
      </Routes>
    </Router>
  );
}
