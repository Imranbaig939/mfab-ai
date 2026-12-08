"use client";

import { useActionState } from "react";
import { loginAction, type ActionResult } from "@/lib/admin-actions";

const initial: ActionResult | null = null;

export default function LoginForm({
  callbackUrl,
}: {
  callbackUrl: string;
}) {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <form action={formAction} className="admin-form">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      <label>
        Email
        <input
          type="email"
          name="email"
          required
          autoComplete="username"
          defaultValue="admin@mfab-ai.com"
          data-testid="admin-email"
        />
      </label>
      <label>
        Password
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
          data-testid="admin-password"
        />
      </label>
      {state && !state.success ? (
        <p className="admin-error" role="alert">
          {state.userMessage || "Login failed."}
        </p>
      ) : null}
      <button
        className="admin-btn"
        type="submit"
        disabled={pending}
        data-testid="admin-login-submit"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
