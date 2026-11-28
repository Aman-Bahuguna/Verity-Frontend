import Eyebrow from "../components/Eyebrow"
import { features } from "../constants"

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="dark border-b border-border bg-background px-6 py-24 font-plex text-foreground md:px-10 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <Eyebrow className="text-accent">
              Why Verity
            </Eyebrow>
            <h2
              data-reveal="true"
              className="mt-6 font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
            >
              Less searching.{" "}
              <span className="font-medium italic text-accent">More understanding.</span>
            </h2>
          </div>
          <p
            data-reveal="true"
            className="max-w-[460px] text-[16px] leading-[1.75] text-muted-foreground"
          >
            Built for trustworthy academic answers. Not the whole internet —
            just the scholarship and course material that matter to your
            subject.
          </p>
        </div>

        <ol
          className="mt-14 grid border-l border-t border-border md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <li
              key={feature.title}
              className="feature-cell group relative border-b border-r border-border p-7 transition-colors duration-300 hover:bg-card/60 lg:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <p className="flex items-baseline gap-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted-foreground">
                                <span className="truncate">{feature.label}</span>
              </p>
              <h3 className="mt-6 font-serif text-[22px] font-semibold leading-snug">
                {feature.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.75] text-muted-foreground">
                {feature.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
