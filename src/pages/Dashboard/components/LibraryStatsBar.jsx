import { BookOpen, CheckCircle2, FileCode2, Layers } from "lucide-react";

export function LibraryStatsBar({ files }) {
  const readyFiles = files.filter((f) => f.status === "ready");
  const totalTopics = files.reduce((sum, f) => sum + (f.topicCount || 0), 0);
  const totalCards = files.reduce((sum, f) => sum + (f.totalCards || 0), 0);
  const learnedCards = files.reduce((sum, f) => sum + (f.learnedCards || 0), 0);
  const masteryPct = totalCards > 0 ? Math.round((learnedCards / totalCards) * 100) : 0;

  const avgSavedPct =
    readyFiles.length > 0
      ? Math.round(
          readyFiles.reduce((sum, f) => sum + (f.tokenStats?.savedPercent || 0), 0) /
            readyFiles.length
        )
      : 0;

  const stats = [
    {
      label: "UPLOADED MATERIALS",
      value: files.length,
      sub: `${readyFiles.length} indexed & ready`,
      icon: BookOpen,
    },
    {
      label: "DETECTED TOPICS",
      value: totalTopics,
      sub: "Auto-mapped syllabus units",
      icon: Layers,
    },
    {
      label: "CARD MASTERY",
      value: `${masteryPct}%`,
      sub: `${learnedCards} of ${totalCards} cards learned`,
      icon: CheckCircle2,
    },
    {
      label: ".MD TOKEN SAVINGS",
      value: avgSavedPct > 0 ? `-${avgSavedPct}%` : "Active",
      sub: "PDF/PPTX/DOCX -> Markdown",
      icon: FileCode2,
    },
  ];

  return (
    <section
      aria-label="Study metrics"
      className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border lg:grid-cols-4"
    >
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="flex flex-col justify-between bg-card p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 text-muted-foreground">
              <span className="text-[10px] font-medium tracking-[0.14em]">{item.label}</span>
              <Icon size={15} className="text-primary" />
            </div>
            <p className="mt-4 font-display text-4xl leading-none tabular-nums text-foreground sm:text-[42px]">
              {item.value}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{item.sub}</p>
          </div>
        );
      })}
    </section>
  );
}
