import { Eyebrow } from "./Eyebrow";
import { Stat } from "./Stat";

const pillDot = (bg: string) => ({
  width: 7,
  height: 7,
  borderRadius: "50%",
  background: bg,
});

const pillStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  padding: "9px 16px",
  border: "1px solid rgba(255,255,255,.22)",
  borderRadius: 999,
  fontSize: ".95rem",
  color: "#fff",
} as const;

/** 1 · Hero — dark navy, glows, headline, date/place pills, primary CTA, stats. */
export function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        background: "var(--grad-navy)",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -180,
          right: -140,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(106,203,184,.42) 0%,rgba(106,203,184,0) 70%)",
          filter: "blur(8px)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: -220,
          left: -160,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(50,152,179,.34) 0%,rgba(50,152,179,0) 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          maxWidth: 1160,
          margin: "0 auto",
          padding:
            "clamp(64px,10vw,120px) clamp(18px,5vw,40px) clamp(56px,8vw,96px)",
        }}
      >
        <div>
          <Eyebrow onDark>Hackathon presencial de IA · Madrid</Eyebrow>
        </div>

        <h1
          style={{
            margin: "22px 0 0",
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            letterSpacing: "-.02em",
            lineHeight: 1.04,
            color: "#fff",
            fontSize: "clamp(2.5rem,6.4vw,4.6rem)",
            maxWidth: "16ch",
          }}
        >
          Construye con IA en{" "}
          <span style={{ color: "var(--ebis-mint)" }}>24 horas</span>
        </h1>

        <p
          style={{
            margin: "24px 0 0",
            maxWidth: "54ch",
            fontSize: "clamp(1.05rem,2.1vw,1.3rem)",
            lineHeight: 1.55,
            color: "var(--text-on-dark-muted)",
          }}
        >
          El hackathon presencial donde ideas, código e inteligencia artificial
          se convierten en proyectos reales. Una jornada intensiva para
          construir, aprender y conocer a gente que comparte tu energía.
        </p>

        {/* date / place pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            marginTop: 30,
          }}
        >
          <span style={pillStyle}>
            <span aria-hidden="true" style={pillDot("var(--ebis-mint)")} />
            Viernes 25 de septiembre de 2026 · 09:00–21:00
          </span>
          <span style={pillStyle}>
            <span aria-hidden="true" style={pillDot("var(--ebis-teal)")} />
            IFEMA Madrid · Av. del Partenón, 5
          </span>
        </div>

        {/* CTA */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 18,
            marginTop: 38,
          }}
        >
          <a href="#inscripcion" className="hk-cta hk-cta--hero">
            Inscríbete gratis →
          </a>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: ".875rem",
              color: "var(--ebis-mint)",
            }}
          >
            Gratis · plazas limitadas a 60
          </span>
        </div>

        {/* stats */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "clamp(28px,6vw,72px)",
            marginTop: "clamp(48px,7vw,72px)",
            paddingTop: "clamp(32px,5vw,44px)",
            borderTop: "1px solid rgba(255,255,255,.14)",
          }}
        >
          <Stat value="24h" label="construyendo sin parar" onDark accent="mint" />
          <Stat value="60" label="plazas presenciales" onDark accent="teal" />
          <Stat
            value="Gratis"
            label="inscripción para participar"
            onDark
            accent="mint"
          />
        </div>
      </div>
    </section>
  );
}
