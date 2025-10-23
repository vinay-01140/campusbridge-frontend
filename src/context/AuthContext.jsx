import React, { createContext, useState, useEffect } from "react";
import api, { setAuthToken } from "../utils/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cb_user")) || null; } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem("cb_token") || null);

  useEffect(() => {
    setAuthToken(token);
    if (token) {
      localStorage.setItem("cb_token", token);
      localStorage.setItem("cb_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("cb_token");
      localStorage.removeItem("cb_user");
    }
  }, [token, user]);

  const login = async (email, password) => {
    const res = await api.post("/users/login", { email, password });
    setToken(res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const register = async (name, email, password) => {
    const res = await api.post("/users/register", { name, email, password });
    setToken(res.data.token);
    setUser(res.data.user);
    return res.data;
  };

  const logout = async () => {
    try {
      // attempt to invalidate token on server; ignore any failure and still clear local state
      await api.post("/users/logout");
    } catch (err) {
      // ignore
    } finally {
      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
