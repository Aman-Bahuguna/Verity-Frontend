import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, FileCode2 } from "lucide-react";

export function SubjectBanner({ file }) {
  const progress = file.progressPercent || 0;
  const savedPct = file.tokenStats?.savedPercent || 0;

  return (
    <section className="border-b border-border bg-card">
      <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-10 sm:py-7 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <Link
            to="/dashboard"
            className="group inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft
              size={14}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Study Library
          </Link>

          <div className="flex flex-wrap items-center gap-1.5 text-[10px] tracking-[0.1em] uppercase text-muted-foreground sm:gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 sm:px-3">
              <BookOpen size={11} className="text-primary" />
              {file.fileType} · {file.pageCount || 1} pages
            </span>
            {savedPct > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-accent/40 px-2.5 py-1 text-primary sm:px-3">
                <FileCode2 size={11} />
                .md indexed (-{savedPct}% tokens)
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-6 lg:grid-cols-[1fr_280px] lg:items-end">
          <div className="min-w-0">
            <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-primary">
              DETECTED SUBJECT & PURPOSE
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,3.2rem)] leading-[1.08] break-words">
              {file.subject || file.originalName}
            </h1>
            {file.purpose && (
              <p className="mt-2 max-w-3xl text-xs leading-6 text-muted-foreground sm:text-[13px]">
                {file.purpose}
              </p>
            )}
          </div>

          <div className="rounded-sm border border-border bg-background p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Overall Mastery</span>
              <span className="font-semibold text-foreground">{progress}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-primary transition-[width] duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">
              {file.learnedCards || 0} of {file.totalCards || 0} generated cards marked learned
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
