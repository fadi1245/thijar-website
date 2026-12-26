
import axios from "axios";
import { api } from "@/lib/api/axios";
import {
  clearCsrfToken,
  setCsrfToken,
} from "@/lib/api/csrf";
import type { AdminProfile } from "@/types/admin";

export interface AdminSession {
  admin: AdminProfile;
  expiresAt: string;
}

interface AuthResponse {
  expiresAt: string;
  admin: AdminProfile;
}

interface CsrfResponse {
  csrfToken: string;
}

let currentAdminPromise: Promise<AdminSession | null> | null = null;

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string") {
      return message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

async function fetchCsrfToken(): Promise<void> {
  const response = await api.get<CsrfResponse>("/admin/auth/csrf");
  setCsrfToken(response.data.csrfToken);
}

export async function loginAdmin(
  email: string,
  password: string,
): Promise<AdminSession> {
  if (!email.trim() || !password) {
    throw new Error("Enter your email and password.");
  }

  clearCsrfToken();

  try {
    const response = await api.post<AuthResponse>("/admin/auth/login", {
      email,
      password,
    });

    await fetchCsrfToken();

    return response.data;
  } catch (error) {
    clearCsrfToken();
    throw new Error(getErrorMessage(error));
  }
}

export async function refreshAdmin(): Promise<AdminSession> {
  const response = await api.post<AuthResponse>("/admin/auth/refresh");

  return response.data;
}

export function getCurrentAdmin(): Promise<AdminSession | null> {
  // Reuse an ongoing session-restoration request.
  if (currentAdminPromise) {
    return currentAdminPromise;
  }

  currentAdminPromise = (async () => {
    clearCsrfToken();

    try {
      await api.get<{ admin: AdminProfile }>("/admin/auth/me");

      await fetchCsrfToken();

      return await refreshAdmin();
    } catch (error) {
      clearCsrfToken();

      if (axios.isAxiosError(error) && error.response?.status === 401) {
        return null;
      }

      throw new Error(getErrorMessage(error));
    }
  })().finally(() => {
    currentAdminPromise = null;
  });

  return currentAdminPromise;
}

export async function logoutAdmin(): Promise<void> {
  try {
    await api.post("/admin/auth/logout");
  } finally {
    clearCsrfToken();
  }
}
