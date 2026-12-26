import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data/projects";

interface WorksProps {
  onSelectProject: (project: Project, triggerEl: HTMLButtonElement) => void;
}

export default function Works({ onSelectProject }: WorksProps) {
  const [ksrtc, zerofit, hobart, inkspresso] = projects;

  return (
    <section id="work" className="py-20 md:py-28 border-t border-[var(--border)]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="max-w-[52ch]">
          <h2 className="text-[1.875rem] md:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-[var(--ink)]">
            Selected work
          </h2>
          <p className="mt-3 text-base md:text-[1.0625rem] text-[var(--ink-muted)] leading-[1.6]">
            Four web and mobile interface projects. Select any piece to inspect
            the full screen and design notes.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {/* Lead showcase: KSRTC portrait mobile interface */}
          <button
            type="button"
            onClick={(e) => onSelectProject(ksrtc, e.currentTarget)}
            className="project-card w-full text-left rounded-[6px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 btn-press cursor-pointer"
          >
            <div className="lg:col-span-6 bg-[#0F0F11] border-b lg:border-b-0 lg:border-r border-[var(--border)] p-8 md:p-12 flex items-center justify-center">
              <div className="h-[380px] sm:h-[440px] flex items-center justify-center overflow-hidden rounded-[6px] border border-[var(--border)]">
                <img
                  src={ksrtc.image}
                  alt={ksrtc.alt}
                  width={ksrtc.width}
                  height={ksrtc.height}
                  className="h-full w-auto object-contain project-card-media block"
                />
              </div>
            </div>

            <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between gap-4 text-[13px] font-medium text-[var(--ink-muted)]">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>{ksrtc.sector}</span>
                    <span className="text-[var(--ink-subtle)]">{ksrtc.scope}</span>
                  </span>
                  <span className="tabular-nums">{ksrtc.format}</span>
                </div>

                <h3 className="mt-4 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {ksrtc.title}
                </h3>

                <p className="mt-3 text-base text-[var(--ink-muted)] leading-[1.6] max-w-[44ch]">
                  {ksrtc.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5 text-sm text-[var(--ink-muted)]">
                  {ksrtc.notes.map((note, idx) => (
                    <li key={idx} className="leading-[1.55]">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                <span>Inspect screen</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </div>
            </div>
          </button>

          {/* Landscape web pair: Zerofit & HobartRRJ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[zerofit, hobart].map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={(e) => onSelectProject(project, e.currentTarget)}
                className="project-card w-full text-left rounded-[6px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden flex flex-col btn-press cursor-pointer"
              >
                <div className="bg-[#0F0F11] border-b border-[var(--border)] overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.alt}
                    width={project.width}
                    height={project.height}
                    className="w-full h-full object-cover object-top project-card-media block"
                  />
                </div>

                <div className="p-6 md:p-7 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-[13px] font-medium text-[var(--ink-muted)]">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span>{project.sector}</span>
                        <span className="text-[var(--ink-subtle)]">{project.scope}</span>
                      </span>
                      <span className="tabular-nums">{project.format}</span>
                    </div>

                    <h3 className="mt-3 text-xl md:text-2xl font-medium tracking-[-0.015em] text-[var(--ink)]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-[15px] text-[var(--ink-muted)] leading-[1.6]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                    <span>Inspect screen</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Closing wide showcase: Inkspresso */}
          <button
            type="button"
            onClick={(e) => onSelectProject(inkspresso, e.currentTarget)}
            className="project-card w-full text-left rounded-[6px] border border-[var(--border)] bg-[var(--surface)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 btn-press cursor-pointer"
          >
            <div className="lg:col-span-5 p-6 md:p-10 flex flex-col justify-between gap-8 order-2 lg:order-1">
              <div>
                <div className="flex items-center justify-between gap-4 text-[13px] font-medium text-[var(--ink-muted)]">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>{inkspresso.sector}</span>
                    <span className="text-[var(--ink-subtle)]">{inkspresso.scope}</span>
                  </span>
                  <span className="tabular-nums">{inkspresso.format}</span>
                </div>

                <h3 className="mt-4 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                  {inkspresso.title}
                </h3>

                <p className="mt-3 text-base text-[var(--ink-muted)] leading-[1.6] max-w-[40ch]">
                  {inkspresso.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5 text-sm text-[var(--ink-muted)]">
                  {inkspresso.notes.map((note, idx) => (
                    <li key={idx} className="leading-[1.55]">
                      {note}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                <span>Inspect screen</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0F0F11] border-b lg:border-b-0 lg:border-l border-[var(--border)] overflow-hidden aspect-[16/10] lg:aspect-auto order-1 lg:order-2">
              <img
                src={inkspresso.image}
                alt={inkspresso.alt}
                width={inkspresso.width}
                height={inkspresso.height}
                className="w-full h-full object-cover object-center project-card-media block"
              />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
