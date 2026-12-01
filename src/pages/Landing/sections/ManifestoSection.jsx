import { useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { manifestoPrinciples } from "../constants"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const MANIFESTO_QUOTE =
  "Good study tools do not do the thinking for you; they give your curiosity somewhere trustworthy to go."

export default function ManifestoSection() {
  const sectionRef = useRef(null)
  const words = MANIFESTO_QUOTE.split(" ")

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Scrubbed word-by-word illumination
        gsap.fromTo(
          ".manifesto-word",
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: ".manifesto-quote-wrap",
              start: "top 80%",
              end: "bottom 52%",
              scrub: 0.4,
            },
          },
        )

        // HyperFrames Nudge Curve (§7): 10% ramp-in / 65% linear burst / 25% power4.out tail
        const rows = gsap.utils.toArray(".manifesto-row")
        const startX = window.innerWidth < 640 ? 22 : 48
        rows.forEach((row, index) => {
          gsap.set(row, { x: startX, opacity: 0 })
          const tl = gsap.timeline({
            delay: index * 0.07,
            scrollTrigger: {
              trigger: ".manifesto-list",
              start: "top 84%",
              once: true,
            },
          })
          tl.to(row, {
            x: startX * 0.9,
            opacity: 0.4,
            duration: 0.08,
            ease: "power3.in",
          })
            .to(row, {
              x: startX * 0.25,
              opacity: 1,
              duration: 0.07,
              ease: "none",
            })
            .to(row, {
              x: 0,
              duration: 0.25,
              ease: "power4.out",
            })
        })
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="scroll-mt-20 overflow-x-clip border-b border-[var(--v-border)] bg-[var(--v-invert-bg)] py-16 text-[var(--v-invert-ink)] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left: Scrubbed Editorial Statement */}
          <div className="manifesto-quote-wrap">
            <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--v-signal)]">
              Epistemic Principles
            </span>
            <h2 className="mt-4 font-editorial text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.08] tracking-[-0.02em] sm:mt-5 sm:leading-[1.06]">
              {words.map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  className="manifesto-word mr-[0.26em] inline-block"
                >
                  {word}
                </span>
              ))}
            </h2>
            <p className="mt-6 max-w-[44ch] text-[14.5px] leading-[1.7] text-[var(--v-invert-muted)] sm:mt-8 sm:text-[15px]">
              An answer in front of you should be backed by a real page in a real
              document, inspectable at a glance.
            </p>
          </div>

          {/* Right: 4 Architectural Rules */}
          <ol className="manifesto-list border-t border-white/12">
            {manifestoPrinciples.map((item) => (
              <li
                key={item.num}
                className="manifesto-row grid grid-cols-[2.25rem_1fr] gap-3 border-b border-white/12 py-5 sm:grid-cols-[2.75rem_1fr] sm:gap-4 sm:py-6"
              >
                <span className="pt-1 font-jetbrains text-[12px] font-semibold text-[var(--v-signal)]">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-editorial text-[23px] leading-snug text-white sm:text-[25px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.66] text-[var(--v-invert-muted)] sm:mt-2 sm:text-[14.5px]">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
