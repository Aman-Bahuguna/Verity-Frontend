const principles = [
  {
    title: "Cite, or abstain.",
    text: "Every claim links to a page, slide, or published passage. When the evidence is not there, Verity says so instead of guessing.",
  },
  {
    title: "Your material stays yours.",
    text: "Uploaded files, study cards, and embeddings are isolated to your account and never shared across users.",
  },
  {
    title: "Plain language, rigorous sources.",
    text: "Explanations are written to be understood; the sources behind them are held to scholarly standards.",
  },
  {
    title: "The thinking stays with you.",
    text: "Verity points you to the evidence. Reading it, weighing it, and forming a view remain your work.",
  },
]

const numerals = ["i", "ii", "iii", "iv"]

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="border-b border-border bg-secondary/40 px-6 py-20 font-plex text-foreground md:px-10 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2
            data-reveal="true"
            className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.015em]"
          >
            An answer is only as good as its{" "}
            <span className="inline-block pb-1 font-medium italic leading-[1.1] text-primary">
              source.
            </span>
          </h2>

          <blockquote
            data-reveal="true"
            className="relative mt-8 max-w-[52ch] pl-7"
          >
            {/* Scroll-drawn archival margin bracket SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 12 120"
              preserveAspectRatio="none"
              fill="none"
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-3 text-primary"
            >
              <path
                d="M 10 2 L 2 2 L 2 118 L 10 118"
                stroke="currentColor"
                strokeOpacity="0.65"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="140"
                strokeDashoffset="0"
                className="abstract-svg-rule"
              />
            </svg>

            <p className="font-serif text-[18px] leading-[1.7] text-foreground/85">
              The answer in front of you should be backed by a real page in a
              real document, and you should be able to see that at a glance.
              Good study tools do not do the thinking for you; they give your
              curiosity somewhere trustworthy to go.
            </p>
          </blockquote>
        </div>

        <ol className="border-t border-border">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="principle-item grid grid-cols-[2.25rem_1fr] gap-4 border-b border-border py-5"
            >
              <span className="pt-1 font-mono text-[13px] text-primary">{numerals[i]}.</span>
              <div>
                <h3 className="font-serif text-[20px] font-semibold text-foreground">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.7] text-muted-foreground">
                  {p.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
