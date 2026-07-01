const linkOnDark = {
  color: "var(--text-on-dark-muted)",
  textDecoration: "none",
} as const;

/** 4 · Footer — event line, contact, © and mono tagline strip. */
export function Footer() {
  return (
    <footer
      style={{
        background: "var(--ebis-navy-deep)",
        color: "var(--text-on-dark-muted)",
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          padding: "clamp(48px,6vw,72px) clamp(18px,5vw,40px)",
          display: "flex",
          flexWrap: "wrap",
          gap: 32,
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            maxWidth: "30ch",
          }}
        >
          <p style={{ margin: 0, fontSize: ".95rem", lineHeight: 1.6 }}>
            HackIA Madrid · Viernes 25 de septiembre de 2026 · IFEMA Madrid.
            <br />
            Organiza: EBIS Business Techschool.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            fontSize: ".95rem",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: ".8125rem",
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: "var(--ebis-mint)",
              marginBottom: 4,
            }}
          >
            Contacto
          </span>
          <a href="mailto:info@ebiseducation.com" style={{ color: "#fff", textDecoration: "none" }}>
            info@ebiseducation.com
          </a>
          <a
            href="https://www.ebiseducation.com"
            target="_blank"
            rel="noopener"
            style={linkOnDark}
          >
            ebiseducation.com
          </a>
          <div style={{ display: "flex", gap: 16, marginTop: 6 }}>
            <a
              href="https://www.linkedin.com/company/ebiseducation"
              target="_blank"
              rel="noopener"
              style={linkOnDark}
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/ebiseducation"
              target="_blank"
              rel="noopener"
              style={linkOnDark}
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,.1)" }}>
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            padding: "18px clamp(18px,5vw,40px)",
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "space-between",
            fontSize: ".8125rem",
            fontFamily: "var(--font-mono)",
            color: "var(--ebis-ink-40)",
          }}
        >
          <span>© 2026 HackIA Madrid</span>
          <span>Construido con IA, en una jornada.</span>
        </div>
      </div>
    </footer>
  );
}
