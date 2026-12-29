import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLogin } from "../hooks/useLogin";


import { normalizeApiError } from "@/api/axios/api-error";
import { loginSchema, type LoginFormValues } from "../validations/login.schema";

const inputClass =
  "focus-ring mt-2 w-full rounded-xl border border-[hsl(var(--primary)/.18)] bg-white px-4 py-3 text-[15px] text-[hsl(var(--primary))] placeholder:text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--accent)/.5)]";

export function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useLogin();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormValues) {
    clearErrors("root");

    try {
      await login.mutateAsync(values);

      const routeState = location.state as { from?: unknown } | null;

      const redirectTo =
        typeof routeState?.from === "string" &&
        routeState.from.startsWith("/") &&
        !routeState.from.startsWith("//")
          ? routeState.from
          : "/admin";

      navigate(redirectTo, { replace: true });
    } catch (error) {
      const apiError = normalizeApiError(error);

      setError("root.server", {
        type: "server",
        message: apiError.message,
      });
    }
  }

  const isLoading = login.isPending || isSubmitting;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5" noValidate>
      <label className="block text-sm font-semibold text-[hsl(var(--primary))]">
        Email
        <input
          type="email"
          autoComplete="username"
          disabled={isLoading}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          placeholder="admin@thijar.com"
          {...register("email")}
          className={inputClass}
        />

        {errors.email && (
          <span
            id="email-error"
            role="alert"
            className="mt-1 block text-sm font-medium text-red-600"
          >
            {errors.email.message}
          </span>
        )}
      </label>

      <label className="block text-sm font-semibold text-[hsl(var(--primary))]">
        Password

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            disabled={isLoading}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
            className={`${inputClass} pr-16`}
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            disabled={isLoading}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] disabled:opacity-60"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        {errors.password && (
          <span
            id="password-error"
            role="alert"
            className="mt-1 block text-sm font-medium text-red-600"
          >
            {errors.password.message}
          </span>
        )}
      </label>

      {errors.root?.server?.message && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {errors.root.server.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="focus-ring rounded-xl bg-[hsl(var(--primary))] px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}