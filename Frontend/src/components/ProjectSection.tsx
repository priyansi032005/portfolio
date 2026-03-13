interface Project {
  id: number;
  title: string;
  description: string;
  image: string | null;
  imageBg: string;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
  badge?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Edgenius",
    description: "Minecraft servers hosting platform with seamless deployment and monitoring.",
    image: null,
    imageBg: "linear-gradient(135deg, #1a0a00 0%, #2d1200 50%, #1a0800 100%)",
    tech: ["React", "TailwindCSS", "Node", "Python", "postgres"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    id: 2,
    title: "CureNest",
    description: "Discord anti-crash bot with real-time server protection and logging.",
    image: null,
    imageBg: "linear-gradient(135deg, #001a00 0%, #003300 50%, #001200 100%)",
    tech: ["React", "Express", "Discord.js", "Node.js", "postgres"],
    liveUrl: "#",
    badge: "Open Source",
  },
  {
    id: 3,
    title: "Repobot",
    description: "Get instant answers to your kahoot quiz with AI-powered suggestions.",
    image: null,
    imageBg: "linear-gradient(135deg, #1a0050 0%, #3d0099 50%, #5500cc 100%)",
    tech: ["CSS", "Express", "Node.js", "postgres"],
    liveUrl: "#",
  },
  {
    id: 4,
    title: "PortfolioX",
    description: "A blazing-fast developer portfolio builder with drag & drop support.",
    image: null,
    imageBg: "linear-gradient(135deg, #001133 0%, #002266 50%, #003399 100%)",
    tech: ["React", "TypeScript", "Vite", "TailwindCSS"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    id: 5,
    title: "DevMetrics",
    description: "Track your GitHub stats, commit streaks and coding activity in one place.",
    image: null,
    imageBg: "linear-gradient(135deg, #0d001a 0%, #1a0033 50%, #2d0052 100%)",
    tech: ["Next.js", "GraphQL", "Prisma", "postgres"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    id: 6,
    title: "ShipFast API",
    description: "Boilerplate REST API with auth, rate-limiting and swagger docs baked in.",
    image: null,
    imageBg: "linear-gradient(135deg, #001a0d 0%, #003319 50%, #004d26 100%)",
    tech: ["Node.js", "Express", "JWT", "Redis"],
    liveUrl: "#",
    codeUrl: "#",
    badge: "New",
  },
];

function ActionBtn({ href, label, arrow = "<~>" }: { href?: string; label: string; arrow?: string }) {
  return (
    <a
      href={href ?? "#"}
      target="_blank"
      rel="noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        fontFamily: "'Fira Code', monospace",
        fontSize: "0.8rem",
        color: "var(--text-primary)",              /* ← was #ffffff */
        border: "1px solid var(--accent-purple-dim)",
        padding: "8px 18px",
        textDecoration: "none",
        letterSpacing: "0.03em",
        transition: "all 0.22s ease",
        whiteSpace: "nowrap",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = "rgba(168,85,247,0.14)";
        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent-purple)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 16px rgba(168,85,247,0.2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = "transparent";
        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent-purple-dim)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      {label} <span style={{ color: "var(--accent-purple)" }}>{arrow}</span>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        border: "1px solid var(--border-card)",    /* ← was rgba(255,255,255,0.1) */
        background: "var(--bg-card)",              /* ← was #161616 */
        transition: "border-color 0.25s ease, transform 0.25s ease",
        cursor: "default",
        height: "100%",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent-purple-dim)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-card)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      {/* Image / preview */}
      <div style={{
        width: "100%",
        aspectRatio: "16/9",
        background: project.image ? "transparent" : project.imageBg,
        position: "relative",
        overflow: "hidden",
        flexShrink: 0,
      }}>
        {project.image ? (
          <img src={project.image} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{
            width: "100%", height: "100%",
            display: "flex", alignItems: "center", justifyContent: "center",
            background: project.imageBg,
          }}>
            <span style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "1.6rem",
              fontWeight: 700,
              color: "rgba(255,255,255,0.12)",
              letterSpacing: "0.06em",
              userSelect: "none",
            }}>
              {project.title}
            </span>
          </div>
        )}

        {project.badge && (
          <div style={{
            position: "absolute", top: "12px", right: "12px",
            background: "var(--accent-purple)",    /* ← was #a855f7 */
            color: "#fff",
            fontFamily: "'Fira Code', monospace",
            fontSize: "0.65rem", fontWeight: 600,
            letterSpacing: "0.08em", textTransform: "uppercase",
            padding: "3px 10px", borderRadius: "9999px",
          }}>
            {project.badge}
          </div>
        )}
      </div>

      {/* Tech stack row */}
      <div style={{
        borderTop: "1px solid var(--border-subtle)",   /* ← was rgba(255,255,255,0.07) */
        borderBottom: "1px solid var(--border-subtle)",
        padding: "8px 16px",
        display: "flex", flexWrap: "wrap", gap: "6px",
      }}>
        {project.tech.map((t) => (
          <span key={t} style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: "0.72rem",
            color: "var(--text-muted)",            /* ← was rgba(255,255,255,0.38) */
            letterSpacing: "0.02em",
          }}>
            {t}
          </span>
        ))}
      </div>

      {/* Info */}
      <div style={{ padding: "20px 20px 24px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
        <h3 style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: "1.3rem", fontWeight: 700,
          color: "var(--text-primary)",            /* ← was #ffffff */
          margin: 0, lineHeight: 1.2,
        }}>
          {project.title}
        </h3>

        <p style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: "0.8rem",
          color: "var(--text-secondary)",          /* ← was rgba(255,255,255,0.45) */
          lineHeight: 1.65, margin: 0, flex: 1,
        }}>
          {project.description}
        </p>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
          {project.liveUrl && <ActionBtn href={project.liveUrl} label="Live" arrow="<~>" />}
          {project.codeUrl && <ActionBtn href={project.codeUrl} label="Cached" arrow=">" />}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        background: "var(--bg-primary)",           /* ← was #111111 */
        minHeight: "100vh",
        padding: "80px 0 120px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 48px 0 100px", width: "100%" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", flex: 1 }}>
            <h2 style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
              fontWeight: 700,
              color: "var(--text-primary)",        /* ← was #ffffff */
              margin: 0, whiteSpace: "nowrap",
            }}>
              <span style={{ color: "var(--accent-purple)" }}>#</span>projects
            </h2>
            <div style={{
              flex: 1, height: "1px",
              background: "linear-gradient(to right, var(--accent-purple-dim), transparent)",
              maxWidth: "600px",
            }} />
          </div>

          <a
            href="#"
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "0.85rem",
              color: "var(--text-muted)",          /* ← was rgba(255,255,255,0.45) */
              textDecoration: "none",
              display: "flex", alignItems: "center", gap: "8px",
              transition: "color 0.2s",
              whiteSpace: "nowrap", marginLeft: "24px",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent-purple)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")}
          >
            View all <span style={{ color: "var(--accent-purple)", letterSpacing: "-0.05em" }}>~~~&gt;</span>
          </a>
        </div>

        {/* Grid */}
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}
          className="projects-grid"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .projects-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .projects-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}