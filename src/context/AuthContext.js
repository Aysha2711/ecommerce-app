import React, { createContext, useState, useContext, useEffect } from "react";
import { loginUser } from "../services/services";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load token & user info from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      setUser({ ...storedUser, token: storedToken });
    }
  }, []);

  const login = async (email, password) => {
    const { ok, data } = await loginUser({ email, password });

    if (ok && data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user || { email }));
      setUser({ ...data.user, token: data.token });

      return { ok: true, data }; // return data for frontend to access token if needed
    }

    return { ok: false, message: data.message || "Login failed" };
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
