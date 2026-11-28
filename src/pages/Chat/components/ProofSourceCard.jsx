import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ChevronDown,
  Code2,
  FileText,
  Globe,
  GraduationCap,
  HeartPulse,
  MessagesSquare,
} from "lucide-react";
import { CopyButton } from "../../../components";

const SOURCE_META = {
  pubmed: {
    label: "PubMed · NIH Biomedical",
    icon: HeartPulse,
    pillClasses:
      "border-teal-700/35 bg-teal-50 text-teal-950 dark:border-teal-400/35 dark:bg-teal-950/55 dark:text-teal-200",
  },
  openalex: {
    label: "Peer-Reviewed Journal",
    icon: GraduationCap,
    pillClasses: "border-primary/35 bg-accent/55 text-primary dark:bg-primary/20",
  },
  stackexchange: {
    label: "Stack Exchange Academic",
    icon: MessagesSquare,
    pillClasses:
      "border-indigo-700/35 bg-indigo-50 text-indigo-950 dark:border-indigo-400/35 dark:bg-indigo-950/55 dark:text-indigo-200",
  },
  stackoverflow: {
    label: "Stack Overflow",
    icon: Code2,
    pillClasses:
      "border-amber-700/35 bg-amber-50 text-amber-950 dark:border-amber-400/35 dark:bg-amber-950/55 dark:text-amber-200",
  },
  arxiv: {
    label: "arXiv Research",
    icon: Award,
    pillClasses:
      "border-rose-800/30 bg-rose-50 text-rose-950 dark:border-rose-400/35 dark:bg-rose-950/55 dark:text-rose-200",
  },
  wikipedia: {
    label: "Wikipedia Reference",
    icon: Globe,
    pillClasses: "border-slate-500/30 bg-secondary text-foreground",
  },
  uploaded_file: {
    label: "Uploaded Coursework",
    icon: FileText,
    pillClasses:
      "border-emerald-700/35 bg-emerald-50 text-emerald-950 dark:border-emerald-400/35 dark:bg-emerald-950/55 dark:text-emerald-200",
  },
};

// Rule #8 XSS protection: allow ONLY safe http/https URLs for external proof links
function getSafeHref(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function ProofSourceCard({ citation, index, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const type = citation.sourceType || (citation.url ? "wikipedia" : "uploaded_file");
  const meta = SOURCE_META[type] || SOURCE_META.wikipedia;
  const Icon = meta.icon;
  const safeHref = getSafeHref(citation.url);
  const badgeNumber = citation.refNumber || index + 1;

  const displayTitle =
    citation.title || citation.fileName || citation.sourceLabel || "Verified Academic Source";
  const reliability =
    citation.reliabilityBadge ||
    (citation.page ? `Syllabus Page ${citation.page}` : "Verified Reference");

  return (
    <article className="rounded-sm border border-border bg-card p-3.5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary/45">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
            {badgeNumber}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${meta.pillClasses}`}
          >
            <Icon size={11} />
            {citation.sourceLabel || meta.label}
          </span>
          <span className="text-[10px] font-medium text-muted-foreground">{reliability}</span>
        </div>

        {safeHref && (
          <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary"
          >
            Verify Source Proof
            <ArrowUpRight size={12} />
          </a>
        )}
      </div>

      <h4 className="mt-2 text-xs font-semibold leading-5 text-foreground">{displayTitle}</h4>

      {(citation.author || citation.publishedYear || safeHref) && (
        <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
          {[
            citation.author,
            citation.publishedYear,
            safeHref ? new URL(safeHref).hostname.replace(/^www\./, "") : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      )}

      {citation.quote && (
        <div className="mt-2.5">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-primary"
          >
            <BookOpen size={11} />
            {expanded ? "Hide picked passage" : "Show exact passage picked from source"}
            <ChevronDown
              size={12}
              className={`transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </button>

          {expanded && (
            <blockquote className="mt-2 rounded-sm border-l-2 border-primary bg-background p-3 text-[11px] leading-5 text-muted-foreground">
              <p className="whitespace-pre-wrap">{citation.quote}</p>
              <div className="mt-2 flex justify-end">
                <CopyButton
                  value={`"${citation.quote}" — ${displayTitle}${safeHref ? ` (${safeHref})` : ""}`}
                  label="Copy citation"
                  compact
                />
              </div>
            </blockquote>
          )}
        </div>
      )}
    </article>
  );
}
