import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { Project } from "../data/projects";

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
  onStep: (direction: -1 | 1) => void;
}

export default function CaseStudyDrawer({
  project,
  onClose,
  onStep,
}: CaseStudyDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onStep(-1);
      } else if (event.key === "ArrowRight") {
        onStep(1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onStep]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Dimming scrim */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.12 : 0.22, ease: [0.23, 1, 0.32, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75"
          />

          {/* Slide-over panel */}
          <motion.div
            key="drawer-panel"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0.85, transform: "translateX(100%)" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: "translateX(0%)" }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0.85, transform: "translateX(100%)" }
            }
            transition={{
              duration: shouldReduceMotion ? 0.12 : 0.32,
              ease: [0.32, 0.72, 0, 1],
            }}
            className="relative z-10 w-full max-w-[720px] h-full bg-[var(--surface)] border-l border-[var(--border)] flex flex-col overflow-hidden"
          >
            {/* Header controls */}
            <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between gap-4 bg-[var(--surface)]">
              <div className="min-w-0">
                <h2
                  id="case-study-title"
                  className="text-lg font-medium tracking-[-0.015em] text-[var(--ink)] truncate"
                >
                  {project.title}
                </h2>
                <p className="text-[13px] text-[var(--ink-muted)] truncate flex items-center gap-2.5">
                  <span>{project.sector}</span>
                  <span className="text-[var(--ink-subtle)]">{project.scope}</span>
                </p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => onStep(-1)}
                  aria-label="Previous project"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-elevated)] btn-press cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onStep(1)}
                  aria-label="Next project"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-[6px] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-elevated)] btn-press cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-[6px] border border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-elevated)] btn-press cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable case content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
              <div className="rounded-[6px] border border-[var(--border)] bg-[var(--bg)] p-4 md:p-6 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  className="max-h-[58vh] w-auto max-w-full object-contain rounded-[4px] block"
                />
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-y border-[var(--border)] py-5 text-[13px]">
                <div>
                  <dt className="text-[var(--ink-subtle)]">Format</dt>
                  <dd className="mt-1 font-medium text-[var(--ink)]">{project.format}</dd>
                </div>
                <div>
                  <dt className="text-[var(--ink-subtle)]">Deliverable</dt>
                  <dd className="mt-1 font-medium text-[var(--ink)]">{project.scope}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[var(--ink-subtle)]">Resolution</dt>
                  <dd className="mt-1 font-medium text-[var(--ink)] tabular-nums">
                    {project.width} × {project.height}
                  </dd>
                </div>
              </dl>

              <div className="space-y-4">
                <h3 className="text-base font-medium text-[var(--ink)]">Overview</h3>
                <p className="text-[15px] text-[var(--ink-muted)] leading-[1.65] max-w-[58ch]">
                  {project.summary}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-medium text-[var(--ink)]">Design decisions</h3>
                <ul className="space-y-3 text-[15px] text-[var(--ink-muted)] leading-[1.6]">
                  {project.notes.map((note, idx) => (
                    <li
                      key={idx}
                      className="pl-4 border-l border-[var(--border-strong)]"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[13px] text-[var(--ink-muted)]">
                  {project.statusNote}
                </p>
                <a
                  href={`mailto:hello@edwinalex.com?subject=${encodeURIComponent(
                    `Inquiry regarding ${project.title}`
                  )}`}
                  className="min-h-[44px] px-4 rounded-[6px] bg-[var(--accent)] text-[var(--on-accent)] text-sm font-medium inline-flex items-center justify-center flex-shrink-0 btn-press"
                >
                  Request walkthrough
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
