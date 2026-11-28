import { Award, Code2, Globe, GraduationCap, ShieldCheck } from "lucide-react";

const SAMPLE_ACADEMIC_QUERIES = [
  {
    category: "Algorithms & CS",
    question: "Why does QuickSort have O(n^2) worst-case time complexity while MergeSort guarantees O(n log n)?",
  },
  {
    category: "Programming & Debugging",
    question: "How does the JavaScript event loop handle microtasks (Promises) versus macrotasks (setTimeout)?",
  },
  {
    category: "Operating Systems",
    question: "What are the four Coffman conditions required for a deadlock in operating systems and how is it prevented?",
  },
  {
    category: "Machine Learning & Math",
    question: "What is the vanishing gradient problem in deep neural networks and how does ReLU or residual connections solve it?",
  },
];

export function EmptyChatHero({ onPickSample, disabled }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-10 text-center sm:py-14">
      <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent/45 px-3.5 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-primary">
        <ShieldCheck size={12} />
        Proof-Backed Academic Query Resolver
      </span>

      <h1 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.06] text-foreground">
        Every academic answer,{" "}
        <span className="italic text-primary">backed by verifiable proof.</span>
      </h1>

      <p className="mt-3 max-w-xl text-xs leading-6 text-muted-foreground sm:text-[13px]">
        Ask any computer science, mathematics, engineering, or research question. Verity resolves
        your query from authoritative sources and shows the exact passage, vote/citation proof, and
        origin link where every fact was picked from.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[10px] font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <Code2 size={11} className="text-amber-700" />
          Stack Overflow Accepted Answers
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <GraduationCap size={11} className="text-primary" />
          OpenAlex Peer-Reviewed Papers
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <Award size={11} className="text-rose-800" />
          arXiv Preprints
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1">
          <Globe size={11} className="text-primary" />
          Wikipedia Academic Reference
        </span>
      </div>

      <div className="mt-9 grid w-full gap-3 text-left sm:grid-cols-2">
        {SAMPLE_ACADEMIC_QUERIES.map((item) => (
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
