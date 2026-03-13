import { useState } from "react";

const navItems = [
  {
    label: "Home",
    href: "#home",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    label: "Work",
    href: "#works",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3.33 1.67 8.67 1.67 12 0v-5" />
      </svg>
    ),
  },
  {
    label: "Projects",
    href: "#projects",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="3" rx="1" />
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="8" y1="10" x2="16" y2="10" />
        <line x1="8" y1="14" x2="13" y2="14" />
      </svg>
    ),
  },
  {
    label: "Blog",
    href: "#blog",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
        <line x1="9" y1="7" x2="15" y2="7" />
        <line x1="9" y1="11" x2="13" y2="11" />
      </svg>
    ),
  },
  {
    label: "Skills",
    href: "#skills",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.24 12.24a6 6 0 00-8.49-8.49L5 10.5V19h8.5l6.74-6.76z" />
        <line x1="16" y1="8" x2="2" y2="22" />
        <line x1="17.5" y1="15" x2="9" y2="15" />
      </svg>
    ),
  },
];

interface NavbarProps {
  onToggleDark?: () => void;
  isDark?: boolean;
}

export default function Navbar({ onToggleDark, isDark = true }: NavbarProps) {
  const [active, setActive] = useState("Home");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("priyansi032005@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Shared pill style using CSS variables — works in both dark & light
  const pillStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background: "var(--btn-bg)",
    border: "1px solid var(--btn-border)",
    borderRadius: "9999px",
    color: "var(--btn-color)",
    cursor: "pointer",
    fontFamily: "'Fira Code', monospace",
    transition: "color 0.2s ease, border-color 0.2s ease, background 0.2s ease",
  };

  const onHoverIn = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    el.style.color = "var(--btn-color-hover)";
    el.style.borderColor = "var(--btn-border-hover)";
  };
  const onHoverOut = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    el.style.color = "var(--btn-color)";
    el.style.borderColor = "var(--btn-border)";
  };

  return (
    <>
      {/* ── Top-right: Copy Email + Theme toggle ── */}
      <div style={{ position: "fixed", top: "16px", right: "16px", zIndex: 50, display: "flex", gap: "8px" }}>

        {/* Copy Email pill */}
        <button
          onClick={handleCopyEmail}
          style={{ ...pillStyle, padding: "8px 16px", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase" }}
          onMouseEnter={onHoverIn}
          onMouseLeave={onHoverOut}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
          </svg>
          {copied ? "Copied!" : "Copy Email"}
        </button>

        {/* Theme toggle pill */}
        <button
          onClick={onToggleDark}
          style={{ ...pillStyle, padding: "8px 12px" }}
          onMouseEnter={onHoverIn}
          onMouseLeave={onHoverOut}
          aria-label="Toggle theme"
        >
          {isDark ? (
            /* Sun icon: shown in dark mode → click to switch light */
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            /* Moon icon: shown in light mode → click to switch dark */
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          )}
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* ── Bottom floating dock ── */}
      <nav style={{ position: "fixed", bottom: "28px", left: "50%", transform: "translateX(-50%)", zIndex: 50 }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          background: "var(--nav-bg)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "9999px",
          padding: "10px 6px",
          boxShadow: "0 10px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}>
          {navItems.map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActive(item.label)}
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "5px",
                  padding: "10px 22px",
                  borderRadius: "9999px",
                  cursor: "pointer",
                  textDecoration: "none",
                  minWidth: "72px",
                  transition: "background 0.2s ease, color 0.2s ease",
                  background: isActive ? "var(--accent-purple-dim)" : "transparent",
                  color: isActive ? "var(--accent-purple)" : "var(--text-muted)",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
                    (e.currentTarget as HTMLElement).style.background = "var(--border-subtle)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }
                }}
              >
                {item.icon}
                <span style={{
                  fontSize: "12px",
                  fontFamily: "'Fira Code', monospace",
                  fontWeight: isActive ? 700 : 500,
                  letterSpacing: "0.01em",
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                  color: "inherit",
                }}>
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}