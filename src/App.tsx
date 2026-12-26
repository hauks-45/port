import { useState, useRef, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Works from "./components/Works";
import About from "./components/About";
import Footer from "./components/Footer";
import CaseStudyDrawer from "./components/CaseStudyDrawer";
import { projects, type Project } from "./data/projects";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectProject = useCallback(
    (project: Project, triggerEl: HTMLButtonElement) => {
      lastTriggerRef.current = triggerEl;
      setSelectedProject(project);
    },
    []
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const handleStepProject = useCallback(
    (direction: -1 | 1) => {
      if (!selectedProject) return;
      const currentIdx = projects.findIndex((p) => p.id === selectedProject.id);
      if (currentIdx === -1) return;
      const nextIdx = (currentIdx + direction + projects.length) % projects.length;
      setSelectedProject(projects[nextIdx]);
    },
    [selectedProject]
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Works onSelectProject={handleSelectProject} />
        <About />
      </main>
      <Footer />
      <CaseStudyDrawer
        project={selectedProject}
        onClose={handleCloseDrawer}
        onStep={handleStepProject}
      />
    </div>
  );
}
