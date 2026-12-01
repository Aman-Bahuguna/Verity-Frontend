import { Link } from "react-router-dom";
import { ArrowUpRight, FileText, RotateCcw, Trash2 } from "lucide-react";
import { StatusBadge } from "../../../components/layout/StatusBadge";

function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileCard({ file, onRetry, onRequestDelete }) {
  const isReady = file.status === "ready";
  const isFailed = file.status === "failed";
  const savedPct = file.tokenStats?.savedPercent || 0;

  return (
    <article className="flex flex-col justify-between rounded-sm border border-border bg-card p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-primary/55 hover:shadow-[0_12px_30px_-16px_rgba(24,40,66,0.22)] sm:p-6">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <StatusBadge status={file.status} />
          <div className="flex items-center gap-1.5 text-[10px] tracking-[0.1em] uppercase text-muted-foreground sm:gap-2">
            <span>{file.fileType}</span>
            <span>·</span>
            <span>{file.pageCount || 1} {file.pageCount === 1 ? "page" : "pages"}</span>
            <span>·</span>
            <span>{formatBytes(file.sizeBytes)}</span>
          </div>
        </div>

        <h3 className="mt-4 font-display text-2xl leading-snug break-words text-foreground sm:mt-5 sm:text-3xl">
          {file.subject || file.originalName}
        </h3>

        <p className="mt-1 flex items-center gap-1.5 truncate text-[11px] text-muted-foreground">
          <FileText size={12} className="shrink-0" />
          <span className="truncate">{file.originalName}</span>
        </p>

        {isReady && file.purpose && (
          <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted-foreground">
            {file.purpose}
          </p>
        )}

        {isFailed && (
          <p className="mt-3 rounded-sm border-l-2 border-rose-700 bg-rose-50/70 py-2 pl-3 text-xs text-rose-900 dark:border-rose-400 dark:bg-rose-950/55 dark:text-rose-200">
            {file.errorMessage || "Processing failed. Retry to re-index this document."}
          </p>
        )}

        {!isReady && !isFailed && (
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            Extracting clean Markdown with page anchors and mapping syllabus topics…
          </p>
        )}
      </div>

      <div className="mt-6 border-t border-border pt-4">
        {isReady && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-[11px] tabular-nums text-muted-foreground">
              <span>
                {file.topicCount || 0} topics · {file.learnedCards || 0}/{file.totalCards || 0} cards learned
              </span>
              <span className="font-medium text-foreground">{file.progressPercent || 0}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-primary transition-[width] duration-300"
                style={{ width: `${file.progressPercent || 0}%` }}
              />
            </div>
            {savedPct > 0 && (
              <p className="mt-2 text-[10px] tracking-[0.06em] text-primary">
                Converted to .md · {savedPct}% fewer tokens than raw binary
              </p>
            )}
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          {isReady ? (
            <Link
              to={`/study/${file._id}`}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-foreground"
            >
              Study & Ask Doubts
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          ) : isFailed ? (
            <button
              type="button"
              onClick={() => onRetry(file._id)}
              className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-xs font-medium text-primary hover:bg-secondary"
            >
              <RotateCcw size={13} />
              Retry Processing
            </button>
          ) : (
            <span className="text-[11px] text-muted-foreground">Indexing in background…</span>
          )}

          <button
            type="button"
            onClick={() => onRequestDelete(file)}
            aria-label={`Delete ${file.originalName}`}
            className="no-print rounded-full p-2.5 text-muted-foreground transition-colors hover:bg-rose-50 hover:text-rose-800 dark:hover:bg-rose-950/60 dark:hover:text-rose-300"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
