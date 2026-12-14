import { request } from "./client";

export const authApi = {
  signup: (b) => request("/api/user/signup", { method: "POST", body: b, auth: false }),
  login: (b) => request("/api/user/login", { method: "POST", body: b, auth: false }),
  me: () => request("/api/user/read"),
  updateMe: (b) => request("/api/user/update", { method: "PUT", body: b }),
  deleteMe: () => request("/api/user/delete", { method: "DELETE" }),
  verifyOtp: (b) => request("/api/auth/verify-otp", { method: "POST", body: b, auth: false }),
  resendOtp: (b) => request("/api/auth/resend-otp", { method: "POST", body: b, auth: false }),
  forgotPassword: (b) => request("/api/auth/forget-password", { method: "POST", body: b, auth: false }),
  resetPassword: (b) => request("/api/auth/update-password", { method: "POST", body: b, auth: false }),
};

export const productApi = {
  list: () => request("/api/product/"),
  get: (id) => request(`/api/product/get/${id}`),
  create: (b) => request("/api/product/create", { method: "POST", body: b }),
  update: (id, b) => request(`/api/product/update/${id}`, { method: "PUT", body: b }),
  remove: (id) => request(`/api/product/delete/${id}`, { method: "DELETE" }),
};

export const aiApi = {
  generateText: (b) => request("/api/ai/product-description", { method: "POST", body: b }),
};
