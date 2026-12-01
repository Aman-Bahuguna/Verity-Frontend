import { useEffect, useRef, useState } from "react";
import { Loader2, MessageSquarePlus, Send, Trash2 } from "lucide-react";
import { Alert, CopyButton } from "../../../components";
import { CitationDrawer } from "./CitationDrawer";

export function DoubtChatPanel({
  file,
  activeTopic,
  threads,
  activeChat,
  sending,
  error,
  onSelectThread,
  onNewThread,
  onDeleteThread,
  onSendQuestion,
}) {
  const [question, setQuestion] = useState("");
  const [includeWebProofs, setIncludeWebProofs] = useState(true);
  const endRef = useRef(null);
  const messages = activeChat?.messages || [];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, sending]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || sending) return;
    setQuestion("");
    onSendQuestion(trimmed, includeWebProofs ? "hybrid" : "files");
  }

  const starterPrompts = activeTopic
    ? [
      `Explain the main idea of ${activeTopic.name} in simple words.`,
      `What are the key terms on pages ${activeTopic.startPage}–${activeTopic.endPage}?`,
    ]
    : [`What is the main purpose of ${file.subject || "this material"}?`];

  return (
    <section
      aria-label="Grounded doubt chat"
      className="flex h-[min(540px,72dvh)] flex-col rounded-sm border border-border bg-card lg:h-[620px]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3.5 sm:px-5 sm:py-4">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
            GROUNDED DOUBT DESK
          </p>
          <div className="mt-1 flex items-center gap-2">
            {threads.length > 0 ? (
              <select
                aria-label="Select conversation thread"
                value={activeChat?._id || ""}
                onChange={(e) => {
                  if (e.target.value) onSelectThread(e.target.value);
                }}
                className="max-w-[180px] truncate rounded-sm border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground focus:border-primary focus:outline-none sm:max-w-[220px]"
              >
                {!activeChat && <option value="">Select conversation…</option>}
                {threads.map((t) => (
                  <option key={t._id} value={t._id}>
                    {t.title}
                  </option>
                ))}
              </select>
            ) : (
              <h3 className="font-display text-2xl leading-none">Ask Your Material</h3>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onNewThread}
            title="Start a fresh doubt thread"
            className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-[11px] font-medium hover:bg-secondary"
          >
            <MessageSquarePlus size={13} />
            New
          </button>
          {activeChat && (
            <button
              type="button"
              onClick={() => onDeleteThread(activeChat._id)}
              aria-label="Delete current conversation"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-rose-50 hover:text-rose-800 dark:hover:bg-rose-950/60 dark:hover:text-rose-300"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-1 border-b border-border bg-background/60 px-4 py-2 text-[11px] sm:px-5">
        <span className="text-muted-foreground">Evidence scope:</span>
        <button
          type="button"
          onClick={() => setIncludeWebProofs((v) => !v)}
          className="text-left font-medium text-primary underline decoration-primary/35 underline-offset-4"
        >
          {includeWebProofs
            ? "File + Reliable Web (Journals · PubMed · SE)"
            : "Strict Uploaded File Only"}
        </button>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
        {messages.length === 0 ? (
          <div className="space-y-4 py-4">
            <p className="text-xs leading-6 text-muted-foreground">
              Ask any follow-up doubt. Verity searches only your uploaded file and cites exact page
              numbers—or replies honestly when an answer isn't in your notes.
            </p>
            <div className="space-y-2">
              {starterPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={sending}
                  onClick={() => onSendQuestion(prompt, includeWebProofs ? "hybrid" : "files")}
                  className="block w-full rounded-sm border border-border bg-background px-3.5 py-2.5 text-left text-xs text-foreground transition-colors hover:border-primary hover:bg-secondary"
                >
                  "{prompt}"
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg._id || idx}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] rounded-sm px-4 py-3 text-xs leading-6 ${isUser
                      ? "bg-primary text-primary-foreground"
                      : "border-l-2 border-primary bg-secondary/70 text-foreground"
                    }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  {!isUser && (
                    <div className="mt-2 flex justify-end">
                      <CopyButton value={msg.text} label="Copy reply" compact />
                    </div>
                  )}
                </div>

                {!isUser && (
                  <CitationDrawer status={msg.status} citations={msg.citations} />
                )}
              </div>
            );
          })
        )}

        {sending && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 size={14} className="animate-spin text-primary" />
            Searching passages and verifying citations…
          </div>
        )}

        {error && <Alert variant="error">{error}</Alert>}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSubmit} className="border-t border-border p-4">
        <div className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 focus-within:border-primary">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={1000}
            disabled={sending}
            aria-label="Ask a grounded doubt"
            placeholder="Ask a question from this document…"
            className="min-w-0 flex-1 bg-transparent py-2 text-xs outline-none"
          />
          <button
            type="submit"
            disabled={!question.trim() || sending}
            aria-label="Send question"
            className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            <Send size={13} />
          </button>
        </div>
      </form>
    </section>
  );
}
