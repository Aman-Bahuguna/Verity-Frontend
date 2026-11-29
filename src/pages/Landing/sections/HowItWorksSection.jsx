import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import {
  ArrowElbowDownLeft,
  ArrowRight,
  BookOpen,
  FileText,
  ShieldCheck,
  UploadSimple,
} from "@phosphor-icons/react"
import HighlightText from "../components/HighlightText"
import { steps } from "../constants"

const captions = [
  "Upload course files or start directly in Academic Chat.",
  "Retrieval across peer-reviewed indexes and your own pages.",
  "A plain-language answer paired with its exact source passage.",
]

export default function HowItWorksSection({ onOpenStudy }) {
  const [step, setStep] = useState(0)
  const reduce = useReducedMotion()

  function onKeyDown(event, index) {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"]
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? 2
          : (index + (["ArrowUp", "ArrowLeft"].includes(event.key) ? 2 : 1)) % 3
    setStep(next)
    document.getElementById(`step-tab-${next}`)?.focus()
  }

  return (
    <section
      id="how-it-works"
      className="border-b border-border bg-background px-6 py-20 font-plex md:px-10 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-[65ch]">
          <h2
            data-reveal="true"
            className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.015em]"
          >
            From a question to a verified answer.
          </h2>
          <p
            data-reveal="true"
            className="mt-4 text-[16px] leading-[1.7] text-muted-foreground"
          >
            Three steps, every time. Retrieval comes first, generation second,
            and nothing is stated without a passage to point to.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div
            data-reveal="true"
            role="tablist"
            aria-orientation="vertical"
            aria-label="How Verity works"
            className="border-t border-border"
          >
            {steps.map((item, index) => {
              const Icon = item.icon
              const selected = step === index
              return (
                <button
                  role="tab"
                  aria-selected={selected}
                  aria-controls="step-preview"
                  id={`step-tab-${index}`}
                  tabIndex={selected ? 0 : -1}
                  key={item.title}
                  onClick={() => setStep(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className="group relative isolate flex w-full gap-4 border-b border-border py-5 pl-4 text-left"
                >
                  {selected && (
                    <motion.span
                      layoutId="step-active"
                      transition={{ type: "spring", stiffness: 320, damping: 32 }}
                      className="absolute inset-0 -z-10 border-l-2 border-primary bg-card"
                    />
                  )}
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-sm border transition-colors ${selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                      }`}
                  >
                    <Icon size={18} weight="regular" aria-hidden="true" />
                  </span>
                  <div className="flex-1 pr-4">
                    <span className="font-mono text-[12px] text-muted-foreground">
                      Step {index + 1}
                    </span>
                    <h3
                      className={`mt-0.5 font-serif text-[21px] font-semibold transition-colors ${selected ? "text-foreground" : "text-foreground/75 group-hover:text-foreground"
                        }`}
                    >
                      {item.title}
                    </h3>
                    <AnimatePresence initial={false}>
                      {selected && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="mt-2 max-w-[42ch] overflow-hidden text-[14.5px] leading-[1.65] text-muted-foreground"
                        >
                          {item.text}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              )
            })}
          </div>

          <figure data-reveal="true">
            <div
              id="step-preview"
              role="tabpanel"
              aria-labelledby={`step-tab-${step}`}
              className="relative min-h-[360px] overflow-hidden rounded-sm border border-border bg-card shadow-[0_16px_40px_-28px_rgba(20,33,61,0.22)]"
            >
              {/* Animated SVG progress line across the desk header */}
              <div className="relative flex items-center justify-between border-b border-border px-6 py-3 font-mono text-[11px] text-muted-foreground">
                <span>Verity · Study desk</span>
                <span>Step {step + 1} of 3</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 2"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 w-full text-primary"
                >
                  <motion.path
                    d="M 0 1 L 100 1"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    initial={false}
                    animate={{ pathLength: (step + 1) / 3 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 260, damping: 30 }
                    }
                  />
                </svg>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="p-6 sm:p-8"
                >
                  {step === 0 ? (
                    <>
                      <div className="grid grid-cols-4 gap-3">
                        {["PDF", "PPTX", "DOCX", "TXT"].map((format, idx) => (
                          <motion.div
                            key={format}
                            initial={reduce ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05, duration: 0.25 }}
                            className="flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-sm border border-border bg-background transition-colors hover:border-primary/50"
                          >
                            <FileText size={22} weight="regular" aria-hidden="true" />
                            <span className="font-mono text-[11px]">.{format.toLowerCase()}</span>
                          </motion.div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={onOpenStudy}
                        className="mt-5 flex w-full flex-col items-center gap-1.5 rounded-sm border border-dashed border-primary/45 bg-secondary/45 p-5 transition-colors hover:bg-secondary"
                      >
                        <UploadSimple size={18} weight="regular" aria-hidden="true" />
                        <span className="text-sm font-medium text-foreground">
                          A whole course, in one place.
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          Up to 20 MB per file · converted to page-anchored notes
                        </span>
                      </button>
                    </>
                  ) : step === 1 ? (
                    <>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        Query · Economics
                      </p>
                      <p className="mt-3 font-serif text-[24px] font-semibold leading-[1.3] text-foreground">
                        How do central bank interest rates curb demand-pull inflation?
                      </p>
                      <ul className="mt-6 space-y-2.5 font-mono text-[12px] text-muted-foreground">
                        {[
                          "1. Searching your notes: Macroeconomics, ch. 6",
                          "2. Searching OpenAlex peer-reviewed journals",
                          "3. Ranking passages by relevance",
                        ].map((line, idx) => (
                          <motion.li
                            key={line}
                            initial={reduce ? false : { opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.09, duration: 0.28 }}
                          >
                            {line}
                          </motion.li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="mt-7 flex w-full items-center justify-between border-t border-border pt-4 text-sm font-medium text-foreground transition-colors hover:text-primary"
                      >
                        See the cited answer
                        <ArrowElbowDownLeft size={16} weight="regular" aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <>
                      <p className="flex items-center gap-2 font-mono text-[12px] text-primary">
                        <ShieldCheck size={15} weight="regular" aria-hidden="true" />
                        Grounded answer
                      </p>
                      <p className="mt-4 font-serif text-[19px] leading-[1.65] text-foreground">
                        Higher policy rates raise{" "}
                        <HighlightText delay={0.1}>borrowing costs</HighlightText>,
                        moderating household spending and business investment, so
                        aggregate demand and price pressures ease
                        <sup className="ml-0.5 font-mono text-[10px] text-primary">[1]</sup>.
                      </p>
                      <div className="mt-6 border-t border-border pt-4">
                        <button
                          type="button"
                          onClick={onOpenStudy}
                          className="flex w-full items-center justify-between gap-3 text-left text-[13px] font-medium text-foreground transition-colors hover:text-primary"
                        >
                          <span className="flex items-center gap-2">
                            <span className="font-mono text-[11px] text-primary">[1]</span>
                            <BookOpen size={15} weight="regular" aria-hidden="true" />
                            Macroeconomics, ch. 6, p. 88 · OpenAlex DOI
                          </span>
                          <ArrowRight size={14} weight="regular" aria-hidden="true" />
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <figcaption className="mt-4 font-mono text-[11px] text-muted-foreground">
              Fig. 2: {captions[step]}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
