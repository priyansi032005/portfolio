interface Skill {
  name: string;
  icon: string;
  color: string;
}

interface SkillGroup {
  category: string;
  skills: Skill[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "<LANGUAGES/>",
    skills: [
      { name: "JavaScript", icon: "JS", color: "#f7df1e" },
      { name: "TypeScript", icon: "TS", color: "#3178c6" },
      { name: "HTML", icon: "H", color: "#e34f26" },
      { name: "CSS", icon: "C", color: "#1572b6" },
      { name: "SASS", icon: "S", color: "#cc6699" },
      { name: "Python", icon: "🐍", color: "#3776ab" },
      { name: "C++", icon: "C+", color: "#00599c" },
      { name: "Ruby", icon: "💎", color: "#cc342d" },
      { name: "PHP", icon: "🐘", color: "#777bb4" },
      { name: "Go", icon: "Go", color: "#00add8" },
      { name: "C#", icon: "C#", color: "#239120" },
      { name: "Swift", icon: "🕊", color: "#f05138" },
      { name: "Rust", icon: "⚙", color: "#dea584" },
      { name: "Kotlin", icon: "K", color: "#7f52ff" },
      { name: "SQL", icon: "🗄", color: "#336791" },
      { name: "SVG Animation", icon: "✦", color: "#ff6b6b" },
    ],
  },
  {
    category: "<FRAMEWORKS/>",
    skills: [
      { name: "React", icon: "⚛", color: "#61dafb" },
      { name: "Next.js", icon: "N", color: "#7c3aed" },
      { name: "React Native", icon: "📱", color: "#61dafb" },
      { name: "React-router-dom", icon: "↔", color: "#ca4245" },
      { name: "Redux", icon: "🔮", color: "#764abc" },
      { name: "TailwindCSS", icon: "🌊", color: "#06b6d4" },
      { name: "MUI", icon: "M", color: "#007fff" },
      { name: "Framer Motion", icon: "F", color: "#bb4af8" },
      { name: "Vite", icon: "⚡", color: "#646cff" },
      { name: "Vite PWA", icon: "⚡", color: "#646cff" },
      { name: "ExpressJs", icon: "Ex", color: "#aaaaaa" },
      { name: "Laravel", icon: "🔴", color: "#ff2d20" },
      { name: "Symfony", icon: "∞", color: "#8b8b8b" },
      { name: "Ruby on Rails", icon: "🔺", color: "#cc0000" },
      { name: "CodeIgniter", icon: "🔥", color: "#ee4323" },
      { name: "LiquidJs", icon: "</>", color: "#00b4d8" },
      { name: "TanStack Query", icon: "🔴", color: "#ff4154" },
      { name: "Motion.dev", icon: "M", color: "#ff0055" },
      { name: "Flutter", icon: "💙", color: "#02569b" },
      { name: "Angular", icon: "🔺", color: "#dd0031" },
      { name: "Vue.js", icon: "V", color: "#42b883" },
      { name: "Nuxt.js", icon: "N", color: "#00dc82" },
      { name: "Svelte", icon: "S", color: "#ff3e00" },
    ],
  },
  {
    category: "<TOOLS & TECHNOLOGIES/>",
    skills: [
      { name: "Git", icon: "🔀", color: "#f05032" },
      { name: "Github", icon: "🐙", color: "#7c3aed" },
      { name: "Docker", icon: "🐳", color: "#2496ed" },
      { name: "Postman", icon: "📮", color: "#ff6c37" },
      { name: "VSCode", icon: "💙", color: "#007acc" },
      { name: "Webpack", icon: "📦", color: "#8dd6f9" },
      { name: "Rollup", icon: "⬆", color: "#ec4a3f" },
      { name: "Parcel", icon: "📦", color: "#b87d4b" },
      { name: "Babel", icon: "B", color: "#f9dc3e" },
      { name: "ESLint", icon: "✓", color: "#4b32c3" },
      { name: "Prettier", icon: "P", color: "#f7b93e" },
      { name: "Jest", icon: "🃏", color: "#c21325" },
      { name: "Cypress", icon: "◎", color: "#7c3aed" },
      { name: "Playwright", icon: "▶", color: "#2ead33" },
      { name: "Storybook", icon: "📖", color: "#ff4785" },
    ],
  },
  {
    category: "<PLATFORMS/>",
    skills: [
      { name: "Github", icon: "🐙", color: "#7c3aed" },
      { name: "Netlify", icon: "✦", color: "#00c7b7" },
      { name: "Vercel", icon: "▲", color: "#7c3aed" },
      { name: "Ubuntu", icon: "🐧", color: "#e95420" },
      { name: "Cloudflare", icon: "☁", color: "#f38020" },
      { name: "AWS", icon: "☁", color: "#ff9900" },
      { name: "Google Cloud", icon: "☁", color: "#4285f4" },
      { name: "DigitalOcean", icon: "🌊", color: "#0080ff" },
      { name: "Railway", icon: "🚂", color: "#8b5cf6" },
      { name: "Heroku", icon: "H", color: "#430098" },
    ],
  },
  {
    category: "<SOFTWARES/>",
    skills: [
      { name: "Zed", icon: "Z", color: "#aaaaaa" },
      { name: "DataGrip", icon: "🗄", color: "#22aa75" },
      { name: "Postman", icon: "📮", color: "#ff6c37" },
      { name: "Figma", icon: "🎨", color: "#a259ff" },
      { name: "Photoshop", icon: "Ps", color: "#31a8ff" },
    ],
  },
  {
    category: "<DEVOPS/>",
    skills: [
      { name: "TRPC", icon: "◎", color: "#398ccb" },
      { name: "Github Actions (CI/CD)", icon: "⚙", color: "#2088ff" },
      { name: "Authentication (OAuth, JWT)", icon: "🔑", color: "#f6c90e" },
      { name: "Nginx", icon: "N", color: "#009639" },
      { name: "Apache", icon: "/", color: "#d22128" },
      { name: "Kubernetes", icon: "☸", color: "#326ce5" },
      { name: "Jenkins", icon: "J", color: "#d33833" },
      { name: "GitLab CI/CD", icon: "🦊", color: "#e24329" },
      { name: "Terraform", icon: "T", color: "#7b42bc" },
      { name: "Ansible", icon: "A", color: "#e00" },
      { name: "Prometheus", icon: "◉", color: "#e6522c" },
      { name: "Grafana", icon: "G", color: "#f46800" },
      { name: "Sentry", icon: "S", color: "#7c3aed" },
      { name: "New Relic", icon: "NR", color: "#1ce783" },
    ],
  },
  {
    category: "<INTEGRATIONS & APIS/>",
    skills: [
      { name: "Stripe", icon: "S", color: "#635bff" },
      { name: "Razorpay", icon: "R", color: "#3395ff" },
      { name: "Twilio", icon: "T", color: "#f22f46" },
      { name: "SendGrid", icon: "SG", color: "#1a82e2" },
      { name: "Pusher", icon: "P", color: "#8b5cf6" },
      { name: "Firebase", icon: "🔥", color: "#ffca28" },
      { name: "Supabase", icon: "⚡", color: "#3ecf8e" },
      { name: "Cloudinary", icon: "☁", color: "#3448c5" },
      { name: "GraphQL", icon: "◈", color: "#e10098" },
      { name: "REST APIs", icon: "↕", color: "#aaaaaa" },
      { name: "WebSockets", icon: "⟺", color: "#00b4d8" },
    ],
  },
];

