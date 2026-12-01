import { useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Check, Terminal } from "lucide-react"
import { pipelineActs } from "../constants"

gsap.registerPlugin(useGSAP, ScrollTrigger)

function ArtifactConsole({ act, reduce }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--v-border-strong)] bg-[var(--v-invert-bg)] text-[var(--v-invert-ink)] shadow-[0_28px_70px_-30px_rgba(15,20,25,0.45)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-3.5">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="shrink-0 text-[var(--v-signal)]" />
          <span className="font-jetbrains text-[11px] text-white/75">
            Act {act.num} · {act.tag}
          </span>
        </div>
        <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-emerald-400">
          Verified Pipeline
        </span>
      </div>

      <div className="p-4 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={act.num}
            initial={reduce ? { opacity: 0 } : { x: 16, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { x: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { x: -16, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <span className="font-jetbrains text-[11.5px] font-semibold text-blue-300 sm:text-[12px]">
                {act.artifactTitle}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-jetbrains text-[10px] text-emerald-300">
                <Check size={11} />
                Pass
              </span>
            </div>

            <pre className="mt-4 overflow-x-auto font-jetbrains text-[11px] leading-[1.78] text-white/85 sm:mt-5 sm:text-[12.5px] sm:leading-[1.85]">
              {act.artifactLines.map((line, i) => (
                <div key={i} className="whitespace-pre">
                  <span className="mr-2.5 select-none text-white/30 sm:mr-4">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {line}
                </div>
              ))}
            </pre>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 sm:mt-8 sm:px-4 sm:py-3">
              <span className="font-jetbrains text-[10.5px] uppercase tracking-[0.1em] text-white/60 sm:text-[11px]">
                {act.metricLabel}
              </span>
              <span className="font-jetbrains text-[12px] font-semibold text-white sm:text-[13px]">
                {act.metricValue}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default function PipelineSection() {
  const sectionRef = useRef(null)
  const pinRef = useRef(null)
  const progressBarRef = useRef(null)
  const [activeAct, setActiveAct] = useState(0)
  const reduce = useReducedMotion()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          ScrollTrigger.create({
            trigger: pinRef.current,
            start: "top 92px",
            end: "+=1100",
            pin: true,
            scrub: 0.35,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress })
              }
              const idx = Math.min(2, Math.floor(self.progress * 2.99))
              setActiveAct((prev) => (prev !== idx ? idx : prev))
            },
          })
        },
      )
    },
    { scope: sectionRef },
  )

  const current = pipelineActs[activeAct] || pipelineActs[0]

  return (
    <section
      ref={sectionRef}
      id="pipeline"
      className="relative scroll-mt-20 overflow-x-clip border-b border-[var(--v-border)] bg-[var(--v-surface)]/45"
    >
      <div
        ref={pinRef}
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
      >
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--v-border)] pb-6 sm:gap-6 sm:pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--v-cobalt)]">
              The Verification Pipeline
            </span>
            <h2 className="mt-2.5 font-editorial text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.02em] text-[var(--v-ink)] sm:mt-3">
              Retrieval first. Synthesis second.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[14.5px] leading-[1.65] text-[var(--v-muted)]">
            Every query passes through a three-stage verification gate before a
            single word reaches your screen.
          </p>
        </div>

        {/* Scrubbed Progress Track (Desktop) */}
        <div className="relative hidden h-[2px] w-full bg-[var(--v-border)] lg:block">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-[var(--v-cobalt)]"
          />
        </div>

        {/* Two-Column Pinned Stage (Accordion + Inline Console on Mobile, Split on Desktop) */}
        <div className="mt-8 grid items-start gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Left: 3-Act Selector */}
          <div className="min-w-0 space-y-3">
            {pipelineActs.map((act, index) => {
              const isActive = activeAct === index
              return (
                <div
                  key={act.num}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isActive
                      ? "border-[var(--v-border-strong)] bg-[var(--v-elevated)] shadow-[0_16px_40px_-24px_rgba(15,20,25,0.22)]"
                      : "border-[var(--v-border)] bg-[var(--v-elevated)]/40 lg:border-transparent lg:bg-transparent lg:hover:border-[var(--v-border)] lg:hover:bg-[var(--v-elevated)]/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveAct(index)}
                    aria-expanded={isActive}
                    className="group w-full p-4 text-left sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex size-8 shrink-0 items-center justify-center rounded-lg font-jetbrains text-[12px] font-semibold transition-colors ${
                            isActive
                              ? "bg-[var(--v-cobalt)] text-[var(--v-cobalt-fg)]"
                              : "border border-[var(--v-border)] bg-[var(--v-elevated)] text-[var(--v-muted)]"
                          }`}
                        >
                          {act.num}
                        </span>
                        <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--v-muted)]">
                          {act.tag}
                        </span>
                      </div>
                      {isActive && (
                        <span className="size-2 shrink-0 rounded-full bg-[var(--v-signal)]" />
                      )}
                    </div>

                    <h3 className="mt-3 font-editorial text-[22px] leading-snug text-[var(--v-ink)] sm:text-[24px]">
                      {act.title}
                    </h3>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.215, 0.61, 0.355, 1] }}
                          className="mt-2 overflow-hidden text-[14px] leading-[1.68] text-[var(--v-muted)]"
                        >
                          {act.summary}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Inline Console on Mobile/Tablet so tapping an act shows its proof immediately */}
                  {isActive && (
                    <div className="min-w-0 px-3 pb-3 sm:px-5 sm:pb-5 lg:hidden">
                      <ArtifactConsole act={act} reduce={reduce} />
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Right: Dark Observatory Artifact Console (Desktop Split) */}
          <div className="hidden min-w-0 lg:block">
            <ArtifactConsole act={current} reduce={reduce} />
          </div>
        </div>
      </div>
    </section>
  )
}
