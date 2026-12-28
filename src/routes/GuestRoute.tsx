import type { ReactNode } from "react";
import { Navigate } from "react-router";

import { useCurrentAdmin } from "@/modules/auth/hooks/useCurrentAdmin";
import { AdminRouteError } from "@/layouts/admin/AdminRouteError";

interface GuestRouteProps {
  children: ReactNode;
}

export function GuestRoute({ children }: GuestRouteProps) {
  const {
    data: session,
    isPending,
    isError,
    error,
    refetch,
  } = useCurrentAdmin();

  if (isPending) {
    return (
      <main className="flex min-h-svh items-center justify-center bg-[hsl(var(--primary))]">
        <p className="text-sm text-white/70">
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

  if (session) {
    return <Navigate to="/admin?tab=content" replace />;
  }

  return <>{children}</>;
}