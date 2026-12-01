import { Activity, Database, FileCode2, Users } from "lucide-react";

export function AdminMetricsGrid({ overview }) {
  if (!overview) return null;

  const cards = [
    {
      label: "REGISTERED ACCOUNTS",
      value: overview.users.total,
      sub: `${overview.users.active} active · ${overview.users.admins} admin`,
      icon: Users,
    },
    {
      label: "INDEXED DOCUMENTS",
      value: overview.files.total,
      sub: `${overview.files.byStatus.ready || 0} ready · ${overview.files.byStatus.failed || 0} failed`,
      icon: Database,
    },
    {
      label: "GLOBAL DAILY SPEND CAP",
      value: `${overview.quota.aiCallsToday} / ${overview.quota.globalDailyCap}`,
      sub: `Mode: ${overview.quota.mlMode}`,
      icon: Activity,
    },
    {
      label: ".MD TOKENS SAVED",
      value: overview.tokenOptimization.estimatedTokensSaved.toLocaleString(),
      sub: `${overview.tokenOptimization.savedPercent}% average reduction`,
      icon: FileCode2,
    },
  ];

  return (
    <section
      aria-label="System overview metrics"
      className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border lg:grid-cols-4"
    >
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="bg-card p-4 sm:p-6">
            <div className="flex items-start justify-between gap-1.5 text-muted-foreground sm:items-center sm:gap-2">
              <span className="text-[9.5px] font-medium tracking-[0.1em] leading-tight sm:text-[10px] sm:tracking-[0.14em]">
                {item.label}
              </span>
              <Icon size={14} className="shrink-0 text-primary sm:size-[15px]" />
            </div>
            <p className="mt-3 font-display text-2xl leading-none tabular-nums sm:mt-4 sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground sm:mt-2 sm:text-xs">
              {item.sub}
            </p>
          </div>
        );
      })}
    </section>
  );
}
