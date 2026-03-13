import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProjectSection from "./components/ProjectSection";
import SkillsSection from "./components/SkillsSection";
import WorkSection from "./components/WorkSection";

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Toggle .dark class on <html> for Tailwind dark: variants
    // Toggle .light class for our custom light overrides
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
  }, [isDark]);

  return (
      <div style={{ background: "var(--bg-primary)", minHeight: "100vh", transition: "background-color 0.3s ease" }}>
      <HeroSection />
      <WorkSection />
      <ProjectSection />
      <SkillsSection />
      <Navbar isDark={isDark} onToggleDark={() => setIsDark((d) => !d)} />
    </div>
  );
}