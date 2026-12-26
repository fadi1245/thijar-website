import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  getCurrentAdmin,
  logoutAdmin,
  refreshAdmin,
  type AdminSession,
} from "@/lib/adminAuth";
import { clearCsrfToken } from "@/lib/api/csrf";
import { ADMIN_TABS, type AdminTab } from "@/types/admin";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";

// export const Route = createFileRoute("/admin")({
//   head: () => ({
//     meta: [
//       { title: "Admin | THIJAR" },
//       { name: "robots", content: "noindex, nofollow" },
//     ],
//   }),
//   validateSearch: (search: Record<string, unknown>): { tab: AdminTab } => ({
//     tab: ADMIN_TABS.includes(search.tab as AdminTab)
//       ? (search.tab as AdminTab)
//       : "content",
//   }),
//   component: AdminPage,
// });

export function AdminPage() {
  const [searchParams] = useSearchParams();

  const requestedTab = searchParams.get("tab");

  const tab: AdminTab = ADMIN_TABS.includes(requestedTab as AdminTab)
    ? (requestedTab as AdminTab)
    : "content";

  const [session, setSession] = useState<AdminSession | null>(null);
  const [initializing, setInitializing] = useState(true);

  const refreshInProgress = useRef(false);

  useEffect(() => {
    let active = true;

    getCurrentAdmin()
      .then((currentSession) => {
        if (active) setSession(currentSession);
      })
      .catch((error) => {
        console.error("Failed to restore admin session:", error);
        if (active) setSession(null);
      })
      .finally(() => {
        if (active) setInitializing(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!session) return;

    let active = true;
    let refreshTimer: ReturnType<typeof setTimeout>;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    const expiresAt = Date.parse(session.expiresAt);

    if (!Number.isFinite(expiresAt)) {
      console.error("Invalid admin session expiry.");
      return;
    }

    const refreshSession = async () => {
      if (!active || refreshInProgress.current) return;

      refreshInProgress.current = true;

      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = undefined;
      }

      try {
        const updatedSession = await refreshAdmin();

        if (active) {
          setSession(updatedSession);
        }
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          clearCsrfToken();

          if (active) {
            setSession(null);
          }
        } else {
          console.error("Failed to refresh admin session:", error);

          if (active) {
            retryTimer = setTimeout(() => {
              void refreshSession();
            }, 30_000);
          }
        }
      } finally {
        refreshInProgress.current = false;
      }
    };

    // Refresh shortly before expiry.
    // The buffer adapts for shorter token lifetimes.
    const remainingTime = expiresAt - Date.now();
    const refreshBuffer = Math.min(
      5 * 60 * 1000,
      Math.max(5_000, remainingTime * 0.1),
    );

    const delay = Math.max(0, remainingTime - refreshBuffer);

    refreshTimer = setTimeout(() => {
      void refreshSession();
    }, delay);

    // If the browser was asleep, check the session when the tab becomes visible.
    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        Date.now() >= expiresAt - refreshBuffer
      ) {
        void refreshSession();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      active = false;
      clearTimeout(refreshTimer);

      if (retryTimer) {
        clearTimeout(retryTimer);
      }

      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [session?.expiresAt]);

  if (initializing) {
    return null;
  }

  if (!session) {
    return <AdminLogin onSuccess={setSession} />;
  }

  return (
    <>
      <title>Admin | THIJAR</title>
      <meta name="robots" content="noindex, nofollow" />

      {initializing ? null : !session ? (
        <AdminLogin onSuccess={setSession} />
      ) : (
        <AdminShell
          tab={tab}
          onLogout={async () => {
            await logoutAdmin();
            setSession(null);
          }}
        />
      )}
    </>
  );
}
