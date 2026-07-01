import type { CSSProperties, ReactNode } from "react";

/** EBIS Stat — large display figure with a label. Used for proof points. */
export function Stat({
  value,
  label,
  onDark = false,
  accent = "teal",
  align = "left",
  style,
}: {
  value: ReactNode;
  label: ReactNode;
  onDark?: boolean;
  accent?: "teal" | "mint";
  align?: CSSProperties["textAlign"];
  style?: CSSProperties;
}) {
  const accentColor = accent === "mint" ? "var(--ebis-mint)" : "var(--ebis-teal)";
  return (
    <div style={{ textAlign: align, ...style }}>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: "var(--fw-black)",
          fontSize: "3.25rem",
          lineHeight: 1,
          letterSpacing: "var(--tracking-tight)",
          color: onDark ? "#fff" : "var(--ebis-navy)",
        }}
      >
        {value}
      </div>
      <div
        style={{
          marginTop: "8px",
          fontFamily: "var(--font-body)",
          fontWeight: 600,
          fontSize: "0.95rem",
          letterSpacing: "0.01em",
          color: onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)",
        }}
      >
        <span style={{ color: accentColor }}>{"— "}</span>
        {label}
      </div>
    </div>
  );
}
