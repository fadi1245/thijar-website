import axios from "axios";
import { getCsrfToken } from "./csrf";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  if (!apiBaseUrl) {
    return Promise.reject(
      new Error(
        "Unable to connect to the server. Please check your connection.",
      ),
    );
  }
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