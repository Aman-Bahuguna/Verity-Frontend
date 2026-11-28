import { ShieldAlert } from "lucide-react";
import { ProofSourceCard } from "../../Chat/components/ProofSourceCard";

export function CitationDrawer({ status, citations = [] }) {
  if (status === "no_match") {
    return (
      <div className="mt-2 inline-flex items-center gap-1.5 rounded-sm border border-amber-700/35 bg-amber-50/80 px-2.5 py-1 text-[10px] font-medium text-amber-900 dark:border-amber-400/35 dark:bg-amber-950/55 dark:text-amber-200">
        <ShieldAlert size={12} />
        Strict Grounding Active · Refused to guess without verified proof
      </div>
    );
  }

  if (!citations.length) return null;

  return (
    <div className="mt-2.5 w-full space-y-2">
      <p className="text-[10px] font-semibold tracking-[0.1em] uppercase text-primary">
        Picked From ({citations.length} {citations.length === 1 ? "Source" : "Sources"})
      </p>
      {citations.map((cite, idx) => (
        <ProofSourceCard
          key={`${cite.url || cite.page || idx}-${idx}`}
          citation={cite}
          index={idx}
        />
      ))}
    </div>
  );
}
