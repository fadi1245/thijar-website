import { LoginForm } from "../components/LoginForm";

export function AdminLoginPage() {
  return (
    <>
      <title>Admin Login | THIJAR</title>
      <meta name="robots" content="noindex, nofollow" />

      <main className="grid min-h-svh place-items-center bg-[hsl(var(--primary))] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[hsl(var(--primary)/.12)] bg-white p-6 shadow-sm sm:p-8">
          <p className="font-mono-brand text-[11px] font-semibold tracking-[.18em] text-[hsl(var(--accent))]">
            THIJAR ADMIN
          </p>

          <h1 className="font-display mt-4 text-3xl font-extrabold tracking-[-.05em] text-[hsl(var(--primary))]">
            Sign in
          </h1>

          <p className="mt-2 text-[15px] leading-7 text-[hsl(var(--muted-foreground))]">
            Manage the website content, jobs and leads.
          </p>

          <LoginForm />

          <p className="mt-6 text-center">
            <a
              href="/"
              className="text-sm font-medium text-[hsl(var(--muted-foreground))] transition hover:text-[hsl(var(--primary))]"
            >
              Back to website
            </a>
          </p>
        </div>
      </main>
    </>
  );
}