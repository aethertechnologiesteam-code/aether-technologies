"use client";

import Link from "next/link";
import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "var(--font-manrope, Segoe UI, sans-serif)",
          background: "var(--bg, #fafcff)",
          color: "var(--text, #0a1424)",
          padding: "2rem",
        }}
      >
        <main style={{ maxWidth: "32rem", textAlign: "center" }}>
          <p
            style={{
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--text-muted, #6b7789)",
              fontSize: "0.8125rem",
              fontWeight: 600,
            }}
          >
            500
          </p>
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              letterSpacing: "-0.02em",
              margin: "0.75rem 0",
              fontWeight: 600,
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              color: "var(--text-secondary, #3a4658)",
              lineHeight: 1.65,
              fontSize: "1.0625rem",
            }}
          >
            An unexpected error occurred. You can try again or return to the site
            home page.
          </p>
          <div
            style={{
              marginTop: "1.75rem",
              display: "flex",
              flexWrap: "wrap",
              gap: "0.75rem",
              justifyContent: "center",
            }}
          >
            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: "2.75rem",
                padding: "0.7rem 1.35rem",
                borderRadius: "0.5rem",
                border: "1px solid transparent",
                background: "var(--accent, #2f8cff)",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "0.9375rem",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <Link
              href="/en"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "2.75rem",
                padding: "0.7rem 1.35rem",
                borderRadius: "0.5rem",
                border: "1px solid var(--border, rgba(10, 20, 36, 0.1))",
                background: "transparent",
                color: "var(--text, #0a1424)",
                fontWeight: 600,
                fontSize: "0.9375rem",
                textDecoration: "none",
              }}
            >
              Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
