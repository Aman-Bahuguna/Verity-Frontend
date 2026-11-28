import { useState } from "react";
import {
  Award,
  Globe,
  GraduationCap,
  HeartPulse,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";

const STREAMS = [
  { id: "all", label: "All Streams" },
  { id: "med", label: "Medicine & Biology" },
  { id: "econ", label: "Economics & Commerce" },
  { id: "hum", label: "History, Law & Arts" },
  { id: "sci", label: "Physics, Chem & Math" },
  { id: "eng", label: "Engineering & Tech" },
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

  const visibleSamples =
    activeStream === "all"
      ? SAMPLE_ACADEMIC_QUERIES.slice(0, 4)
      : SAMPLE_ACADEMIC_QUERIES.filter((q) => q.stream === activeStream);

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-9 text-center sm:py-12">
      <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent/45 px-3.5 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-primary">
        <ShieldCheck size={12} />
        For Every Academic Discipline · Proof-Backed Answers
      </span>

      <h1 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] text-foreground">
        Every academic doubt,{" "}
        <span className="italic text-primary">resolved with proof.</span>
      </h1>

      <p className="mt-3 max-w-2xl text-xs leading-6 text-muted-foreground sm:text-[13px]">
        Built for students of Medicine, Sciences, Commerce, Humanities, Law, Mathematics, and
        Engineering. Verity resolves questions from peer-reviewed journals and trusted academic
        networks, showing the exact source and passage where every fact was picked from.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[10px] font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <GraduationCap size={11} className="text-primary" />
          250M+ Peer-Reviewed Journals (OpenAlex)
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <HeartPulse size={11} className="text-teal-700" />
          PubMed / NIH Medical
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <MessagesSquare size={11} className="text-indigo-700" />
          Stack Exchange University Network
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <Globe size={11} className="text-primary" />
          Wikipedia Encyclopedia
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <Award size={11} className="text-rose-800" />
          arXiv Preprints
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Filter sample questions by field of study"
        className="mt-7 flex flex-wrap justify-center gap-1.5"
      >
        {STREAMS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={activeStream === s.id}
            onClick={() => setActiveStream(s.id)}
            className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
              activeStream === s.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid w-full gap-3 text-left sm:grid-cols-2">
        {visibleSamples.map((item) => (
          <button
            key={item.question}
            type="button"
            disabled={disabled}
            onClick={() => onPickSample(item.question)}
            className="group rounded-sm border border-border bg-card p-4 text-left transition-colors hover:border-primary hover:bg-secondary/45 disabled:opacity-50"
          >
            <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-primary">
              {item.category}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-foreground group-hover:text-primary">
              {item.question}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
