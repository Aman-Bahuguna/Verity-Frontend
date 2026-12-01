import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ChatComposer } from "./ChatComposer";

const STARTER_QUERIES = [
  {
    field: "Physiology",
    question: "How does ventricular preload regulate stroke volume under the Frank-Starling law?",
  },
  {
    field: "Macroeconomics",
    question: "How does central bank monetary policy shift inflation along the Phillips Curve?",
  },
  {
    field: "Jurisprudence",
    question: "How does Stare Decisis operate in common law systems compared to civil law?",
  },
  {
    field: "Thermodynamics",
    question: "Why does entropy increase in isolated systems according to the Second Law?",
  },
];

export function EmptyChatHero({
  sending,
  sourceMode,
  onChangeSourceMode,
  readyFiles,
  selectedFileId,
  onChangeSelectedFileId,
  onSend,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      aria-label="Academic inquiry starter"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex w-full max-w-2xl flex-col justify-center"
    >
      <div className="mb-6 text-center">
        <h1 className="font-display text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
          What would you like to verify?
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Answers cite exact passages from peer-reviewed journals, PubMed, arXiv, or your notes.
        </p>
      </div>

      <ChatComposer
        centered
        sending={sending}
        sourceMode={sourceMode}
        onChangeSourceMode={onChangeSourceMode}
        readyFiles={readyFiles}
        selectedFileId={selectedFileId}
        onChangeSelectedFileId={onChangeSelectedFileId}
        onSend={onSend}
      />

      <div className="mt-7">
        <ul
          aria-label="Sample academic questions"
          className="divide-y divide-border/60 border-y border-border/60"
        >
          {STARTER_QUERIES.map((item) => (
            <li key={item.question}>
              <button
                type="button"
                disabled={sending}
                onClick={() => onSend(item.question)}
                className="group flex w-full items-center justify-between gap-4 py-3 text-left transition-colors disabled:pointer-events-none disabled:opacity-50"
              >
                <span className="text-[13px] leading-snug text-muted-foreground transition-colors group-hover:text-foreground">
                  {item.question}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground/70 transition-colors group-hover:text-primary">
                  <span className="hidden sm:inline">{item.field}</span>
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}
