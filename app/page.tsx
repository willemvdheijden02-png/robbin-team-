import Link from "next/link";

/**
 * Placeholder homepage. Robbin's marketing-site content komt hier later.
 * Voor nu twee directe links naar het dashboard-systeem.
 */
export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", margin: 0 }}>Unique Consulting</h1>
      <p style={{ opacity: 0.7, fontSize: "1rem", textAlign: "center" }}>
        Welkom. Kies waar je heen wilt:
      </p>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Link
          href="/dashboard"
          style={{
            padding: "0.75rem 1.5rem",
            background: "#a855f7",
            color: "#fff",
            borderRadius: "0.5rem",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Admin →
        </Link>
        <Link
          href="/klantendashboard"
          style={{
            padding: "0.75rem 1.5rem",
            background: "#1f1f1f",
            color: "#fff",
            border: "1px solid #333",
            borderRadius: "0.5rem",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Klantportaal →
        </Link>
        <Link
          href="/canvas"
          style={{
            padding: "0.75rem 1.5rem",
            background: "transparent",
            color: "#a855f7",
            border: "1px solid #a855f7",
            borderRadius: "0.5rem",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Canvas →
        </Link>
      </div>
    </main>
  );
}
