// WorkSection.tsx

interface WorkExperience {
  id: number;
  role: string;
  company: string;
  type: string;
  startDate: string;
  endDate: string;
  duration: string;
  location: string;
  locationType: string;
  skills: string[];
  logoText: string;
  logoColor: string;
  logoTextColor: string;
}

const experiences: WorkExperience[] = [
  {
    id: 1,
    role: "Backend and DevOps Engineer",
    company: "Verum Software Tools BV",
    type: "Internship",
    startDate: "Jan 2026",
    endDate: "Present",
    duration: "2 mos",
    location: "Helmond, North Brabant, Netherlands",
    locationType: "Remote",
    skills: [
      "Django REST Framework",
      "Continuous Integration and Continuous Delivery (CI/CD)",
      "Docker",
      "Kubernetes",
    ],
    logoText: "verum.",
    logoColor: "#1a1a2e",
    logoTextColor: "#ffffff",
  },
  {
    id: 2,
    role: "Software Developer Intern",
    company: "Odoo",
    type: "Full-time",
    startDate: "Jun 2025",
    endDate: "Aug 2025",
    duration: "3 mos",
    location: "Gandhinagar, Gujarat, India",
    locationType: "On-site",
    skills: ["OWL", "PostgreSQL", "Python", "XML", "JavaScript", "REST APIs"],
    logoText: "O",
    logoColor: "#714b67",
    logoTextColor: "#ffffff",
  },
  {
    id: 3,
    role: "MERN Stack Web Development",
    company: "Webmigrates Technologies LLP",
    type: "Internship",
    startDate: "May 2024",
    endDate: "Jun 2024",
    duration: "2 mos",
    location: "Surat, Gujarat, India",
    locationType: "On-site",
    skills: ["MongoDB", "Node.js", "React", "Express.js"],
    logoText: "WM",
    logoColor: "#f97316",
    logoTextColor: "#ffffff",
  },
];

// ── Skill row at the bottom of each card entry ──
function SkillLine({ skills }: { skills: string[] }) {
  const visible = skills.slice(0, 2);
  const extra = skills.length - visible.length;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginTop: "14px",
        paddingTop: "14px",
        borderTop: "1px solid var(--border-subtle)",
      }}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--text-muted)"
        strokeWidth="1.5"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
      <span
        style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: "0.78rem",
          color: "var(--text-secondary)",
          lineHeight: 1.4,
        }}
      >
        <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
          {visible.join(", ")}
        </strong>
        {extra > 0 && (
          <span style={{ color: "var(--text-muted)" }}>
            {" "}and +{extra} skill{extra > 1 ? "s" : ""}
          </span>
        )}
      </span>
    </div>
  );
}

// ── Single experience row ──
function ExperienceCard({
  exp,
  isLast,
}: {
  exp: WorkExperience;
  isLast: boolean;
}) {
  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          display: "flex",
          gap: "20px",
          padding: "28px 0",
          borderBottom: isLast ? "none" : "1px solid var(--border-subtle)",
        }}
      >
        {/* Logo */}
        <div style={{ flexShrink: 0, paddingTop: "2px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "10px",
              background: exp.logoColor,
              border: "1px solid var(--border-card)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Fira Code', monospace",
              fontSize: exp.logoText.length > 2 ? "0.6rem" : "0.9rem",
              fontWeight: 700,
              color: exp.logoTextColor,
              letterSpacing: exp.logoText.length > 3 ? "-0.03em" : "0",
              overflow: "hidden",
            }}
          >
            {exp.logoText}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
              fontWeight: 700,
              color: "var(--text-primary)",
              margin: "0 0 4px 0",
              lineHeight: 1.3,
            }}
          >
            {exp.role}
          </h3>

          <p
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "0.83rem",
              color: "var(--text-secondary)",
              margin: "0 0 4px 0",
            }}
          >
            {exp.company}
            <span style={{ color: "var(--text-muted)" }}> · </span>
            {exp.type}
          </p>

          <p
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "0.78rem",
              color: "var(--text-muted)",
              margin: "0 0 4px 0",
            }}
          >
            {exp.startDate} – {exp.endDate}
            <span style={{ color: "var(--border-card)" }}> · </span>
            {exp.duration}
          </p>

          <p
            style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "0.78rem",
              color: "var(--text-muted)",
              margin: 0,
            }}
          >
            {exp.location}
            <span style={{ color: "var(--border-card)" }}> · </span>
            {exp.locationType}
          </p>

          <SkillLine skills={exp.skills} />
        </div>
      </div>
    </div>
  );
}

// ── Main exported section ──
export default function WorkSection() {
  return (
    <section
      id="works"
      style={{
        background: "var(--bg-primary)",
        minHeight: "60vh",
        padding: "80px 0 100px",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 48px 0 100px",
          width: "100%",
        }}
        className="lg:pl-24 pl-6"
      >
        {/* Section header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "48px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              flex: 1,
            }}
          >
            <h2
              style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                fontWeight: 700,
                color: "var(--text-primary)",
                margin: 0,
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ color: "var(--accent-purple)" }}>#</span>work
            </h2>
            <div
              style={{
                flex: 1,
                height: "1px",
                background:
                  "linear-gradient(to right, var(--accent-purple-dim), transparent)",
                maxWidth: "600px",
              }}
            />
          </div>
        </div>

        {/* Experience card container */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-card)",
            borderRadius: "12px",
            padding: "0 28px",
            maxWidth: "860px",
            transition: "border-color 0.25s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor =
              "var(--accent-purple-dim)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor =
              "var(--border-card)";
          }}
        >
          {experiences.map((exp, idx) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              isLast={idx === experiences.length - 1}
            />
          ))}
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
            marginTop: "36px",
            maxWidth: "860px",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Companies", value: `${experiences.length}` },
            { label: "Countries", value: "2" },
            { label: "Total Experience", value: "7 mos" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2px",
                padding: "14px 24px",
                border: "1px solid var(--border-card)",
                flex: 1,
                minWidth: "120px",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "var(--accent-purple-dim)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.borderColor =
                  "var(--border-card)")
              }
            >
              <span
                style={{
                  fontFamily: "'Fira Code', monospace",
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  color: "var(--accent-purple)",
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontFamily: "'Fira Code', monospace",
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.04em",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}