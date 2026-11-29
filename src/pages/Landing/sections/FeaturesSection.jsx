import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  ArrowsClockwise,
  FileText,
  ShieldCheck,
  WarningCircle,
} from "@phosphor-icons/react"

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

const formats = ["PDF", "PPTX", "DOCX", "TXT"]

function CitationTraceDiagram() {
  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-sm border border-border bg-background/90 p-4"
    >
      <svg viewBox="0 0 420 74" fill="none" className="h-auto w-full text-primary">
        <path
          d="M 88 37 C 130 37, 130 18, 175 18"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="120"
          strokeDashoffset="0"
          className="citation-svg-path"
        />
        <path
          d="M 88 37 C 130 37, 130 56, 175 56"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="120"
          strokeDashoffset="0"
          className="citation-svg-path"
        />
        <path
          d="M 308 18 C 340 18, 340 37, 368 37"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="100"
          strokeDashoffset="0"
          className="citation-svg-path"
        />
        <path
          d="M 308 56 C 340 56, 340 37, 368 37"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="100"
          strokeDashoffset="0"
          className="citation-svg-path"
        />

        <rect x="4" y="23" width="84" height="28" rx="3" fill="var(--card)" stroke="var(--border)" />
        <text x="46" y="41" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontFamily="var(--font-mono)">
          Question
        </text>

        <rect x="175" y="4" width="133" height="28" rx="3" fill="var(--card)" stroke="var(--border)" />
        <text x="241" y="22" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontFamily="var(--font-mono)">
          [1] Textbook p. 114
        </text>

        <rect x="175" y="42" width="133" height="28" rx="3" fill="var(--card)" stroke="var(--border)" />
        <text x="241" y="60" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontFamily="var(--font-mono)">
          [2] OpenAlex DOI
        </text>

        <circle cx="386" cy="37" r="18" fill="var(--primary)" />
        <path
          d="M 379 37 L 384 42 L 394 31"
          stroke="var(--primary-foreground)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function FlipStudyCard() {
  const [flipped, setFlipped] = useState(false)
  const reduce = useReducedMotion()

  return (
    <div className="mt-5 perspective-1000">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        className="w-full text-left focus-visible:outline-2 focus-visible:outline-primary"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 260, damping: 24 }
          }
          className="relative min-h-[138px] w-full preserve-3d"
        >
          {/* Front: Question */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-sm border border-border bg-background p-4">
            <div className="flex items-center justify-between font-mono text-[10.5px] text-muted-foreground">
              <span>Study card · Ch. 4</span>
              <span className="inline-flex items-center gap-1 text-primary">
                <ArrowsClockwise size={12} weight="regular" aria-hidden="true" />
                Flip
              </span>
            </div>
            <p className="font-serif text-[15.5px] font-semibold leading-snug text-foreground">
              Why does Boltzmann entropy increase in an isolated system?
            </p>
            <span className="font-mono text-[10.5px] text-muted-foreground">
              Click to reveal cited answer
            </span>
          </div>

          {/* Back: Grounded Answer */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-sm border border-primary/40 bg-secondary/75 p-4">
            <div className="flex items-center justify-between font-mono text-[10.5px] text-primary">
              <span>Verified answer</span>
              <span className="inline-flex items-center gap-1">
                <ArrowsClockwise size={12} weight="regular" aria-hidden="true" />
                Back
              </span>
            </div>
            <p className="font-serif text-[14px] leading-relaxed text-foreground">
              Spontaneous processes move toward macrostates with higher multiplicity W (S = k ln W).
            </p>
            <span className="font-mono text-[10.5px] text-muted-foreground">
              Source: Thermal Physics · p. 62
            </span>
          </div>
        </motion.div>
      </button>
    </div>
  )
}

