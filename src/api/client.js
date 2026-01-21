const API_BASE = "/api";

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem("jwtToken");

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const text = await response.text();
    let message = text;
    try {
      const json = JSON.parse(text);
      message = json.message || JSON.stringify(json);
    } catch (_) {
     
    }
    throw new Error(message || `Error HTTP ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}
