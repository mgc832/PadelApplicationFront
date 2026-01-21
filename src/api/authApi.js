import { apiFetch } from "./client.js";

export async function registerUsuario(data) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function login(data) {
  // Respuesta esperada del back:
  // { id, nombre, apellidos, email, tipoUsuario, token }
  const res = await apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify(data)
  });

  if (res?.token) {
    localStorage.setItem("jwtToken", res.token);
  } else {
    // Si no hay token, algo no va bien, tiramos el error
    throw new Error("Login correcto pero no se recibió token");
  }

  return res;
}

export function logout() {
  localStorage.removeItem("jwtToken");
}
