import { ShieldCheck } from "lucide-react"
import Action from "../components/Action"

const disciplines = [
  "Medicine",
  "Economics",
  "Law",
  "History",
  "Literature",
  "Physics",
  "Chemistry",
  "Mathematics",
  "Engineering",
]

const stats = [
  { value: "85%+", label: "Target groundedness", count: 85, prefix: "", suffix: "%+" },
  { value: "< 5 s", label: "Average response", count: 5, prefix: "< ", suffix: " s" },
  { value: "4", label: "File formats supported", count: 4, prefix: "", suffix: "" },
  { value: "p. N", label: "Page-level citations" },
]

export default function HeroSection({ onStartAsking, navigate }) {
  return (
    <section
      id="home"
      className="relative border-b border-border px-6 pb-14 pt-[120px] font-plex md:px-10 md:pt-[148px]"
    >
      {/* faint ruled-paper texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:100%_36px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <p className="hero-detail inline-flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            For university &amp; college students
          </p>

          <h1 className="mt-7 font-serif text-[clamp(2.4rem,5.2vw,4.1rem)] font-semibold leading-[1.08] tracking-[-0.015em]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Ask your course material.</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">
                Get answers you can{" "}
                <span className="hero-cite relative inline-block font-medium italic text-primary">
                  cite.
                  <span className="hero-underline absolute inset-x-0 -bottom-0.5 h-[3px] origin-left bg-primary/30" />
                </span>
              </span>
            </span>
          </h1>

          <p className="hero-detail mt-6 max-w-[540px] text-[17px] leading-[1.7] text-muted-foreground">
            Verity answers questions from your textbooks, lecture slides, and
            peer-reviewed literature, and shows the exact page or passage
            behind every claim. If the sources don't support an answer, it
            says so.
          </p>

          <div className="hero-detail mt-9 flex flex-wrap items-center gap-3">
            <Action onClick={onStartAsking}>Try a sample question</Action>
            <Action variant="outline" onClick={() => navigate("how-it-works")}>
              How it works
            </Action>
          </div>

          <div className="hero-detail mt-10 border-t border-border pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              Disciplines covered
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-1 gap-y-1.5 text-[13.5px] text-foreground/85">
              {disciplines.map((d, i) => (
                <li key={d}>
                  {d}
                  {i < disciplines.length - 1 && (
                    <span className="mx-1.5 text-muted-foreground/60">·</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Specimen: an answer formatted like an annotated study note */}
        <figure className="hero-paper relative">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-sm border border-border bg-secondary"
          />
          <div className="relative rounded-sm border border-border bg-card shadow-[0_20px_50px_-30px_rgba(24,40,66,0.35)]">
            <div className="flex items-center justify-between border-b border-border px-6 py-3 font-mono text-[11px] text-muted-foreground">
              <span>Study note · Human Physiology</span>
              <span>Ch. 9 · p. 114</span>
            </div>

            <div className="px-6 py-6 sm:px-8 sm:py-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
                Question
              </p>
              <p className="mt-2 font-serif text-[21px] font-medium leading-snug">
                How does the Frank–Starling law regulate cardiac output?
              </p>

              <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
                Answer
              </p>
              <p className="mt-2 font-serif text-[16.5px] leading-[1.7] text-foreground/90">
                Stroke volume rises with venous return (preload). Greater
                end-diastolic filling stretches ventricular fibres toward their
                optimal sarcomere length, increasing contractile force
                <sup className="hero-sup ml-0.5 inline-block font-mono text-[10px] text-primary">[1]</sup>
                , so the heart matches its output to the blood it receives
                <sup className="hero-sup ml-0.5 inline-block font-mono text-[10px] text-primary">[2]</sup>.
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
                  References
                </p>
                <ol className="mt-3 space-y-2.5 text-[13px] leading-snug">
                  <li className="hero-ref flex items-start gap-3">
                    <span className="font-mono text-[11px] text-primary">[1]</span>
                    <span className="flex-1">
                      <em className="font-serif not-italic">Human Physiology</em>, ch. 9,
                      p. 114
                    </span>
                    <span className="shrink-0 rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      Your upload
                    </span>
                  </li>
                  <li className="hero-ref flex items-start gap-3">
                    <span className="font-mono text-[11px] text-primary">[2]</span>
                    <span className="flex-1">
                      PubMed / NIH — review of the Frank–Starling mechanism
                    </span>
                    <span className="shrink-0 rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      Peer-reviewed
                    </span>
                  </li>
                </ol>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border bg-secondary/50 px-6 py-3 text-[12px]">
              <span className="hero-verified flex items-center gap-2 text-primary">
                <ShieldCheck size={14} />
                Grounded · 2 sources verified
              </span>
              <button
                type="button"
                onClick={onStartAsking}
                className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                Ask your own
              </button>
            </div>
          </div>
          <figcaption className="mt-8 font-mono text-[11px] text-muted-foreground">
            Fig. 1 — Every answer carries numbered references to its sources.
          </figcaption>
        </figure>
      </div>

      <dl className="hero-detail relative mx-auto mt-16 grid w-full max-w-[1280px] grid-cols-2 border-y border-border md:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-5 py-5 ${i % 2 ? "border-l border-border" : ""} ${
              i > 0 ? "md:border-l md:border-border" : ""
            } ${i > 1 ? "border-t border-border md:border-t-0" : ""}`}
          >
            <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              {stat.label}
            </dt>
            <dd
              aria-label={stat.value}
              data-count={stat.count}
              data-prefix={stat.prefix}
              data-suffix={stat.suffix}
              className="mt-2 font-serif text-[30px] font-semibold leading-none tabular-nums"
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
