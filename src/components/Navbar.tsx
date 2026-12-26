import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 md:h-[72px] bg-[var(--bg)] border-b border-[var(--border)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="max-w-[1200px] h-full mx-auto px-6 md:px-10 flex items-center justify-between gap-6">
        <a
          href="#top"
          onClick={() => {
            setActiveSection("");
            setMobileOpen(false);
          }}
          className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors duration-150"
        >
          Edwin Alex
        </a>

        <nav aria-label="Primary" className="hidden sm:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-2 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[var(--ink)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[var(--accent)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-sheet"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="sm:hidden w-11 h-11 -mr-2 inline-flex items-center justify-center rounded-[6px] text-[var(--ink)] hover:bg-[var(--surface)] transition-colors duration-150 btn-press"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="sm:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[var(--bg)] border-t border-[var(--border)] px-6 py-8 flex flex-col justify-between"
        >
          <nav aria-label="Mobile" className="flex flex-col border-t border-[var(--border)]">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="min-h-[56px] flex items-center justify-between border-b border-[var(--border)] text-lg font-medium text-[var(--ink)]"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-[var(--border)]">
            <a
              href="mailto:hello@edwinalex.com"
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[48px] inline-flex items-center justify-center rounded-[6px] bg-[var(--accent)] text-[var(--on-accent)] text-[15px] font-medium btn-press"
            >
              Email hello@edwinalex.com
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
