"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction, type LoginActionState } from "@/app/admin/login/actions";
import styles from "./AdminPage.module.css";

const INITIAL_STATE: LoginActionState = { error: null };

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, INITIAL_STATE);

  return (
    <div className={styles.loginShell}>
      <div className={styles.loginCard}>
        <div className={styles.brandGroup} style={{ marginBottom: 8 }}>
          <span className={styles.brandDot} aria-hidden="true" />
          <span className={styles.brandBadge}>KBP Studio CMS</span>
        </div>

        <h1 className={styles.loginTitle}>Admin Sign In</h1>
        <p className={styles.loginSub}>
          Authenticate to edit pages and inspect live previews.
        </p>

        <form action={formAction} className={styles.loginForm}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>Username</span>
            <input
              name="username"
              type="text"
              autoComplete="username"
              required
              placeholder="admin"
              className={styles.input}
            />
          </label>

          <label className={styles.field}>
            <span className={styles.fieldLabel}>Password</span>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="••••"
              className={styles.input}
            />
          </label>

          {state.error ? (
            <p className={styles.loginError} role="alert">
              {state.error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className={styles.btnPrimary}
            style={{ width: "100%", justifyContent: "center", padding: "13px 18px" }}
          >
            {pending ? "Verifying..." : "Sign In"}
          </button>
        </form>

        <Link href="/" className={styles.loginBackLink}>
          ← Return to public site
        </Link>
      </div>
    </div>
  );
}
