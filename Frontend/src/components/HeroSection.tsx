import { useEffect, useRef } from "react";
import heroImage from "../assets/my-portfolio.svg";

// ─────────────────────────────────────────────────────────────────────────────
// Social sidebar — uses CSS variables
// ─────────────────────────────────────────────────────────────────────────────
const SocialLinks = () => (
  <div
    style={{
      position: "fixed",
      left: "24px",
      top: "50%",
      transform: "translateY(-50%)",
      zIndex: 40,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "22px",
    }}
    className="hidden lg:flex"
  >
    <div style={{ width: "1px", height: "60px", background: "var(--border-card)" }} />

    {[
      {
        label: "GitHub",
        href: "https://github.com",
        icon: (
          <svg width="19" height="19" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        ),
      },
      {
        label: "Dribbble",
        href: "https://dribbble.com",
        icon: (
          <svg width="19" height="19" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.374 0 0 5.373 0 12c0 6.628 5.374 12 12 12 6.627 0 12-5.372 12-12 0-6.627-5.373-12-12-12zm7.99 5.57a10.09 10.09 0 012.153 5.938c-.314-.062-3.464-.703-6.634-.304-.07-.164-.136-.332-.21-.499-.205-.476-.428-.95-.66-1.409 3.493-1.422 5.088-3.469 5.351-3.726zm-1.413-1.285C18.286 4.543 16.75 6.32 13.4 7.61c-1.548-2.845-3.27-5.193-3.537-5.558A10.12 10.12 0 0112 1.9c2.44 0 4.676.862 6.577 2.385zM8.22 2.56c.254.347 1.945 2.706 3.516 5.498C7.4 9.14 3.694 9.095 3.28 9.09A10.12 10.12 0 018.22 2.561zm-6.315 9.48v-.257c.4.01 4.757.085 9.1-1.263.254.498.493 1 .717 1.503-.117.033-.235.07-.351.108-4.487 1.45-6.87 5.41-7.066 5.73A10.047 10.047 0 011.905 12.04zm10.096 10.058c-2.285 0-4.386-.799-6.033-2.124.155-.3 1.913-3.697 6.836-5.416l.06-.02a36.76 36.76 0 011.903 6.75 10.056 10.056 0 01-2.766.81zm4.531-1.665a38.483 38.483 0 00-1.787-6.348c2.942-.468 5.52.3 5.84.397a10.12 10.12 0 01-4.053 5.951z" />
          </svg>
        ),
      },
      {
        label: "Figma",
        href: "https://figma.com",
        icon: (
          <svg width="15" height="19" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4zm0-20H4c-2.208 0-4 1.792-4 4s1.792 4 4 4h4V4zm0 0h4c2.208 0 4-1.792 4-4S14.208 0 12 0 8 1.792 8 4zm8 8c0 2.208 1.792 4 4 4s4-1.792 4-4-1.792-4-4-4h-4v4zm-4 0c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4z" />
          </svg>
        ),
      },
    ].map((s) => (
      <a
        key={s.label}
        href={s.href}
        target="_blank"
        rel="noreferrer"
        aria-label={s.label}
        style={{ color: "var(--text-muted)", transition: "color 0.2s" }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent-purple)")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
      >
        {s.icon}
      </a>
    ))}

    <div style={{ width: "1px", height: "60px", background: "var(--border-card)" }} />
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// Grid decoration
// ─────────────────────────────────────────────────────────────────────────────
const GridDecoration = () => (
  <div
    style={{
      position: "absolute",
      right: "calc(50% - 60px)",
      top: "18%",
      width: "160px",
      height: "160px",
      pointerEvents: "none",
      zIndex: 5,
    }}
    className="hidden lg:block"
  >
    <div style={{ position: "absolute", top: 0, left: 0, width: "100px", height: "100px", border: "1.5px solid var(--accent-purple-dim)" }} />
    <div style={{ position: "absolute", top: "30px", left: "30px", width: "100px", height: "100px", border: "1.5px solid var(--accent-purple-dim)", opacity: 0.65 }} />
    <div style={{ position: "absolute", top: "30px", left: "0px", width: "60px", height: "60px", border: "1.5px solid var(--accent-purple-dim)", opacity: 0.4 }} />
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────
export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    const t = setTimeout(() => {
      el.style.transition = "opacity 0.75s ease, transform 0.75s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "var(--bg-primary)",          /* ← was #111111 */
        position: "relative",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute", top: "20%", right: "25%",
          width: "500px", height: "500px",
          background: "radial-gradient(circle, var(--glow-purple) 0%, transparent 65%)",
          borderRadius: "50%",
        }} />
      </div>

      <SocialLinks />
      <GridDecoration />

      {/* ── Two-column hero row ── */}
      <div
        ref={contentRef}
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          padding: "100px 48px 0 100px",
          gap: "40px",
          zIndex: 10,
          position: "relative",
        }}
        className="flex-col lg:flex-row lg:items-center"
      >
        {/* Left: text */}
        <div style={{ flex: "0 0 auto", maxWidth: "520px" }}>
          <h1 style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: "clamp(2rem, 3.5vw, 3.2rem)",
            fontWeight: 700,
            lineHeight: 1.18,
            color: "var(--text-primary)",          /* ← was #ffffff */
            marginBottom: "22px",
          }}>
            Priyansi is a{" "}
            <span style={{ color: "var(--accent-purple)" }}>full stack</span>
            <br />
            <span style={{ color: "var(--accent-purple)" }}>developer</span>
          </h1>

          <p style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: "clamp(0.78rem, 1.1vw, 0.88rem)",
            color: "var(--text-secondary)",        /* ← was rgba(255,255,255,0.48) */
            lineHeight: 1.75,
            maxWidth: "440px",
            marginBottom: "32px",
          }}>
            I design, develop and deliver full-stack applications with seamless CI/CD,
            deployment and proactive monitoring.
          </p>

          <a
            href="mailto:priyansi032005@gmail.com"
            style={{
              display: "inline-block",
              fontFamily: "'Fira Code', monospace",
              fontSize: "0.85rem",
              color: "var(--text-primary)",        /* ← was #ffffff */
              border: "1px solid var(--accent-purple-dim)",
              padding: "11px 26px",
              textDecoration: "none",
              transition: "all 0.22s ease",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(168,85,247,0.14)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 22px rgba(168,85,247,0.22)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            Contact me !!
          </a>
        </div>

        {/* Right: illustration + status badge */}
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          position: "relative",
          minHeight: "420px",
        }}>
          <img
            src={heroImage}
            alt="Priyansi - Full Stack Developer"
            style={{
              height: "clamp(320px, 45vw, 520px)",
              width: "auto",
              objectFit: "contain",
              objectPosition: "bottom",
              maskImage: "linear-gradient(to left, rgba(0,0,0,1) 60%, rgba(0,0,0,0.0) 100%)",
              WebkitMaskImage: "linear-gradient(to left, rgba(0,0,0,1) 60%, rgba(0,0,0,0.0) 100%)",
              filter: "drop-shadow(0 0 40px rgba(147,51,234,0.15))",
              position: "relative",
              zIndex: 2,
            }}
          />

          {/* Status badge */}
          <div style={{
            position: "absolute",
            bottom: "0px",
            left: "0px",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "var(--bg-surface)",      /* ← was rgba(20,20,30,0.92) */
            border: "1px solid var(--accent-purple-dim)",
            padding: "9px 18px",
            fontFamily: "'Fira Code', monospace",
            fontSize: "0.78rem",
            color: "var(--text-secondary)",        /* ← was rgba(255,255,255,0.6) */
            backdropFilter: "blur(8px)",
            zIndex: 10,
          }}>
            <span style={{
              width: "10px", height: "10px",
              background: "var(--accent-purple)",  /* ← was #a855f7 */
              flexShrink: 0,
              display: "inline-block",
            }} />
            Currently working on{" "}
            <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>DevOps</strong>
          </div>
        </div>
      </div>

      {/* ── Quote box ── */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          margin: "0 auto",
          padding: "60px 48px 48px 100px",
          position: "relative",
          zIndex: 10,
        }}
        className="lg:pl-24 pl-6"
      >
        <div style={{
          position: "relative",
          maxWidth: "620px",
          border: "1px solid var(--accent-purple-dim)",
          background: "transparent",
          padding: "24px 28px",
          fontFamily: "'Fira Code', monospace",
        }}>
          {/* Opening quote marks */}
          <div style={{
            position: "absolute",
            top: "-18px", left: "20px",
            display: "flex", gap: "2px",
            background: "var(--bg-primary)",       /* ← was #111111 */
            padding: "0 6px",
          }}>
            <span style={{ color: "var(--text-secondary)", fontSize: "22px", lineHeight: 1 }}>"</span>
            <span style={{ color: "var(--text-muted)", fontSize: "22px", lineHeight: 1 }}>"</span>
          </div>

          <p style={{
            color: "var(--text-primary)",          /* ← was #ffffff */
            fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
            letterSpacing: "0.04em",
            lineHeight: 1.6,
            margin: 0,
          }}>
            Opportunity don't happen, you create them
          </p>

          {/* Closing attribution */}
          <div style={{
            position: "absolute",
            bottom: "-18px", right: "20px",
            background: "var(--bg-primary)",       /* ← was #111111 */
            border: "1px solid var(--accent-purple-dim)",
            padding: "5px 14px",
            display: "flex", alignItems: "center", gap: "10px",
          }}>
            <span style={{ color: "var(--text-muted)", fontSize: "16px", lineHeight: 1 }}>"</span>
            <span style={{ color: "var(--text-secondary)", fontSize: "0.78rem", fontFamily: "'Fira Code', monospace" }}>
              - Priyansi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}