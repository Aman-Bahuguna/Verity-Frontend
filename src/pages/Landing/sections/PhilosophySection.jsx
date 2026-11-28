import Eyebrow from "../components/Eyebrow"

const principles = [
  {
    title: "Cite, or abstain.",
    text: "Every claim links to a page, slide, or published passage. When the evidence isn't there, Verity says so instead of guessing.",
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
      className="bg-terracotta px-6 py-24 font-plex text-[#f3f6fb] md:px-10 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Eyebrow className="text-[#f3f6fb]/80">
            Our principles
          </Eyebrow>
          <h2
            data-reveal="true"
            className="mt-6 font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
          >
            An answer is only as good as its{" "}
            <span className="font-medium italic text-[#c7d8f1]">source.</span>
          </h2>

          <div
            data-reveal="true"
            className="relative mt-10 max-w-[520px] pl-6"
          >
            <span
              aria-hidden="true"
              className="abstract-rule absolute inset-y-0 left-0 w-[2px] origin-top bg-[#c7d8f1]/60"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#c7d8f1]">
              Abstract
            </p>
            <p className="mt-3 font-serif text-[18px] leading-[1.7] text-[#f3f6fb]/90">
              The answer in front of you should be backed by a real page in a
              real document, and you should be able to see that at a glance.
              Good study tools don't do the thinking for you; they give your
              curiosity somewhere trustworthy to go.
            </p>
          </div>
        </div>

        <ol className="border-t border-[#f3f6fb]/20">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="principle-item grid grid-cols-[2.5rem_1fr] gap-4 border-b border-[#f3f6fb]/20 py-6"
            >
              <span className="pt-1 font-mono text-[13px] text-[#c7d8f1]">{numerals[i]}.</span>
              <div>
                <h3 className="font-serif text-[21px] font-semibold">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-[#f3f6fb]/80">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
