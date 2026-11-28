import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { motion } from "motion/react"
import {
  X,
  FileText,
  Check,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Send,
} from "lucide-react"
import Eyebrow from "./Eyebrow"
import { disciplineSamples } from "../constants"

export default function StudyDialog({ onClose }) {
  const dialog = useRef(null)
  const user = useSelector((state) => state.auth?.user)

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
      className="fixed inset-0 m-auto max-h-[90svh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-lg bg-background p-0 text-foreground shadow-2xl"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="p-6 sm:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Eyebrow>FOR ALL ACADEMIC STREAMS</Eyebrow>
            <h2 id="study-title" className="mt-4 font-display text-4xl sm:text-5xl">
              Every field. Backed by proof.
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close study preview"
            className="rounded-full p-2 transition-colors hover:bg-secondary"
          >
            <X size={20} />
          </button>
        </div>

        <p
          id="study-description"
          className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm"
        >
          Switch across academic streams below to see how Verity pairs plain-language answers with
          the exact source passage they were picked from.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {disciplineSamples.map((s) => {
            const active = selectedSample.id === s.id
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectDiscipline(s)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {s.stream}
              </button>
            )
          })}
        </div>

        <div className="mt-5 flex items-center gap-3 border border-border bg-card p-4">
          <FileText size={22} strokeWidth={1.4} className="text-primary" />
          <div className="flex-1">
            <p className="text-sm font-medium">{selectedSample.stream}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{selectedSample.course}</p>
          </div>
          <Check size={17} className="text-primary" />
        </div>

        <div aria-live="polite">
          {answer && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={asked}
              className="mt-5"
            >
              <p className="ml-6 rounded-sm bg-secondary p-3.5 text-xs sm:text-sm">
                {asked}
              </p>
              <div className="mt-3 border-l-2 border-primary py-2 pl-4">
                <p className="text-xs leading-6 sm:text-sm sm:leading-7">{answer}</p>
                {matchedSample && (
                  <button
                    type="button"
                    onClick={() => setCitation(!citation)}
                    aria-expanded={citation}
                    className="mt-3 flex items-center gap-2 text-xs font-medium text-primary underline underline-offset-4"
                  >
                    <BookOpen size={14} />
                    Picked from: {matchedSample.citationLabel}
                    <ChevronDown
                      size={13}
                      className={`transition-transform ${citation ? "rotate-180" : ""}`}
                    />
                  </button>
                )}
                {citation && matchedSample && (
                  <div className="mt-3 border border-border bg-card p-4">
                    <Eyebrow>Exact Source Excerpt</Eyebrow>
                    <p className="mt-2 font-display text-lg leading-relaxed">
                      "{matchedSample.excerpt}"
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            ask(question)
          }}
          className="mt-6 flex items-center gap-2 border-b border-primary py-2.5"
        >
          <input
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            aria-label="Try a sample academic question"
            placeholder="Try asking about cardiac output, inflation, stare decisis, or entropy…"
            className="min-w-0 flex-1 bg-transparent py-2 text-xs sm:text-sm outline-none"
          />
          <button
            disabled={!question.trim()}
            aria-label="Send question"
            className="rounded-full bg-primary p-2.5 text-primary-foreground disabled:opacity-40"
          >
            <Send size={15} />
          </button>
        </form>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <p className="text-xs text-muted-foreground">
            Ready to ask real questions across any subject with live source proofs?
          </p>
          <Link
            to={user ? "/chat" : "/sign-up"}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground"
          >
            {user ? "Open Live Academic Chat" : "Start Free with Live Proofs"}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </motion.div>
    </dialog>
  )
}
