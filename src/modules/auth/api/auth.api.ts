import { apiClient } from "@/api/axios/api-client";
import { normalizeApiError } from "@/api/axios/api-error";
import {
  clearCsrfToken,
  setCsrfToken,
} from "@/api/axios/csrf";

import type {
  AdminSession,
  CsrfResponse,
  LoginCredentials,
  MeResponse,
} from "../types/auth.types";

// Prevent multiple simultaneous session restoration requests.
let currentAdminPromise: Promise<AdminSession | null> | null = null;

// Retrieve and store the CSRF token for the current admin session.
async function fetchCsrfToken(): Promise<void> {
  const response = await apiClient.get<CsrfResponse>(
    "/admin/auth/csrf",
  );

  setCsrfToken(response.data.csrfToken);
}

// Admin login.
export async function loginAdmin(
  credentials: LoginCredentials,
): Promise<AdminSession> {
  if (!credentials.email.trim() || !credentials.password) {
    throw new Error("Enter your email and password.");
  }

  clearCsrfToken();

  try {
    const response = await apiClient.post<AdminSession>(
      "/admin/auth/login",
      {
        email: credentials.email,
        password: credentials.password,
      },
    );

    // Retrieve the CSRF token after successful login.
    await fetchCsrfToken();

    return response.data;
  } catch (error) {
    clearCsrfToken();
    throw normalizeApiError(error);
  }
}

// Refresh the current admin session.
export async function refreshAdmin(): Promise<AdminSession> {
  try {
    const response = await apiClient.post<AdminSession>(
      "/admin/auth/refresh",
    );

    return response.data;
  } catch (error) {
    const apiError = normalizeApiError(error);

    if (apiError.statusCode === 401) {
      clearCsrfToken();
    }

    throw apiError;
  }
}

// Restore an existing admin session.
export function getCurrentAdmin(): Promise<AdminSession | null> {
  // Reuse an ongoing session-restoration request.
  if (currentAdminPromise) {
    return currentAdminPromise;
  }

  currentAdminPromise = (async () => {
    clearCsrfToken();

    try {
      // Verify that the existing session is valid.
      await apiClient.get<MeResponse>("/admin/auth/me");

      // Obtain the CSRF token for this session.
      await fetchCsrfToken();
      

      // Renew the access token.
      return await refreshAdmin();
      
    } catch (error) {
      clearCsrfToken();

      const apiError = normalizeApiError(error);

      // No valid admin session exists.
      if (apiError.statusCode === 401) {
        return null;
      }

      // Preserve network errors and unexpected backend errors.
      throw apiError;
    }
  })().finally(() => {
    currentAdminPromise = null;
  });

  return currentAdminPromise;
}

// Admin logout.
export async function logoutAdmin(): Promise<void> {
  try {
    await apiClient.post("/admin/auth/logout");
  } finally {
    clearCsrfToken();
  }
}