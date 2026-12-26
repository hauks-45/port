import { useState, useEffect } from "react";
import { Check, Copy, Mail } from "lucide-react";

const CONTACT_EMAIL = "hello@edwinalex.com";

export default function Footer() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <footer
      id="contact"
      className="pt-20 pb-12 md:pt-28 md:pb-14 border-t border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="max-w-[54ch]">
          <h2 className="text-[1.875rem] md:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-[var(--ink)]">
            Work together
          </h2>
          <p className="mt-4 text-base md:text-[1.0625rem] text-[var(--ink-muted)] leading-[1.6]">
            Send a brief note with your project scope and timeline to start a
            conversation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="min-h-[44px] px-5 rounded-[6px] bg-[var(--accent)] text-[var(--on-accent)] text-[15px] font-medium inline-flex items-center gap-2 hover:brightness-105 btn-press"
            >
              <Mail className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>Email {CONTACT_EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[44px] px-5 rounded-[6px] border border-[var(--border-strong)] bg-transparent text-[var(--ink)] text-[15px] font-medium inline-flex items-center gap-2 hover:bg-[var(--surface)] btn-press cursor-pointer"
            >
              {copyState === "copied" ? (
                <>
                  <Check className="w-4 h-4 text-[var(--accent)]" strokeWidth={2} aria-hidden="true" />
                  <span>Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <p role="status" aria-live="polite" className="mt-3 text-[13px] text-[var(--ink-muted)] min-h-[20px]">
            {copyState === "copied" && `${CONTACT_EMAIL} copied to clipboard.`}
            {copyState === "failed" && `Copy failed. Use ${CONTACT_EMAIL} directly.`}
          </p>
        </div>

        <div className="mt-20 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[var(--ink-muted)]">
          <p>© 2026 Edwin Alex, Dubai, UAE</p>

          <nav aria-label="Footer" className="flex items-center gap-6">
            <a href="#top" className="hover:text-[var(--ink)] transition-colors duration-150">
              Top
            </a>
            <a href="#work" className="hover:text-[var(--ink)] transition-colors duration-150">
              Work
            </a>
            <a href="#about" className="hover:text-[var(--ink)] transition-colors duration-150">
              About
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
