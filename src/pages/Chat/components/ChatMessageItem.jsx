import { Asterisk, ShieldAlert, ShieldCheck } from "lucide-react";
import { ProofSourceCard } from "./ProofSourceCard";

// Safe fenced-code-block renderer using pure React JSX escaping
function FormattedAcademicText({ text }) {
  const segments = String(text || "").split(/(```[\s\S]*?```)/g);
  return (
    <div className="space-y-3 text-[13px] leading-7 text-foreground">
      {segments.map((seg, idx) => {
        if (seg.startsWith("```") && seg.endsWith("```")) {
          const code = seg.replace(/^```[a-zA-Z0-9_-]*\n?/, "").replace(/```$/, "");
          return (
            <pre
              key={idx}
              className="overflow-x-auto rounded-sm border border-border bg-background p-3.5 font-mono text-xs leading-5 text-foreground"
            >
              <code>{code}</code>
            </pre>
          );
        }
        const trimmed = seg.trim();
        if (!trimmed) return null;
        return (
          <p key={idx} className="whitespace-pre-wrap">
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
        <div className="max-w-2xl rounded-sm bg-primary px-5 py-3.5 text-[13px] leading-6 text-primary-foreground">
          <p className="whitespace-pre-wrap">{message.text}</p>
        </div>
      </div>
    );
  }

  const citations = message.citations || [];
  const isNoMatch = message.status === "no_match";

  return (
    <div className="flex items-start gap-3.5">
      <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-card text-primary">
        <Asterisk size={17} />
      </div>

      <div className="min-w-0 flex-1 space-y-4">
        <div className="rounded-sm border border-border bg-card p-5">
          <FormattedAcademicText text={message.text} />

          {isNoMatch && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-amber-700/35 bg-amber-50 px-3 py-1.5 text-[11px] font-medium text-amber-950">
              <ShieldAlert size={13} />
              Unverified claim prevented — no reliable source matched this query
            </div>
          )}
        </div>

        {citations.length > 0 && (
          <section aria-label="Sources and proofs picked for this answer" className="space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.1em] uppercase text-primary">
              <ShieldCheck size={14} />
              Where This Information Was Picked From ({citations.length}{" "}
              {citations.length === 1 ? "Verified Proof" : "Verified Proofs"})
            </div>

            <div className="grid gap-2.5 md:grid-cols-2">
              {citations.map((cite, idx) => (
                <ProofSourceCard
                  key={`${cite.url || cite.fileName || "src"}-${idx}`}
                  citation={cite}
                  index={idx}
                  defaultExpanded={idx === 0}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
