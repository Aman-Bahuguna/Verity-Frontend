import { CheckCircle2, Clock, FileWarning, Loader2, Sparkles } from "lucide-react";

const STATUS_STYLES = {
  uploaded: {
    label: "Queued",
    icon: Clock,
    classes: "border-border bg-secondary text-muted-foreground",
    spin: false,
  },
  processing: {
    label: "Converting to .md",
    icon: Loader2,
    classes: "border-primary/35 bg-accent/45 text-primary",
    spin: true,
  },
  analyzing: {
    label: "Mapping Topics",
    icon: Sparkles,
    classes: "border-primary/45 bg-accent/65 text-primary",
    spin: true,
  },
  ready: {
    label: "Ready to Study",
    icon: CheckCircle2,
    classes:
      "border-emerald-700/35 bg-emerald-50 text-emerald-900 dark:border-emerald-400/35 dark:bg-emerald-950/55 dark:text-emerald-200",
    spin: false,
  },
  failed: {
    label: "Needs Retry",
    icon: FileWarning,
    classes:
      "border-rose-700/35 bg-rose-50 text-rose-900 dark:border-rose-400/35 dark:bg-rose-950/55 dark:text-rose-200",
    spin: false,
  },
};

export function StatusBadge({ status }) {
  const cfg = STATUS_STYLES[status] || STATUS_STYLES.uploaded;
  const Icon = cfg.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium tracking-[0.06em] uppercase ${cfg.classes}`}
    >
      <Icon size={12} className={cfg.spin ? "animate-spin" : ""} aria-hidden="true" />
      {cfg.label}
    </span>
  );
}
