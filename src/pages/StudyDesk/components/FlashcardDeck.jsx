import { useEffect, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Sparkles,
} from "lucide-react";
import { CopyButton } from "../../../components";

export function FlashcardDeck({
  activeTopic,
  cards,
  loadingCards,
  onToggleLearned,
  onStartFromBeginning,
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight" && index < cards.length - 1) {
        setIndex((i) => i + 1);
      } else if (e.key === "ArrowLeft" && index > 0) {
        setIndex((i) => i - 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, cards.length]);

  if (loadingCards) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 rounded-sm border border-border bg-card p-8 text-center">
        <Loader2 size={24} className="animate-spin text-primary" />
        <p className="font-display text-2xl">Preparing plain-language study cards…</p>
        <p className="max-w-sm text-xs text-muted-foreground">
          Cards are generated strictly from this topic's pages and cached in MongoDB so reopening is
          instant and costs zero tokens.
        </p>
      </div>
    );
  }

  if (!activeTopic || cards.length === 0) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-sm border border-border bg-card p-8 text-center">
        <Sparkles size={24} className="text-primary" />
        <h3 className="mt-4 font-display text-3xl">Choose how you want to study.</h3>
        <p className="mt-2 max-w-md text-xs leading-6 text-muted-foreground">
          Start from the first topic in order, or pick a specific syllabus topic on the left to
          generate grounded Q&amp;A cards with page citations.
        </p>
        <button
          type="button"
          onClick={onStartFromBeginning}
          className="mt-6 rounded-full bg-primary px-6 py-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground"
        >
          Start from the Beginning
        </button>
      </div>
    );
  }

  const card = cards[Math.min(index, cards.length - 1)];

  return (
    <section
      aria-label="Study cards"
      className="flex flex-col justify-between rounded-sm border border-border bg-card p-5 sm:p-8"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border pb-4">
          <div className="min-w-0">
            <p className="text-[10px] font-medium tracking-[0.14em] tabular-nums uppercase text-muted-foreground">
              ACTIVE TOPIC · CARD {index + 1} OF {cards.length}
            </p>
            <h3 className="mt-1 text-sm font-medium break-words text-primary">{activeTopic.name}</h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CopyButton
              value={`Q: ${card.question}\n\nA: ${card.answer} (Source: p. ${card.sourcePage})`}
              label="Copy card"
            />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-foreground">
              <BookOpen size={12} className="text-primary" />
              Source: p. {card.sourcePage}
            </span>
          </div>
        </div>

        <div className="mt-5 sm:mt-6">
          <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
            QUESTION
          </p>
          <h4 className="mt-2 font-display text-2xl leading-snug text-foreground sm:text-[34px]">
            {card.question}
          </h4>
        </div>

        <div className="mt-5 border-l-2 border-primary bg-background/75 p-4 sm:mt-6 sm:p-5">
          <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-primary">
            PLAIN-LANGUAGE EXPLANATION
          </p>
          <p className="mt-2 text-sm leading-7 text-foreground">{card.answer}</p>

          {card.keyPoints?.length > 0 && (
            <div className="mt-4 border-t border-border pt-3">
              <p className="text-[10px] font-medium tracking-[0.12em] uppercase text-muted-foreground">
                KEY POINTS TO REMEMBER
              </p>
              <ul className="mt-2 space-y-1.5">
                {card.keyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 border-t border-border pt-5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            aria-label="Previous card"
            className="inline-flex items-center justify-center gap-1 rounded-full border border-border px-3.5 py-2.5 text-xs transition-colors hover:bg-secondary disabled:opacity-40 sm:py-2"
          >
            <ChevronLeft size={14} />
            Prev
          </button>
          <button
            type="button"
            disabled={index >= cards.length - 1}
            onClick={() => setIndex((i) => Math.min(cards.length - 1, i + 1))}
            aria-label="Next card"
            className="inline-flex items-center justify-center gap-1 rounded-full border border-border px-3.5 py-2.5 text-xs transition-colors hover:bg-secondary disabled:opacity-40 sm:py-2"
          >
            Next
            <ChevronRight size={14} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onToggleLearned(card._id, !card.learned)}
          className={`no-print inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] sm:w-auto ${
            card.learned
              ? "border border-emerald-700/40 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-400/40 dark:bg-emerald-950/55 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
              : "bg-primary text-primary-foreground hover:bg-foreground"
          }`}
        >
          <Check size={14} />
          {card.learned ? "Learned (Click to Unmark)" : "Mark Card as Learned"}
        </button>
      </div>
    </section>
  );
}
