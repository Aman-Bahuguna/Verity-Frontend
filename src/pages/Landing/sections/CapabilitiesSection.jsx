import { useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  Highlight,
  HighlightItem,
} from "@animate-ui/react/primitives/effects/highlight"
import { spring as motionSpring } from "@animate-ui/react/utils/motion"
import {
  Lock,
  MessageSquare,
  RotateCw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react"
import { disciplines } from "../constants"

gsap.registerPlugin(useGSAP, ScrollTrigger)

function InteractiveStudyCard() {
  const [flipped, setFlipped] = useState(false)
  const reduce = useReducedMotion()

  return (
    <div className="mt-5 perspective-1000">
      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        aria-pressed={flipped}
        className="w-full text-left focus-visible:outline-2 focus-visible:outline-[var(--v-cobalt)]"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 260, damping: 24 }
          }
          className="relative grid min-h-[164px] w-full preserve-3d [grid-template-areas:'card']"
        >
          {/* Front */}
          <div className="backface-hidden flex flex-col justify-between gap-3 rounded-xl border border-[var(--v-border-strong)] bg-[var(--v-bg)] p-4 [grid-area:card]">
            <div className="flex flex-wrap items-center justify-between gap-2 font-jetbrains text-[10px] text-[var(--v-muted)] sm:text-[10.5px]">
              <span>CARD 04 · THERMAL_PHYSICS.MD</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--v-cobalt)]">
                <RotateCw size={12} />
                Flip card
              </span>
            </div>
            <p className="font-editorial text-[20px] leading-snug text-[var(--v-ink)] sm:text-[21px]">
              Why does Boltzmann entropy increase in an isolated system?
            </p>
            <span className="font-jetbrains text-[10px] text-[var(--v-muted)] sm:text-[10.5px]">
              Cached in MongoDB · 0 quota used on revisit
            </span>
          </div>

          {/* Back */}
          <div className="backface-hidden rotate-y-180 flex flex-col justify-between gap-3 rounded-xl border border-[var(--v-cobalt)]/45 bg-[var(--v-surface)] p-4 [grid-area:card]">
            <div className="flex flex-wrap items-center justify-between gap-2 font-jetbrains text-[10px] text-[var(--v-cobalt)] sm:text-[10.5px]">
              <span>VERIFIED ANSWER · SLIDE 62</span>
              <span className="inline-flex items-center gap-1.5">
                <RotateCw size={12} />
                Question
              </span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[var(--v-ink)] sm:text-[14px]">
              Spontaneous processes evolve toward macrostates with higher
              microstate multiplicity W (S = k_B ln W), ensuring dS &gt;= 0.
            </p>
            <span className="font-jetbrains text-[10px] text-[var(--v-emerald)] sm:text-[10.5px]">
              Provenance: Thermal Physics · Ch. 4, p. 62
            </span>
          </div>
        </motion.div>
      </button>
    </div>
  )
}

