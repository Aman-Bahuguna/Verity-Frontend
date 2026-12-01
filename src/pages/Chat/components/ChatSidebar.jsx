import { useState } from "react";
import { Plus, Search, Trash2 } from "lucide-react";

export function ChatSidebar({
  threads,
  activeChatId,
  onNewInquiry,
  onSelectThread,
  onDeleteThread,
}) {
  const [filter, setFilter] = useState("");

  const visibleThreads = threads.filter((t) =>
    t.title.toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <aside
      aria-label="Academic inquiry history"
      className="flex h-full flex-col border-r border-border/70 bg-secondary/30"
    >
      <div className="space-y-2.5 p-3.5">
        <button
          type="button"
          onClick={onNewInquiry}
          className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground shadow-2xs transition-colors hover:border-primary/50 hover:bg-card/80 active:scale-[0.99]"
        >
          <span>New inquiry</span>
          <Plus size={14} className="text-muted-foreground" />
        </button>

        {threads.length > 4 && (
          <div className="flex items-center gap-2 rounded-lg border border-border/80 bg-background/70 px-2.5 py-1.5">
            <Search size={13} className="shrink-0 text-muted-foreground" />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter history…"
              aria-label="Filter past inquiries"
              className="w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
            />
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-2.5 pb-4">
        {visibleThreads.length === 0 ? (
          <p className="px-2 py-6 text-xs text-muted-foreground/80">
            {threads.length === 0 ? "Recent inquiries appear here." : "No matching inquiries."}
          </p>
        ) : (
          <ul className="space-y-0.5">
            {visibleThreads.map((t) => {
              const active = t._id === activeChatId;
              return (
                <li
                  key={t._id}
                  className={`group flex items-center justify-between gap-1 rounded-lg px-2.5 py-2 transition-colors ${
                    active
                      ? "bg-card text-foreground shadow-2xs ring-1 ring-border"
                      : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectThread(t._id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="truncate text-xs font-medium">{t.title}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteThread(t._id)}
                    aria-label={`Delete ${t.title}`}
                    className="shrink-0 rounded-md p-1.5 text-muted-foreground opacity-75 transition-opacity hover:text-rose-600 focus:opacity-100 lg:p-1 lg:opacity-0 lg:group-hover:opacity-100 dark:hover:text-rose-400"
                  >
                    <Trash2 size={13} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
