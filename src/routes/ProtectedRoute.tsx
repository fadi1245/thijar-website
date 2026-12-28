import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";

import { useCurrentAdmin } from "@/modules/auth/hooks/useCurrentAdmin";
import { useSessionRenewal } from "@/modules/auth/hooks/useSessionRenewal";
import { AdminRouteError } from "@/layouts/admin/AdminRouteError";

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const location = useLocation();

  const {
    data: session,
    isPending,
    isError,
    error,
    refetch,
  } = useCurrentAdmin();

  // Start automatic renewal whenever a valid session exists.
  useSessionRenewal(session);

  if (isPending) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-[#eaf5f6]">
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          Checking admin session...
        </p>
      </main>
    );
  }

  if (isError) {
    return (
      <AdminRouteError
        error={error}
        onRetry={async () => {
          await refetch();
        }}
      />
    );
  }

  if (!session) {
    return (
      <Navigate
        to="/admin-login"
        replace
        state={{
          from: `${location.pathname}${location.search}${location.hash}`,
        }}
      />
    );
  }

  return <>{children}</>;
}