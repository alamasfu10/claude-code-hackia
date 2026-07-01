import type { CSSProperties, ReactNode } from "react";

/** EBIS Eyebrow — wide-tracked uppercase label, often above a heading. */
export function Eyebrow({
  children,
  onDark = false,
  withTick = true,
  style,
}: {
  children: ReactNode;
  onDark?: boolean;
  withTick?: boolean;
  style?: CSSProperties;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        fontFamily: "var(--font-display)",
        fontWeight: "var(--fw-bold)",
        fontSize: "var(--fs-eyebrow)",
        letterSpacing: "var(--tracking-eyebrow)",
        textTransform: "uppercase",
        color: onDark ? "var(--ebis-mint)" : "var(--text-accent)",
        ...style,
      }}
    >
      {withTick && (
        <span
          aria-hidden="true"
          style={{
            width: "22px",
            height: "3px",
            background: "currentColor",
            borderRadius: "2px",
          }}
        />
      )}
      {children}
    </span>
  );
}
