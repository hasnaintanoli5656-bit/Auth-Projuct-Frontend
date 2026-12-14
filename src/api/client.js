import { API_URL } from "../config";

const TOKEN_KEY = "stockroom_token";
export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

/** Backend format: { status: "True" | "False", message, data, token } */
export async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = tokenStore.get();
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Could not reach the server. Check your internet connection.", 0);
  }

  let json = null;
  try { json = await res.json(); } catch { /* non-JSON response */ }

  if (!res.ok || json?.status === "False") {
    const message = typeof json?.message === "string" ? json.message : "Something went wrong. Please try again.";
    // backend sends token problems as plain 500s, so we match on the message
    if (auth && /jwt|token/i.test(message)) window.dispatchEvent(new Event("auth:expired"));
    throw new ApiError(message, res.status);
  }
  return json;
}
