import axios from "axios";

const API_ORIGIN = import.meta.env.VITE_API_URL || "https://bookloop-qna6.onrender.com";

const api = axios.create({
  baseURL: API_ORIGIN,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("bookloop_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function assetUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_ORIGIN}${path}`;
}

export function getError(error, fallback = "Something went wrong") {
  return error?.response?.data?.message || fallback;
}

export default api;
