import { useState } from "react";
import { MessageSquare, Plus, Search, Trash2 } from "lucide-react";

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
      className="flex h-full flex-col border-r border-border bg-card"
    >
      <div className="space-y-3 border-b border-border p-4">
        <button
          type="button"
          onClick={onNewInquiry}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground"
        >
          <Plus size={14} />
          New Academic Query
        </button>

        <div className="flex items-center gap-2 rounded-sm border border-border bg-background px-3 py-1.5">
          <Search size={13} className="text-muted-foreground" />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter past inquiries…"
            aria-label="Filter past inquiries"
            className="w-full bg-transparent text-xs outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2.5">
        {visibleThreads.length === 0 ? (
          <p className="px-3 py-8 text-center text-xs text-muted-foreground">
            No saved inquiries yet. Ask a question to begin.
          </p>
        ) : (
          <ul className="space-y-1">
            {visibleThreads.map((t) => {
              const active = t._id === activeChatId;
              return (
                <li
                  key={t._id}
                  className={`group flex items-center justify-between gap-1 rounded-sm px-3 py-2.5 transition-colors ${
                    active ? "bg-secondary text-primary" : "hover:bg-secondary/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectThread(t._id)}
                    className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
                  >
                    <MessageSquare size={13} className="mt-0.5 shrink-0 text-primary" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium">{t.title}</p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                        {t.sourceMode || "web"} · {t.messageCount || 0} msgs
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteThread(t._id)}
                    aria-label={`Delete ${t.title}`}
                    className="rounded-sm p-1.5 text-muted-foreground opacity-0 transition-opacity hover:text-rose-800 group-hover:opacity-100 focus:opacity-100"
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
