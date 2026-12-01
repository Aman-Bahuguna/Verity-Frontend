import { Link } from "react-router-dom";
import { BookOpen, Globe, Layers } from "lucide-react";

const MODES = [
  {
    id: "web",
    label: "Academic web",
    hint: "Peer-reviewed journals, PubMed, arXiv, Stack Exchange, and Wikipedia",
    icon: Globe,
  },
  {
    id: "hybrid",
    label: "Web + notes",
    hint: "Combines your uploaded coursework with verified web sources",
    icon: Layers,
  },
  {
    id: "files",
    label: "My file",
    hint: "Restricted strictly to pages of your selected document",
    icon: BookOpen,
  },
];

export function SourceScopeBar({
  sourceMode,
  onChangeSourceMode,
  readyFiles = [],
  selectedFileId,
  onChangeSelectedFileId,
}) {
  const needsFilePicker = sourceMode === "hybrid" || sourceMode === "files";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div
        className="inline-flex items-center rounded-full border border-border bg-background p-0.5"
        role="radiogroup"
        aria-label="Evidence source scope"
      >
        {MODES.map((m) => {
          const Icon = m.icon;
          const active = sourceMode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={active}
              title={m.hint}
              onClick={() => onChangeSourceMode(m.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? "bg-card text-foreground shadow-2xs ring-1 ring-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={12} className={active ? "text-primary" : ""} aria-hidden="true" />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {needsFilePicker && (
        <div className="flex items-center">
          {readyFiles.length === 0 ? (
            <Link
              to="/dashboard"
              className="rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-primary transition-colors hover:bg-secondary"
            >
              Upload file in Library
            </Link>
          ) : (
            <select
              id="chat-file-select"
              aria-label="Select coursework file"
              value={selectedFileId || ""}
              onChange={(e) => onChangeSelectedFileId(e.target.value || null)}
              className="max-w-[190px] truncate rounded-full border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-primary/40 focus:border-primary focus:outline-none"
            >
              <option value="">Choose file…</option>
              {readyFiles.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.subject || f.originalName}
                </option>
              ))}
            </select>
          )}
        </div>
      )}
    </div>
  );
}
