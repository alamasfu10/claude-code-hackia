import Image from "next/image";
import ebisLogo from "@/public/ebis-logo.png";

/** Sticky CTA bar — logo left, event date + always-visible "Inscríbete" right. */
export function StickyHeader() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        background: "rgba(255,255,255,.92)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          padding: "13px clamp(18px,5vw,40px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Image
          src={ebisLogo}
          alt="EBIS Business Techschool"
          priority
          style={{ height: 30, width: "auto", display: "block" }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span
            className="header-date"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: ".8rem",
              color: "var(--text-muted)",
            }}
          >
            25 SEP · IFEMA MADRID
          </span>
          <a href="#inscripcion" className="hk-cta hk-cta--header">
            Inscríbete gratis
          </a>
        </div>
      </div>
    </header>
  );
}
