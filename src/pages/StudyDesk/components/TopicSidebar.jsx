import { useState } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";

export function TopicSidebar({ topics, activeTopicId, loadingCards, onSelectTopic }) {
  const [mobileExpanded, setMobileExpanded] = useState(!activeTopicId);
  const activeTopic = topics.find((t) => t._id === activeTopicId);

  return (
    <aside
      aria-label="Detected syllabus topics"
      className="rounded-sm border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <div className="min-w-0">
          <p className="text-[10px] font-medium tracking-[0.15em] uppercase text-muted-foreground">
            SYLLABUS INDEX
          </p>
          <h2 className="mt-1 font-display text-2xl">Topics ({topics.length})</h2>
          {activeTopic && !mobileExpanded && (
            <p className="mt-0.5 truncate text-[11px] font-medium text-primary lg:hidden">
              Active: {activeTopic.name}
            </p>
          )}
        </div>
        {topics.length > 0 && (
          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            aria-expanded={mobileExpanded}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 text-[11px] font-medium text-foreground lg:hidden"
          >
            <span>{mobileExpanded ? "Hide" : "Browse"}</span>
            <ChevronDown
              size={13}
              className={`transition-transform duration-200 ${mobileExpanded ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      {topics.length === 0 ? (
        <p className="mt-4 text-xs text-muted-foreground">
          No distinct topics were detected in this file.
        </p>
      ) : (
        <ul className={`mt-3 divide-y divide-border ${mobileExpanded ? "block" : "hidden lg:block"}`}>
          {topics.map((topic, index) => {
            const isActive = topic._id === activeTopicId;
            const complete =
              topic.totalCards > 0 && topic.learnedCards === topic.totalCards;

            return (
              <li key={topic._id}>
                <button
                  type="button"
                  disabled={loadingCards}
                  onClick={() => {
                    setMobileExpanded(false);
                    onSelectTopic(topic._id);
                  }}
                  className={`w-full py-3.5 text-left transition-colors disabled:opacity-60 ${
                    isActive ? "text-primary" : "text-foreground hover:text-primary"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-medium text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-xs font-medium leading-5">
                      {topic.name}
                    </span>
                    {complete && (
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-emerald-700"
                        aria-label="Topic completed"
                      />
                    )}
                  </div>

                  <div className="mt-1.5 flex items-center justify-between pl-5 text-[10px] text-muted-foreground">
                    <span>
                      p. {topic.startPage}
                      {topic.endPage > topic.startPage ? `–${topic.endPage}` : ""}
                    </span>
                    <span>
                      {topic.totalCards > 0
                        ? `${topic.learnedCards || 0}/${topic.totalCards} learned`
                        : "Click to generate"}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
