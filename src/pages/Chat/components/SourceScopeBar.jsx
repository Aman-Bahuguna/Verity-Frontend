import { BookOpen, Globe, Layers } from "lucide-react";

const MODES = [
  {
    id: "web",
    label: "Reliable Academic Web",
    hint: "Peer-Reviewed Journals · PubMed · Stack Exchange · Wikipedia · arXiv",
    icon: Globe,
  },
  {
    id: "hybrid",
    label: "Hybrid (Web + My Notes)",
    hint: "Combines your uploaded syllabus + verified internet proofs",
    icon: Layers,
  },
  {
    id: "files",
    label: "My Uploaded File Only",
    hint: "Strictly restricted to pages of your chosen document",
    icon: BookOpen,
  },
];

export function SourceScopeBar({
  sourceMode,
  onChangeSourceMode,
  readyFiles,
  selectedFileId,
  onChangeSelectedFileId,
}) {
  const needsFilePicker = sourceMode === "hybrid" || sourceMode === "files";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-5 py-3 sm:px-7">
      <div className="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label="Evidence source scope">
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
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={12} />
              {m.label}
            </button>
          );
        })}
      </div>

      {needsFilePicker && (
        <div className="flex items-center gap-2">
          <label htmlFor="chat-file-select" className="text-[11px] text-muted-foreground">
            Coursework:
          </label>
          {readyFiles.length === 0 ? (
            <span className="text-[11px] text-amber-900 dark:text-amber-300">
              No ready uploads yet (upload in Study Library)
            </span>
          ) : (
            <select
              id="chat-file-select"
              value={selectedFileId || ""}
              onChange={(e) => onChangeSelectedFileId(e.target.value || null)}
              className="max-w-[230px] truncate rounded-sm border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
            >
              <option value="">Choose uploaded file…</option>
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