const stackHighlights = [
  { name: "Next.Js", icon: "N", color: "#7c3aed" },
  { name: "TailwindCSS", icon: "🌊", color: "#06b6d4" },
  { name: "Postgres", icon: "🐘", color: "#336791" },
  { name: "GCP", icon: "☁", color: "#4285f4" },
  { name: "Drizzle", icon: "💧", color: "#c5f74f" },
  { name: "Zed", icon: "Z", color: "#aaaaaa" },
];

function InlineBadge({ item }: { item: typeof stackHighlights[0] }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "5px",
      background: "var(--bg-surface)",
      border: "1px solid var(--border-card)",
      borderRadius: "6px",
      padding: "3px 10px",
      fontFamily: "'Fira Code', monospace",
      fontSize: "0.82rem",
      color: "var(--text-primary)",
      verticalAlign: "middle",
      margin: "0 3px",
      whiteSpace: "nowrap",
    }}>
      <span style={{ fontSize: "0.75rem", color: item.color }}>{item.icon}</span>
      {item.name}
    </span>
  );
}

function SkillBadge({ skill }: { skill: Skill }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "7px",
        background: "var(--bg-card)",
        border: "1px solid var(--border-card)",
        borderRadius: "8px",
        padding: "8px 14px",
        fontFamily: "'Fira Code', monospace",
        fontSize: "0.82rem",
        color: "var(--text-primary)",
        cursor: "default",
        transition: "border-color 0.2s ease, transform 0.2s ease",
        whiteSpace: "nowrap",
        flexShrink: 0,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent-purple-dim)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-card)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
      }}
    >
      <span style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "18px", height: "18px",
        fontSize: "0.72rem", fontWeight: 700,
        color: skill.color,
        flexShrink: 0, lineHeight: 1,
      }}>
        {skill.icon}
      </span>
      <span style={{ color: "var(--text-primary)" }}>{skill.name}</span>
    </div>
  );
}