export default function CapabilitiesSection() {
  const sectionRef = useRef(null)
  const [activeDiscipline, setActiveDiscipline] = useState(disciplines[0].name)
  const reduce = useReducedMotion()

  const currentDisc =
    disciplines.find((d) => d.name === activeDiscipline) || disciplines[0]

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".bento-cell", { opacity: 0, y: 26 })
        ScrollTrigger.batch(".bento-cell", {
          start: "top 86%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              overwrite: true,
            }),
        })
      })
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="scroll-mt-20 border-b border-[var(--v-border)] bg-[var(--v-bg)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 pb-8 sm:gap-6 sm:pb-12 lg:flex-row lg:items-end">
          <div>
            <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--v-signal)]">
              The Observatory Architecture
            </span>
            <h2 className="mt-2.5 font-editorial text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.02em] text-[var(--v-ink)] sm:mt-3">
              Built for serious coursework,
              <br className="hidden sm:inline" /> not casual guesswork.
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14.5px] leading-[1.68] text-[var(--v-muted)]">
            Every surface in Verity is engineered around provenance, academic
            breadth, and zero-leakage privacy.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Cell 1 (7-col): Study Cards + Markdown Indexing */}
          <div className="bento-cell flex flex-col justify-between rounded-2xl border border-[var(--v-border-strong)] bg-[var(--v-elevated)] p-5 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--v-cobalt)]">
                  Token-Optimized .MD Indexing
                </span>
                <span className="rounded-full border border-[var(--v-border)] bg-[var(--v-surface)] px-2.5 py-0.5 font-jetbrains text-[10px] text-[var(--v-muted)] sm:text-[10.5px]">
                  PDF · PPTX · DOCX · TXT
                </span>
              </div>
              <h3 className="mt-3 font-editorial text-[25px] leading-[1.12] text-[var(--v-ink)] sm:text-[28px]">
                Your syllabus, distilled into instant study cards.
              </h3>
              <p className="mt-2.5 max-w-[54ch] text-[14.5px] leading-[1.68] text-[var(--v-muted)]">
                Verity converts uploaded slides and textbooks into clean,
                page-anchored Markdown, maps chapter topics, and caches Q&amp;A
                cards so revisiting any unit is instantaneous.
              </p>
            </div>

            <InteractiveStudyCard />
          </div>

          {/* Cell 2 (5-col): 9-Discipline Interactive Router */}
          <div className="bento-cell flex flex-col justify-between rounded-2xl border border-[var(--v-border-strong)] bg-[var(--v-elevated)] p-6 sm:p-7 lg:col-span-5">
            <div>
              <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--v-emerald)]">
                9 Academic Streams
              </span>
              <h3 className="mt-3 font-editorial text-[28px] leading-[1.12] text-[var(--v-ink)]">
                Routed to your discipline.
              </h3>

              <div className="mt-4">
                <Highlight
                  value={activeDiscipline}
                  hover
                  controlledItems
                  transition={motionSpring.highlight}
                  className="rounded-lg bg-[var(--v-ink)]"
                >
                  <div className="flex flex-wrap gap-1.5">
                    {disciplines.map((d) => {
                      const active = activeDiscipline === d.name
                      return (
                        <HighlightItem key={d.name} value={d.name}>
                          <button
                            type="button"
                            onClick={() => setActiveDiscipline(d.name)}
                            className={`relative z-10 rounded-lg border px-2.5 py-1 font-jetbrains text-[11px] transition-colors ${
                              active
                                ? "border-transparent text-[var(--v-bg)]"
                                : "border-[var(--v-border)] bg-[var(--v-bg)] text-[var(--v-muted)] hover:text-[var(--v-ink)]"
                            }`}
                          >
                            {d.name}
                          </button>
                        </HighlightItem>
                      )
                    })}
                  </div>
                </Highlight>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentDisc.name}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-5 rounded-xl border border-[var(--v-border)] bg-[var(--v-bg)] p-4"
              >
                <span className="font-jetbrains text-[10px] uppercase tracking-[0.1em] text-[var(--v-muted)]">
                  {currentDisc.course}
                </span>
                <p className="mt-1.5 text-[14px] font-semibold text-[var(--v-ink)]">
                  “{currentDisc.query}”
                </p>
                <p className="mt-2 font-jetbrains text-[11px] text-[var(--v-cobalt)]">
                  Route: {currentDisc.source}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Cell 3 (4-col): Strict Abstention */}
          <div className="bento-cell flex flex-col justify-between rounded-2xl border border-[var(--v-border)] bg-[var(--v-elevated)] p-6 lg:col-span-4">
            <div>
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--v-border)] bg-[var(--v-surface)] text-[var(--v-signal)]">
                <ShieldAlert size={18} />
              </span>
              <h3 className="mt-4 font-editorial text-[24px] leading-snug text-[var(--v-ink)]">
                Zero-guesswork abstention.
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[var(--v-muted)]">
                When your uploaded syllabus or verified journals lack evidence,
                Verity refuses to invent an answer.
              </p>
            </div>
            <div className="mt-5 space-y-2 rounded-xl border border-[var(--v-border)] bg-[var(--v-bg)] p-3 font-jetbrains text-[11px]">
              <div className="flex items-center justify-between text-[var(--v-muted)] line-through">
                <span>Fabricated DOI / guess</span>
                <span>BLOCKED</span>
              </div>
              <div className="flex items-center justify-between text-[var(--v-emerald)]">
                <span>Explicit abstention</span>
                <span>ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Cell 4 (4-col): Conversational Follow-ups */}
          <div className="bento-cell flex flex-col justify-between rounded-2xl border border-[var(--v-border)] bg-[var(--v-elevated)] p-6 lg:col-span-4">
            <div>
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--v-border)] bg-[var(--v-surface)] text-[var(--v-cobalt)]">
                <MessageSquare size={18} />
              </span>
              <h3 className="mt-4 font-editorial text-[24px] leading-snug text-[var(--v-ink)]">
                Context-aware follow-ups.
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[var(--v-muted)]">
                Probe deeper into a proof across turns. Every follow-up keeps
                thread context and attaches fresh citations.
              </p>
            </div>
            <div className="mt-5 space-y-2 rounded-xl border border-[var(--v-border)] bg-[var(--v-bg)] p-3 text-[12px]">
              <p className="text-[var(--v-muted)]">
                Follow-up: “What happens under sympathetic stimulation?”
              </p>
              <p className="font-medium text-[var(--v-ink)]">
                Contractility curve shifts upward <span className="font-jetbrains text-[10px] text-[var(--v-signal)]">[3]</span>
              </p>
            </div>
          </div>

          {/* Cell 5 (4-col): Private Vault */}
          <div className="bento-cell flex flex-col justify-between rounded-2xl border border-[var(--v-border)] bg-[var(--v-elevated)] p-6 lg:col-span-4">
            <div>
              <span className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--v-border)] bg-[var(--v-surface)] text-[var(--v-emerald)]">
                <Lock size={18} />
              </span>
              <h3 className="mt-4 font-editorial text-[24px] leading-snug text-[var(--v-ink)]">
                Strictly isolated vault.
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[var(--v-muted)]">
                HttpOnly encrypted sessions, binary signature verification on
                upload, and compound ownership checks.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-xl border border-[var(--v-border)] bg-[var(--v-bg)] px-3.5 py-2.5 font-jetbrains text-[11px] text-[var(--v-ink-soft)]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[var(--v-emerald)]" />
                User-scoped vectors
              </span>
              <span className="text-[var(--v-muted)]">SHA-256</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
