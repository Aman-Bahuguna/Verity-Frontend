import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Award,
  Globe,
  GraduationCap,
  HeartPulse,
  MessagesSquare,
} from "lucide-react";

const STREAMS = [
  { id: "all", label: "All Streams" },
  { id: "med", label: "Medicine & Biology" },
  { id: "econ", label: "Economics & Commerce" },
  { id: "hum", label: "History, Law & Arts" },
  { id: "sci", label: "Physics, Chem & Math" },
  { id: "eng", label: "Engineering & Tech" },
];

const VERIFIED_CORPORA = [
  { label: "OpenAlex", detail: "250M+ Journals", icon: GraduationCap },
  { label: "PubMed / NIH", detail: "Biomedical", icon: HeartPulse },
  { label: "arXiv", detail: "Preprints", icon: Award },
  { label: "Stack Exchange", detail: "University Q&A", icon: MessagesSquare },
  { label: "Wikipedia", detail: "Encyclopedia", icon: Globe },
];

const SAMPLE_ACADEMIC_QUERIES = [
  {
    stream: "med",
    category: "Medicine & Physiology",
    question:
      "Explain the Frank-Starling law of the heart and how ventricular preload regulates stroke volume.",
  },
  {
    stream: "econ",
    category: "Economics & Finance",
    question:
      "How does central bank monetary policy influence inflation and unemployment along the Phillips Curve?",
  },
  {
    stream: "hum",
    category: "Law & Political History",
    question:
      "How does the doctrine of Stare Decisis operate in common law systems compared to civil law?",
  },
  {
    stream: "sci",
    category: "Physics & Chemistry",
    question:
      "Why does entropy increase in isolated systems according to the Second Law of Thermodynamics?",
  },
  {
    stream: "med",
    category: "Genetics & Molecular Biology",
    question:
      "How does CRISPR-Cas9 achieve targeted DNA cleavage and gene editing in eukaryotic cells?",
  },
  {
    stream: "hum",
    category: "World History & Humanities",
    question:
      "What were the major political and territorial consequences of the Peace of Westphalia in 1648?",
  },
  {
    stream: "sci",
    category: "Mathematics & Statistics",
    question:
      "What is the geometric intuition behind eigenvalues and eigenvectors in linear transformations?",
  },
  {
    stream: "eng",
    category: "Engineering & Computing",
    question:
      "How does a PID controller eliminate steady-state error and oscillation in control systems?",
  },
];

export function EmptyChatHero({ onPickSample, disabled }) {
  const [activeStream, setActiveStream] = useState("all");
  const prefersReducedMotion = useReducedMotion();

  const visibleSamples =
    activeStream === "all"
      ? SAMPLE_ACADEMIC_QUERIES.slice(0, 4)
      : SAMPLE_ACADEMIC_QUERIES.filter((q) => q.stream === activeStream);

  return (
    <motion.section
      aria-label="Academic inquiry starter"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex w-full max-w-4xl flex-col px-1 py-6 sm:py-10"
    >
      {/* Editorial Header */}
      <div className="flex flex-col gap-3 border-b border-border pb-6">
        <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-primary">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          <span>Proof-backed academic workspace</span>
        </div>

        <h1 className="max-w-2xl pb-1 font-display text-[clamp(2.1rem,4vw,3.15rem)] leading-[1.12] tracking-tight text-foreground">
          Every academic doubt,{" "}
          <span className="italic text-primary">resolved with proof.</span>
        </h1>

        <p className="max-w-2xl text-[13px] leading-6 text-muted-foreground">
          Ask across Medicine, Sciences, Economics, Law, Humanities, Mathematics, and Engineering.
          Every claim is traced to the exact source and passage it was drawn from.
        </p>

        {/* Compact Verified Corpora Ledger */}
        <ul
          aria-label="Indexed academic sources"
          className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[11px] text-muted-foreground"
        >
          {VERIFIED_CORPORA.map((source) => {
            const Icon = source.icon;
            return (
              <li key={source.label} className="inline-flex items-center gap-1.5">
                <Icon size={13} className="shrink-0 text-primary/85" aria-hidden="true" />
                <span className="font-medium text-foreground/90">{source.label}</span>
                <span className="text-muted-foreground/75">({source.detail})</span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Discipline Filter Tabs */}
      <div className="mt-6 flex flex-col gap-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <span className="text-xs font-medium text-muted-foreground">
            Start with a discipline prompt
          </span>

          <div
            role="tablist"
            aria-label="Filter sample questions by field of study"
            className="flex flex-wrap items-center gap-1 border-b border-border/70 pb-1 sm:border-b-0 sm:pb-0"
          >
            {STREAMS.map((s) => {
              const isActive = activeStream === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStream(s.id)}
                  className={`relative rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? "bg-accent text-primary"
                      : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sample Query Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {visibleSamples.map((item, idx) => (
            <motion.button
              key={item.question}
              type="button"
              disabled={disabled}
              onClick={() => onPickSample(item.question)}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: prefersReducedMotion ? 0 : idx * 0.04 }}
              className="group relative flex flex-col justify-between rounded-sm border border-border bg-card/75 p-4 text-left transition-all duration-150 hover:border-primary/60 hover:bg-card active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-medium tracking-wider uppercase text-primary">
                  {item.category}
                </span>
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 text-muted-foreground/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                />
              </div>

              <p className="mt-2.5 text-[13px] leading-relaxed text-foreground/90 transition-colors group-hover:text-foreground">
                {item.question}
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
