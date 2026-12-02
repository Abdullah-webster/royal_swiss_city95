import type { CSSProperties } from "react";

interface ProjectByBadgeProps {
  style?: CSSProperties;
}

export function ProjectByBadge({ style }: ProjectByBadgeProps) {
  return (
    <div
      className="hero-project-by"
      aria-label="A project by Habib Rafiq Construction Pvt Ltd (HRL) and RKS"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        padding: "6px 14px",
        borderRadius: "9999px",
        background: "rgba(255, 255, 255, 0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(178, 153, 106, 0.45)",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.28)",
        maxWidth: "92vw",
        ...style,
      }}
    >
      <span
        style={{
          fontSize: "clamp(8px, 1.1vw, 10px)",
          letterSpacing: "1.8px",
          textTransform: "uppercase",
          color: "#1a3a52",
          fontWeight: 700,
          whiteSpace: "nowrap",
        }}
      >
        A PROJECT BY
      </span>
      <img
        src="/HRL LOGO.webp"
        alt="Habib Rafiq Construction Pvt Ltd (HRL)"
        style={{
          height: "clamp(16px, 2vw, 22px)",
          width: "auto",
          maxWidth: "70px",
          objectFit: "contain",
          display: "block",
        }}
      />
      <span
        style={{
          color: "#b2996a",
          fontSize: "clamp(10px, 1.2vw, 12px)",
          fontWeight: 700,
          lineHeight: 1,
          padding: "0 1px",
        }}
      >
        &amp;
      </span>
      <img
        src="/rks logo.webp"
        alt="RKS"
        style={{
          height: "clamp(16px, 2vw, 22px)",
          width: "auto",
          maxWidth: "70px",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
}

export default ProjectByBadge;
