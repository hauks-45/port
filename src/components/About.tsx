const capabilities = [
  {
    area: "Product & UI Design",
    detail:
      "Web and mobile screen systems, user flows, and responsive layouts built around primary actions.",
  },
  {
    area: "Framer Development",
    detail:
      "Marketing websites and product launches translated cleanly from design specs into Framer.",
  },
  {
    area: "Visual Direction",
    detail:
      "Typography pairing, photography framing, and color structure tailored to each brand or release.",
  },
  {
    area: "Location & Schedule",
    detail: "Based in Dubai, UAE (UTC+4). Available for freelance engagements and product builds.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-[var(--border)]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <figure className="rounded-[6px] overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
              <img
                src="/profile.jpg"
                alt="Portrait of Edwin Alex wearing dark sunglasses and a brown leather jacket"
                width={928}
                height={1152}
                className="w-full aspect-[4/5] object-cover object-top block"
              />
            </figure>
            <p className="mt-3 text-[13px] text-[var(--ink-muted)]">
              Edwin Alex, Dubai, UAE
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="text-[1.875rem] md:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-[var(--ink)]">
              About
            </h2>

            <div className="mt-5 space-y-4 text-base md:text-[1.0625rem] text-[var(--ink-muted)] leading-[1.65] max-w-[58ch]">
              <p>
                I am a product and Framer designer based in Dubai. I design
                interfaces and build marketing websites for early-stage
                products, independent artists, apparel labels, and regional
                businesses.
              </p>
              <p>
                Each project starts from the content and primary visitor action,
                keeping layouts readable and navigation minimal from the first
                viewport down to the final contact step.
              </p>
            </div>

            <dl className="mt-12 border-t border-[var(--border)]">
              {capabilities.map((item) => (
                <div
                  key={item.area}
                  className="py-5 border-b border-[var(--border)] grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-4 text-[15px] font-medium text-[var(--ink)]">
                    {item.area}
                  </dt>
                  <dd className="sm:col-span-8 text-[15px] text-[var(--ink-muted)] leading-[1.55]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
