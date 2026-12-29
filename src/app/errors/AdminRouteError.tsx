import { useState } from "react";
import { useNavigate } from "react-router";

import { ApiError } from "@/api/axios/api-error";

interface AdminRouteErrorProps {
  error: unknown;
  onRetry: () => Promise<void>;
}

export function AdminRouteError({
  error,
  onRetry,
}: AdminRouteErrorProps) {
  const navigate = useNavigate();
  const [isRetrying, setIsRetrying] = useState(false);

  const apiError = error instanceof ApiError ? error : null;
  const statusCode = apiError?.statusCode;

  const title =
    statusCode && statusCode >= 500
      ? "Server temporarily unavailable"
      : apiError && !statusCode
        ? "Unable to connect to the server"
        : "Unable to load the admin area";

  const message =
    apiError?.message ??
    "An unexpected error occurred while loading the admin area. Please try again.";

  async function handleRetry() {
    setIsRetrying(true);

    try {
      await onRetry();
    } finally {
      setIsRetrying(false);
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#eaf5f6] px-5 py-12 text-[hsl(var(--primary))]">
      <section
        role="alert"
        aria-labelledby="admin-error-title"
        className="w-full max-w-xl rounded-2xl border border-[hsl(var(--primary)/.12)] bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-red-500/30 bg-red-500/5 text-xl font-semibold text-red-600">
          !
        </div>

        <p className="font-mono-brand mb-2 text-[11px] font-semibold tracking-[.18em] text-[hsl(var(--accent))]">
          THIJAR ADMINISTRATION
        </p>

        <h1
          id="admin-error-title"
          className="font-display text-2xl font-extrabold"
        >
          {title}
        </h1>

        <p className="mt-3 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
          {message}
        </p>

        {apiError && (
          <div className="mt-6 rounded-xl border border-[hsl(var(--primary)/.12)] bg-[#eaf5f6] px-4 py-3">
            {typeof statusCode === "number" ? (
              <p className="text-sm">
                HTTP status: <strong>{statusCode}</strong>
              </p>
            ) : (
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                No HTTP response received from the server.
              </p>
            )}

            {apiError.code && (
              <p className="mt-1 break-words text-xs text-[hsl(var(--muted-foreground))]">
                Error code: {apiError.code}
              </p>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleRetry}
            disabled={isRetrying}
            className="focus-ring rounded-xl bg-[hsl(var(--primary))] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isRetrying ? "Checking connection..." : "Try again"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin-login", { replace: true })}
            className="focus-ring rounded-xl border border-[hsl(var(--primary)/.18)] px-5 py-3 text-sm font-semibold text-[hsl(var(--primary))] transition hover:bg-[#eaf5f6]"
          >
            Go to admin login
          </button>
        </div>
      </section>
    </main>
  );
}