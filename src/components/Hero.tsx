import { ArrowDownRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="pt-28 pb-16 md:pt-32 md:pb-24 min-h-[calc(100svh-16px)] flex items-center"
    >
      <div className="max-w-[1200px] w-full mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <h1 className="hero-reveal text-[2.5rem] sm:text-5xl lg:text-[3.375rem] font-semibold tracking-[-0.035em] leading-[1.03] text-[var(--ink)] text-balance">
              Edwin Alex designs websites and digital products.
            </h1>

            <p className="hero-reveal-delay-1 mt-5 text-base md:text-[1.0625rem] text-[var(--ink-muted)] leading-[1.6] max-w-[42ch]">
              Product designer and Framer builder in Dubai. Recent work across
              transit booking, apparel, music, and commercial print.
            </p>

            <div className="hero-reveal-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="min-h-[44px] px-5 rounded-[6px] bg-[var(--accent)] text-[var(--on-accent)] text-[15px] font-medium inline-flex items-center gap-2 hover:brightness-105 btn-press"
              >
                <span>See the work</span>
                <ArrowDownRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href="mailto:hello@edwinalex.com"
                className="min-h-[44px] px-5 rounded-[6px] border border-[var(--border-strong)] bg-transparent text-[var(--ink)] text-[15px] font-medium inline-flex items-center hover:bg-[var(--surface)] btn-press"
              >
                hello@edwinalex.com
              </a>
            </div>

            <dl className="hero-reveal-delay-2 mt-10 pt-5 border-t border-[var(--border)] grid grid-cols-2 gap-4 text-[13px]">
              <div>
                <dt className="text-[var(--ink-subtle)]">Location</dt>
                <dd className="mt-0.5 font-medium text-[var(--ink)]">Dubai, UAE</dd>
              </div>
              <div>
                <dt className="text-[var(--ink-subtle)]">Focus</dt>
                <dd className="mt-0.5 font-medium text-[var(--ink)]">Product UI &amp; Framer</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 hero-reveal-delay-1">
            <figure className="rounded-[6px] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
              <img
                src="/hero-bg.png"
                alt="Edwin Alex seated at a wooden desk in warm sunlight wearing headphones with a laptop"
                width={2752}
                height={1536}
                fetchPriority="high"
                className="w-full aspect-[16/10] lg:aspect-[16/10] object-cover object-[center_22%] block"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
