import { Compass, ListOrdered, MessageSquareText, Sparkles } from "lucide-react";

export function StudyModeSelector({
  hasActiveTopic,
  loadingCards,
  onStartFromBeginning,
  mobileTab,
  onChangeMobileTab,
}) {
  return (
    <div className="flex flex-col items-stretch justify-between gap-3 rounded-sm border border-border bg-card p-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:p-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={loadingCards}
          onClick={onStartFromBeginning}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground disabled:opacity-60 sm:w-auto sm:py-2"
        >
          <Compass size={14} />
          {hasActiveTopic ? "Restart from Topic 01" : "Start from the Beginning"}
        </button>
        <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:inline-flex">
          <ListOrdered size={14} className="text-primary" />
          Or select any specific syllabus topic from the left index
        </span>
      </div>

      <div className="grid grid-cols-2 rounded-full border border-border bg-background p-1 sm:flex xl:hidden">
        <button
          type="button"
          onClick={() => onChangeMobileTab("cards")}
          className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
            mobileTab === "cards"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Sparkles size={13} />
          Study Cards
        </button>
        <button
          type="button"
          onClick={() => onChangeMobileTab("chat")}
          className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
            mobileTab === "chat"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <MessageSquareText size={13} />
          Doubt Chat
        </button>
      </div>
    </div>
  );
}
