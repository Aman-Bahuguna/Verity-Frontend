import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { spring as motionSpring } from "@animate-ui/react/utils/motion"
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  FileText,
  Send,
  X,
} from "lucide-react"
import { disciplineSamples } from "../constants"

export default function StudyDialog({ onClose }) {
  const dialog = useRef(null)
  const user = useSelector((state) => state.auth?.user)
  const reduce = useReducedMotion()

  const [selectedSample, setSelectedSample] = useState(disciplineSamples[0])
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState(disciplineSamples[0].answer)
  const [asked, setAsked] = useState(disciplineSamples[0].question)
  const [matchedSample, setMatchedSample] = useState(disciplineSamples[0])
  const [citation, setCitation] = useState(true)

  useEffect(() => {
    dialog.current?.showModal()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = oldOverflow
    }
  }, [])

  function selectDiscipline(sample) {
    setSelectedSample(sample)
    setAsked(sample.question)
    setAnswer(sample.answer)
    setMatchedSample(sample)
    setCitation(true)
  }

  function ask(value) {
    if (!value.trim()) return
    const trimmed = value.trim()
    setAsked(trimmed)
    const hit = disciplineSamples.find((s) => s.keywords.test(trimmed))
    if (hit) {
      setSelectedSample(hit)
      setMatchedSample(hit)
      setAnswer(hit.answer)
      setCitation(true)
    } else {
      setMatchedSample(null)
      setAnswer(
        "This landing preview holds 4 sample passages (Medicine, Economics, Law, and Physics). Sign in to ask live questions across 250M+ peer-reviewed papers, PubMed, Stack Exchange, Wikipedia, or your own uploaded textbooks.",
      )
      setCitation(false)
    }
    setQuestion("")
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="study-title"
      aria-describedby="study-description"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose()
      }}
      className="verity-landing fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-2xl border border-[var(--v-border-strong)] bg-[var(--v-elevated)] p-0 text-[var(--v-ink)] shadow-2xl sm:w-[calc(100%-2rem)]"
    >
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={motionSpring.dialog}
        className="p-4 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--v-cobalt)]">
              Interactive Proof Preview
            </span>
            <h2
              id="study-title"
              className="mt-2 font-editorial text-3xl sm:text-4xl"
            >
              Every field. Backed by proof.
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close study preview"
            className="rounded-lg border border-[var(--v-border)] p-2 text-[var(--v-muted)] transition-colors hover:border-[var(--v-border-strong)] hover:text-[var(--v-ink)]"
          >
            <X size={18} />
          </button>
        </div>

        <p
          id="study-description"
          className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--v-muted)]"
        >
          Switch across academic streams or type a sample keyword below to see
          how Verity pairs plain-language answers with exact source passages.
        </p>

        {/* Discipline Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {disciplineSamples.map((s) => {
            const active = selectedSample.id === s.id
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectDiscipline(s)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${active
                  ? "border-[var(--v-cobalt)] bg-[var(--v-cobalt)] text-[var(--v-cobalt-fg)]"
                  : "border-[var(--v-border)] bg-[var(--v-bg)] text-[var(--v-muted)] hover:text-[var(--v-ink)]"
                  }`}
              >
                {s.stream}
              </button>
            )
          })}
        </div>

        {/* Active Course Context */}
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-[var(--v-border)] bg-[var(--v-bg)] px-4 py-3">
          <FileText size={18} className="shrink-0 text-[var(--v-cobalt)]" />
          <div className="flex-1">
            <p className="text-xs font-semibold text-[var(--v-ink)]">
              {selectedSample.stream}
            </p>
            <p className="mt-0.5 font-jetbrains text-[11px] text-[var(--v-muted)]">
              {selectedSample.course}
            </p>
          </div>
          <Check size={16} className="text-[var(--v-emerald)]" />
        </div>

        {/* Answer + Citation */}
        <div aria-live="polite">
          <AnimatePresence mode="wait">
            {answer && (
              <motion.div
                key={asked}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="mt-5"
              >
                <p className="ml-2 rounded-xl border border-[var(--v-border)] bg-[var(--v-surface)] px-3.5 py-2.5 text-[13px] font-medium text-[var(--v-ink)] sm:ml-6 sm:px-4 sm:py-3">
                  {asked}
                </p>

                <div className="mt-3 border-l-2 border-[var(--v-cobalt)] py-1.5 pl-3.5 sm:pl-4">
                  <p className="text-[13.5px] leading-[1.7] text-[var(--v-ink-soft)]">
                    {answer}
                  </p>

                  {matchedSample && (
                    <button
                      type="button"
                      onClick={() => setCitation((c) => !c)}
                      aria-expanded={citation}
                      className="mt-3 inline-flex flex-wrap items-center gap-1.5 text-left font-jetbrains text-[11px] font-medium text-[var(--v-cobalt)] underline underline-offset-4 sm:gap-2 sm:text-[11.5px]"
                    >
                      <BookOpen size={13} className="shrink-0" />
                      <span>Picked from: {matchedSample.citationLabel}</span>
                      <ChevronDown
                        size={13}
                        className={`shrink-0 transition-transform duration-200 ${citation ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                  )}

                  {citation && matchedSample && (
                    <div className="mt-3 rounded-xl border border-[var(--v-border)] bg-[var(--v-bg)] p-3.5 sm:p-4">
                      <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--v-emerald)]">
                        Exact Source Excerpt
                      </span>
                      <p className="mt-1.5 font-editorial text-[18px] leading-relaxed text-[var(--v-ink)] sm:text-[19px]">
                        “{matchedSample.excerpt}”
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sample Input */}
        <form
          onSubmit={(event) => {
            event.preventDefault()
            ask(question)
          }}
          className="mt-6 flex items-center gap-2 rounded-xl border border-[var(--v-border-strong)] bg-[var(--v-bg)] px-3.5 py-2 focus-within:border-[var(--v-cobalt)]"
        >
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            aria-label="Try a sample academic question"
            placeholder="Ask about cardiac output, inflation, stare decisis, or entropy…"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-[13px] text-[var(--v-ink)] outline-none placeholder:text-[var(--v-muted)]"
          />
          <button
            type="submit"
            disabled={!question.trim()}
            aria-label="Send question"
            className="inline-flex size-8 items-center justify-center rounded-lg bg-[var(--v-cobalt)] text-[var(--v-cobalt-fg)] transition-opacity disabled:opacity-40"
          >
            <Send size={14} />
          </button>
        </form>

        {/* Bottom CTA */}
        <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-[var(--v-border)] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <p className="text-xs text-[var(--v-muted)]">
            Ready to ask real questions across any subject with live source
            proofs?
          </p>
          <Link
            to={user ? "/chat" : "/sign-up"}
            onClick={onClose}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--v-ink)] px-5 py-3 text-xs font-semibold text-[var(--v-bg)] transition-opacity hover:opacity-90 sm:w-auto sm:py-2.5"
          >
            <span>
              {user ? "Open Live Academic Chat" : "Start Free with Live Proofs"}
            </span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </motion.div>
    </dialog>
  )
}
