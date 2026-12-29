import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

import { ApiError } from "@/api/axios/api-error";
import { clearCsrfToken } from "@/api/axios/csrf";

import { refreshAdmin } from "../api/auth.api";
import { authKeys } from "../api/auth.keys";

import type { AdminSession } from "../types/auth.types";

const RETRY_DELAY_MS = 30_000;

export function useSessionRenewal(
  session: AdminSession | null | undefined,
) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const refreshInProgress = useRef(false);
  const expiresAt = session?.expiresAt;

  useEffect(() => {
    if (!expiresAt) return;

    const expiresAtTimestamp = Date.parse(expiresAt);

    if (!Number.isFinite(expiresAtTimestamp)) {
      console.error("Invalid admin session expiry.");
      return;
    }

    let active = true;
    let refreshTimer: ReturnType<typeof setTimeout>;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    const clearRetryTimer = () => {
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = undefined;
      }
    };

    const handleSessionExpiry = async () => {
      clearCsrfToken();

      queryClient.setQueryData(authKeys.currentAdmin(), null);

      await navigate("/admin-login", { replace: true });
    };

    const scheduleRetry = () => {
      clearRetryTimer();

      retryTimer = setTimeout(() => {
        void renewSession();
      }, RETRY_DELAY_MS);
    };

    const renewSession = async () => {
      if (!active || refreshInProgress.current) return;

      refreshInProgress.current = true;
      clearRetryTimer();

      try {
        const refreshedSession = await refreshAdmin();

        if (active) {
          queryClient.setQueryData(
            authKeys.currentAdmin(),
            refreshedSession,
          );
        }
      } catch (error) {
        if (!active) return;

        if (error instanceof ApiError && error.statusCode === 401) {
          await handleSessionExpiry();
        } else {
          console.error("Failed to refresh admin session:", error);
          scheduleRetry();
        }
      } finally {
        refreshInProgress.current = false;
      }
    };

    // Adapt the refresh buffer to the remaining session lifetime.
    const remainingTime = expiresAtTimestamp - Date.now();

    const refreshBuffer = Math.min(
      5 * 60 * 1000,
      Math.max(5_000, remainingTime * 0.1),
    );

    const delay = Math.max(0, remainingTime - refreshBuffer);

    refreshTimer = setTimeout(() => {
      void renewSession();
    }, delay);

    // Check again when a sleeping browser tab becomes visible.
    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        Date.now() >= expiresAtTimestamp - refreshBuffer
      ) {
        void renewSession();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange,
    );

    return () => {
      active = false;

      clearTimeout(refreshTimer);
      clearRetryTimer();

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
    };
  }, [expiresAt, navigate, queryClient]);
}