function SkillGroupBlock({ group }: { group: SkillGroup }) {
  return (
    <div style={{ marginBottom: "40px" }}>
      <p style={{
        fontFamily: "'Fira Code', monospace",
        fontSize: "0.85rem",
        color: "var(--text-muted)",
        letterSpacing: "0.06em",
        margin: "0 0 14px 0",
      }}>
        {group.category}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {group.skills.map((skill) => (
          <SkillBadge key={skill.name + skill.icon} skill={skill} />
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      style={{
        background: "var(--bg-primary)",           /* ← was missing variable */
        minHeight: "100vh",
        padding: "80px 0 160px",
        position: "relative",
      }}
    >
      <div
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 48px 0 100px", width: "100%" }}
        className="lg:pl-24 pl-6"
      >
        {/* Heading */}
        <div style={{ marginBottom: "40px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px", flexWrap: "wrap" }}>
            <h2 style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 700,
              color: "var(--text-primary)",        /* ← was missing variable */
              margin: 0,
              letterSpacing: "0.08em",
              textShadow: "0 0 8px rgba(168,85,247,0.4)",
            }}>
              Skills
            </h2>
            <span style={{
              fontFamily: "'Fira Code', monospace",
              fontSize: "clamp(0.85rem, 1.3vw, 1rem)",
              color: "var(--text-muted)",
            }}>
              Which I use? See below
            </span>
          </div>
        </div>

        {/* Intro paragraph */}
        <p style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
          color: "var(--text-primary)",
          lineHeight: 2,
          maxWidth: "860px",
          marginBottom: "48px",
        }}>
          My main Tech stack is{" "}
          <InlineBadge item={stackHighlights[0]} />{" "}
          framework with{" "}
          <InlineBadge item={stackHighlights[1]} />{" "}
          CSS as a styling library, for the database i use{" "}
          <InlineBadge item={stackHighlights[2]} />{" "}
          deployed on{" "}
          <InlineBadge item={stackHighlights[3]} />{" "}
          with{" "}
          <InlineBadge item={stackHighlights[4]} />{" "}
          as an ORM
          <br /><br />
          At last, but not least, i use{" "}
          <InlineBadge item={stackHighlights[5]} />{" "}
          IDE for creating awesome projects. ♡
        </p>

        {/* Divider */}
        <div style={{
          height: "1px",
          background: "linear-gradient(to right, var(--accent-purple-dim), transparent)",
          marginBottom: "48px",
          maxWidth: "800px",
        }} />

        {/* All groups */}
        <div>
          {skillGroups.map((group) => (
            <SkillGroupBlock key={group.category} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}