import React, { createContext, useContext, useMemo, useState } from "react";
import * as authApi from "../api/authApi.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("jwtToken"));
  const [usuario, setUsuario] = useState(null);

  const registerUsuario = async (data) => {
    return authApi.registerUsuario(data);
  };

  const login = async (credentials) => {
    const res = await authApi.login(credentials);

    setToken(res.token);
    setUsuario({
      id: res.id,
      nombre: res.nombre,
      apellidos: res.apellidos,
      email: res.email,
      tipoUsuario: res.tipoUsuario
    });

    return res;
  };

  const logout = () => {
    authApi.logout();
    setToken(null);
    setUsuario(null);
  };

  const value = useMemo(
    () => ({
      token,
      usuario,
      registerUsuario,
      login,
      logout,
      isAuthenticated: Boolean(token)
    }),
    [token, usuario]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
