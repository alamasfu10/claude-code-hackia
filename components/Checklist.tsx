import type { CSSProperties, ReactNode } from "react";

/** EBIS Checklist — ✓-prefixed bullet list, a core EBIS marketing pattern. */
export function Checklist({
  items,
  onDark = false,
  columns = 1,
  style,
}: {
  items: ReactNode[];
  onDark?: boolean;
  columns?: number;
  style?: CSSProperties;
}) {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0,1fr))`,
        gap: "14px 32px",
        ...style,
      }}
    >
      {items.map((it, i) => (
        <li
          key={i}
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "flex-start",
            fontFamily: "var(--font-body)",
            fontSize: "1.0625rem",
            lineHeight: 1.45,
            color: onDark ? "var(--text-on-dark)" : "var(--text-body)",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              flex: "none",
              width: "24px",
              height: "24px",
              marginTop: "1px",
              borderRadius: "var(--radius-pill)",
              background: onDark ? "var(--ebis-mint)" : "var(--ebis-teal-100)",
              color: onDark ? "var(--ebis-navy)" : "var(--ebis-teal-600)",
              display: "grid",
              placeItems: "center",
              fontWeight: 800,
              fontSize: "0.8rem",
            }}
          >
            {"✓"}
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}