function AbstentionDemo() {
  const [mode, setMode] = useState("syllabus")
  const reduce = useReducedMotion()

  return (
    <div className="mt-5 rounded-sm border border-border bg-background p-4">
      <div className="flex items-center gap-1 rounded-sm border border-border bg-card p-1">
        {[
          { id: "syllabus", label: "Syllabus-only" },
          { id: "hybrid", label: "Hybrid web" },
        ].map((tab) => {
          const active = mode === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`relative flex-1 rounded-sm px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                active ? "font-medium text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="bento-mode"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-sm bg-secondary"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: reduce ? 0 : 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="mt-3 flex items-start gap-2.5 text-[12.5px] leading-relaxed"
        >
          {mode === "syllabus" ? (
            <>
              <WarningCircle size={16} weight="regular" className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-muted-foreground">
                <strong className="font-medium text-foreground">Not in your notes:</strong>{" "}
                Verity abstains instead of inventing a page number.
              </p>
            </>
          ) : (
            <>
              <ShieldCheck size={16} weight="regular" className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-muted-foreground">
                <strong className="font-medium text-foreground">Routed to literature:</strong>{" "}
                Answered from OpenAlex &amp; PubMed with DOI attached.
              </p>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-b border-border bg-secondary/40 px-6 py-20 font-plex text-foreground md:px-10 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-[65ch]">
          <h2
            data-reveal="true"
            className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.12] tracking-[-0.015em]"
          >
            Less searching.{" "}
            <span className="inline-block pb-1 font-medium italic leading-[1.1] text-primary">
              More understanding.
            </span>
          </h2>
          <p
            data-reveal="true"
            className="mt-4 text-[16px] leading-[1.7] text-muted-foreground"
          >
            Built for trustworthy academic answers. Not the whole internet,
            just the scholarship and course material that matter to your subject.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Cell 1: Provenance Graph */}
          <div className="feature-cell flex flex-col justify-between rounded-sm border border-border bg-card p-7 lg:col-span-7 lg:p-8">
            <div>
              <h3 className="font-serif text-[22px] font-semibold leading-snug text-foreground">
                Answers with a paper trail.
              </h3>
              <p className="mt-2.5 max-w-[54ch] text-[14.5px] leading-[1.7] text-muted-foreground">
                Every claim links directly to peer-reviewed journals, PubMed,
                Stack Exchange, or the exact page of your uploaded textbook.
              </p>
              <CitationTraceDiagram />
            </div>
            <div className="mt-6 border-t border-border/70 pt-4 font-mono text-[12px] text-primary">
              Page-level citations
            </div>
          </div>

          {/* Cell 2: Interactive 3D Flip Study Card */}
          <div className="feature-cell flex flex-col justify-between rounded-sm border border-border bg-card p-7 lg:col-span-5 lg:p-8">
            <div>
              <h3 className="font-serif text-[22px] font-semibold leading-snug text-foreground">
                Syllabi turned into study cards.
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.7] text-muted-foreground">
                Uploaded notes become page-anchored Markdown, mapped topics,
                and plain-language Q&amp;A cards.
              </p>
              <FlipStudyCard />
            </div>
            <div className="mt-6 border-t border-border/70 pt-4 font-mono text-[12px] text-primary">
              Instant cached recall
            </div>
          </div>

          {/* Cell 3: Strict Abstention Guard */}
          <div className="feature-cell flex flex-col justify-between rounded-sm border border-border bg-card p-7 lg:col-span-5 lg:p-8">
            <div>
              <h3 className="font-serif text-[22px] font-semibold leading-snug text-foreground">
                Zero guesswork when evidence is missing.
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.7] text-muted-foreground">
                Switch calmly between Syllabus-Only grounding and Hybrid Academic
                Web proofs inside one desk.
              </p>
              <AbstentionDemo />
            </div>
            <div className="mt-6 border-t border-border/70 pt-4 font-mono text-[12px] text-primary">
              Strict abstention
            </div>
          </div>

          {/* Cell 4: Disciplines & Course Formats */}
          <div className="feature-cell flex flex-col justify-between rounded-sm border border-border bg-secondary/75 p-7 lg:col-span-7 lg:p-8">
            <div>
              <h3 className="font-serif text-[22px] font-semibold leading-snug text-foreground">
                Built for every field of study.
              </h3>
              <p className="mt-2.5 max-w-[54ch] text-[14.5px] leading-[1.7] text-muted-foreground">
                Verity routes each question to authoritative sources for your
                discipline and indexes four standard course document formats.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {disciplines.map((d) => (
                  <span
                    key={d}
                    className="rounded-sm border border-border bg-card px-3 py-1.5 text-[12.5px] font-medium text-foreground"
                  >
                    {d}
                  </span>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2.5">
                {formats.map((fmt) => (
                  <div
                    key={fmt}
                    className="flex items-center justify-center gap-1.5 rounded-sm border border-border bg-background py-2 font-mono text-[11px] text-muted-foreground"
                  >
                    <FileText size={14} weight="regular" aria-hidden="true" />
                    .{fmt.toLowerCase()}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 border-t border-border/70 pt-4 font-mono text-[12px] text-primary">
              9 academic streams · 4 file formats
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
