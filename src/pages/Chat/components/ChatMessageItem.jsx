import { Asterisk, ShieldAlert } from "lucide-react";
import { CopyButton } from "../../../components";
import { ProofSourceCard } from "./ProofSourceCard";

// Safe fenced-code-block renderer using pure React JSX escaping
function FormattedAcademicText({ text }) {
  const segments = String(text || "").split(/(```[\s\S]*?```)/g);
  return (
    <div className="space-y-3.5 text-[14px] leading-7 text-foreground/95">
      {segments.map((seg, idx) => {
        if (seg.startsWith("```") && seg.endsWith("```")) {
          const code = seg.replace(/^```[a-zA-Z0-9_-]*\n?/, "").replace(/```$/, "");
          return (
            <div key={idx} className="relative">
              <div className="absolute right-2.5 top-2.5 z-10">
                <CopyButton value={code.trim()} label="Copy code" compact />
              </div>
              <pre className="overflow-x-auto rounded-xl border border-border bg-card p-3.5 pr-14 font-mono text-xs leading-5 text-foreground">
                <code>{code}</code>
              </pre>
            </div>
          );
        }
        const trimmed = seg.trim();
        if (!trimmed) return null;
        return (
          <p key={idx} className="whitespace-pre-wrap break-words">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}

export function ChatMessageItem({ message }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[88%] rounded-2xl border border-border/70 bg-secondary px-4 py-2.5 text-sm leading-relaxed text-foreground sm:max-w-xl">
          <p className="whitespace-pre-wrap break-words">{message.text}</p>
        </div>
      </div>
    );
  }

  const citations = message.citations || [];
  const isNoMatch = message.status === "no_match";

  return (
    <article className="flex items-start gap-3.5">
      <div className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-card text-primary">
        <Asterisk size={15} />
      </div>

      <div className="min-w-0 flex-1 space-y-4">
        <div>
          <FormattedAcademicText text={message.text} />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            {isNoMatch ? (
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-amber-700/35 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-950 dark:border-amber-400/35 dark:bg-amber-950/55 dark:text-amber-200">
                <ShieldAlert size={13} />
                No reliable source matched this query
              </div>
            ) : (
              <span className="text-xs text-muted-foreground">
                {citations.length > 0
                  ? `${citations.length} verified ${citations.length === 1 ? "source" : "sources"}`
                  : "Grounded response"}
              </span>
            )}
            <CopyButton value={message.text} label="Copy" compact />
          </div>
        </div>

        {citations.length > 0 && (
          <section aria-label="Verified sources" className="grid gap-2 sm:grid-cols-2">
            {citations.map((cite, idx) => (
              <ProofSourceCard
                key={`${cite.url || cite.fileName || "src"}-${idx}`}
                citation={cite}
                index={idx}
                defaultExpanded={false}
              />
            ))}
          </section>
        )}
      </div>
    </article>
  );
}
