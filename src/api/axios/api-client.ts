import axios from "axios";
import { getCsrfToken } from "./csrf";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const method = config.method?.toUpperCase();

  const requiresCsrf = ["POST", "PUT", "PATCH", "DELETE"].includes(
    method ?? "",
  );

  if (requiresCsrf) {
    const csrfToken = getCsrfToken();

    if (csrfToken) {
      config.headers.set("X-CSRF-Token", csrfToken);
    }
  }

  return config;
});