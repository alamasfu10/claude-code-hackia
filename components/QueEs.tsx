import { Eyebrow } from "./Eyebrow";
import { Checklist } from "./Checklist";

const servicios = [
  "Espacio de trabajo y conexión de alta velocidad durante toda la jornada",
  "Café, snacks y comida para no parar de construir",
  "Mentores que te ayudan a desbloquear y dar forma a tu proyecto",
  "Equipos de hasta 4 personas — ven solo o con quien quieras",
  "Demo final: presenta tu proyecto funcional ante el resto",
];

/** 2 · Qué es HackIA Madrid — copy on the left, "lo que ponemos" card right. */
export function QueEs() {
  return (
    <section style={{ background: "var(--ebis-paper)" }}>
      <div
        className="quees-grid"
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          padding: "clamp(64px,9vw,110px) clamp(18px,5vw,40px)",
        }}
      >
        <div data-reveal>
          <Eyebrow>Qué es HackIA Madrid</Eyebrow>
          <h2
            style={{
              margin: "18px 0 0",
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              letterSpacing: "-.02em",
              lineHeight: 1.1,
              color: "var(--ebis-navy)",
              fontSize: "clamp(1.9rem,3.6vw,2.6rem)",
              maxWidth: "20ch",
            }}
          >
            Ven con ganas de construir. Del resto nos encargamos nosotros.
          </h2>
          <p
            style={{
              margin: "24px 0 0",
              fontSize: "1.0625rem",
              lineHeight: 1.65,
              color: "var(--text-body)",
              maxWidth: "52ch",
            }}
          >
            HackIA Madrid es un hackathon presencial dedicado a la inteligencia
            artificial. Durante una jornada intensiva reunimos a
            desarrolladores, estudiantes, diseñadores y curiosos de la IA para
            formar equipos, prototipar y presentar un proyecto funcional ante el
            resto de participantes.
          </p>
          <p
            style={{
              margin: "18px 0 0",
              fontSize: "1.0625rem",
              lineHeight: 1.65,
              color: "var(--text-body)",
              maxWidth: "52ch",
            }}
          >
            No necesitas ser experto: necesitas ganas de construir. Pondremos a
            tu disposición espacio, conexión, café y mentores para que lo único
            de lo que te preocupes sea de crear. Vengas solo o con equipo, aquí
            encontrarás con quién hacerlo.
          </p>
        </div>

        <div
          data-reveal
          style={{
            background: "#fff",
            border: "1px solid var(--border-subtle)",
            borderRadius: 16,
            boxShadow: "var(--shadow-card)",
            overflow: "hidden",
          }}
        >
          <div style={{ height: 5, background: "var(--grad-teal)" }} />
          <div style={{ padding: "clamp(26px,4vw,38px)" }}>
            <p
              style={{
                margin: "0 0 22px",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: ".8125rem",
                letterSpacing: ".14em",
                textTransform: "uppercase",
                color: "var(--text-accent)",
              }}
            >
              Lo que ponemos nosotros
            </p>
            <Checklist items={servicios} columns={1} />
          </div>
        </div>
      </div>
    </section>
  );
}
