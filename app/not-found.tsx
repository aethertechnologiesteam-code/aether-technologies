import Link from "next/link";

export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "Segoe UI, sans-serif",
          background: "#fafcff",
          color: "#0a1424",
          padding: "2rem",
        }}
      >
        <main style={{ maxWidth: "32rem", textAlign: "center" }}>
          <p
            style={{
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#6b7789",
              fontSize: "0.8125rem",
              fontWeight: 600,
            }}
          >
            404
          </p>
          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              letterSpacing: "-0.02em",
              margin: "0.75rem 0",
              fontWeight: 600,
            }}
          >
            Page not found
          </h1>
          <p
            style={{
              color: "#3a4658",
              lineHeight: 1.65,
              fontSize: "1.0625rem",
            }}
          >
            That URL is not part of this site — or it may have moved.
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
            <Link
              href="/en"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "2.75rem",
                padding: "0.7rem 1.35rem",
                borderRadius: "0.5rem",
                border: "1px solid transparent",
                background: "#2f8cff",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "0.9375rem",
                textDecoration: "none",
              }}
            >
              Back to home
            </Link>
            <Link
              href="/en/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "2.75rem",
                padding: "0.7rem 1.35rem",
                borderRadius: "0.5rem",
                border: "1px solid rgba(10, 20, 36, 0.1)",
                background: "transparent",
                color: "#0a1424",
                fontWeight: 600,
                fontSize: "0.9375rem",
                textDecoration: "none",
              }}
            >
              Contact
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
