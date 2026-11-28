import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import {
  ArrowRight,
  FileText,
  Upload,
  CornerDownLeft,
  ShieldCheck,
  BookOpen,
} from "lucide-react"
import Eyebrow from "../components/Eyebrow"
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
      className="border-b border-border bg-secondary px-6 py-24 font-plex md:px-10 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <Eyebrow>Method</Eyebrow>
            <h2
              data-reveal="true"
              className="mt-6 font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
            >
              From a question to a verified answer.
            </h2>
          </div>
          <p
            data-reveal="true"
            className="max-w-[460px] text-[16px] leading-[1.75] text-muted-foreground"
          >
            Three steps, every time. Retrieval comes first, generation second,
            and nothing is stated without a passage to point to.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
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
                  className="group relative isolate flex w-full gap-5 border-b border-border py-6 pl-5 text-left"
                >
                  {selected && (
                    <motion.span
                      layoutId="step-active"
                      transition={{ type: "spring", stiffness: 320, damping: 32 }}
                      className="absolute inset-0 -z-10 border-l-[3px] border-primary bg-card"
                    />
                  )}
                  <span
                    className={`flex size-10 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    <Icon size={17} strokeWidth={1.6} />
                  </span>
                  <div className="flex-1 pr-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                      Step {index + 1}
                    </p>
                    <h3
                      className={`mt-1 font-serif text-[22px] font-semibold transition-colors ${
                        selected ? "text-foreground" : "text-foreground/70 group-hover:text-foreground"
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
                          className="mt-2 max-w-[400px] overflow-hidden text-[14.5px] leading-[1.7] text-muted-foreground"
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
              className="min-h-[380px] rounded-sm border border-border bg-card shadow-[0_16px_40px_-28px_rgba(24,40,66,0.3)]"
            >
              <div className="flex items-center justify-between border-b border-border px-6 py-3 font-mono text-[11px] text-muted-foreground">
                <span>Verity · Study desk</span>
                <span>Step {step + 1} of 3</span>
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
                        {["PDF", "PPTX", "DOCX", "TXT"].map((format) => (
                          <div
                            key={format}
                            className="flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-sm border border-border bg-background"
                          >
                            <FileText size={22} strokeWidth={1.2} />
                            <span className="font-mono text-[10px]">.{format.toLowerCase()}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={onOpenStudy}
                        className="mt-5 flex w-full flex-col items-center gap-2 rounded-sm border border-dashed border-primary/40 bg-secondary/40 p-5 transition-colors hover:bg-secondary"
                      >
                        <Upload size={18} strokeWidth={1.4} />
                        <span className="text-sm">A whole course, in one place.</span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          Up to 20 MB per file · converted to page-anchored notes
                        </span>
                      </button>
                    </>
                  ) : step === 1 ? (
                    <>
                      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                        Query · Economics
                      </p>
                      <p className="mt-4 font-serif text-[26px] font-medium leading-[1.3]">
                        How do central bank interest rates curb demand-pull inflation?
                      </p>
                      <ul className="mt-7 space-y-2.5 font-mono text-[12px] text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-primary" />
                          Searching your notes — Macroeconomics, ch. 6
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-primary" />
                          Searching OpenAlex peer-reviewed journals
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-primary/40" />
                          Ranking passages by relevance
                        </li>
                      </ul>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="mt-7 flex w-full items-center justify-between border-t border-border pt-4 text-sm hover:text-primary"
                      >
                        See the cited answer
                        <CornerDownLeft size={16} />
                      </button>
                    </>
                  ) : (
                    <>
                      <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-primary">
                        <ShieldCheck size={14} />
                        Grounded answer
                      </p>
                      <p className="mt-4 font-serif text-[19px] leading-[1.65]">
                        Higher policy rates raise{" "}
                        <mark className="bg-accent/60 px-1 text-foreground">borrowing costs</mark>,
                        moderating household spending and business investment, so
                        aggregate demand and price pressures ease
                        <sup className="ml-0.5 font-mono text-[10px] text-primary">[1]</sup>.
                      </p>
                      <div className="mt-6 border-t border-border pt-4">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground">
                          References
                        </p>
                        <button
                          type="button"
                          onClick={onOpenStudy}
                          className="mt-3 flex w-full items-center justify-between gap-3 text-left text-[13px] hover:text-primary"
                        >
                          <span className="flex items-center gap-2">
                            <span className="font-mono text-[11px] text-primary">[1]</span>
                            <BookOpen size={14} />
                            Macroeconomics, ch. 6, p. 88 · OpenAlex DOI
                          </span>
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <figcaption className="mt-4 font-mono text-[11px] text-muted-foreground">
              Fig. 2 — {captions[step]}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
