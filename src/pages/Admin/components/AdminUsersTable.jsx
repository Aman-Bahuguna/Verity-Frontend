const QUOTA_PRESETS = [25, 50, 100, 250, 500];

export function AdminUsersTable({ users, currentAdminId, onUpdateUser }) {
  return (
    <section className="overflow-hidden rounded-sm border border-border bg-card">
      <div className="border-b border-border px-4 py-4 sm:px-6">
        <h2 className="font-display text-2xl">Accounts &amp; Spend Quotas</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Server-enforced role privileges, per-user daily AI query caps, and account status.
        </p>
      </div>

      {/* Mobile card list */}
      <div className="divide-y divide-border md:hidden">
        {users.map((u) => {
          const isSelf = u.id === currentAdminId;
          return (
            <div key={u.id} className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{u.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{u.email}</p>
                </div>
                <button
                  type="button"
                  disabled={isSelf}
                  onClick={() => onUpdateUser(u, { isActive: !u.isActive })}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition-colors disabled:opacity-40 ${
                    u.isActive
                      ? "border border-emerald-700/35 bg-emerald-50 text-emerald-900 dark:border-emerald-400/35 dark:bg-emerald-950/55 dark:text-emerald-200"
                      : "border border-rose-700/35 bg-rose-50 text-rose-900 dark:border-rose-400/35 dark:bg-rose-950/55 dark:text-rose-200"
                  }`}
                >
                  {u.isActive ? "Active" : "Suspended"}
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs text-muted-foreground tabular-nums">
                <span>Files: <strong className="text-foreground">{u.filesCount}</strong></span>
                <span>
                  Today: <strong className="text-foreground">{u.queriesToday}</strong> / {u.dailyQueryLimit}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="flex flex-col gap-1 text-[10px] tracking-[0.08em] uppercase text-muted-foreground">
                  <span>Role</span>
                  <select
                    aria-label={`Role for ${u.email}`}
                    disabled={isSelf}
                    value={u.role}
                    onChange={(e) => onUpdateUser(u, { role: e.target.value })}
                    className="rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs text-foreground disabled:opacity-50"
                  >
                    <option value="learner">learner</option>
                    <option value="admin">admin</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1 text-[10px] tracking-[0.08em] uppercase text-muted-foreground">
                  <span>Daily Cap</span>
                  <select
                    aria-label={`Daily query cap for ${u.email}`}
                    value={u.dailyQueryLimit}
                    onChange={(e) =>
                      onUpdateUser(u, { dailyQueryLimit: Number(e.target.value) })
                    }
                    className="rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs tabular-nums text-foreground"
                  >
                    {QUOTA_PRESETS.map((cap) => (
                      <option key={cap} value={cap}>
                        {cap} / day
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-border bg-background/70 text-[10px] tracking-[0.12em] uppercase text-muted-foreground">
              <th className="px-6 py-3.5">Scholar</th>
              <th className="px-4 py-3.5">Role</th>
              <th className="px-4 py-3.5">Files</th>
              <th className="px-4 py-3.5">Today&apos;s Queries</th>
              <th className="px-4 py-3.5">Daily Cap</th>
              <th className="px-6 py-3.5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((u) => {
              const isSelf = u.id === currentAdminId;
              return (
                <tr key={u.id} className="transition-colors hover:bg-secondary/35">
                  <td className="px-6 py-4">
                    <p className="font-medium text-foreground">{u.name}</p>
                    <p className="text-[11px] text-muted-foreground">{u.email}</p>
                  </td>
                  <td className="px-4 py-4">
                    <select
                      aria-label={`Role for ${u.email}`}
                      disabled={isSelf}
                      value={u.role}
                      onChange={(e) => onUpdateUser(u, { role: e.target.value })}
                      className="rounded-sm border border-border bg-background px-2.5 py-1 text-xs disabled:opacity-50"
                    >
                      <option value="learner">learner</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="px-4 py-4 tabular-nums text-muted-foreground">{u.filesCount}</td>
                  <td className="px-4 py-4 tabular-nums text-muted-foreground">
                    {u.queriesToday} / {u.dailyQueryLimit}
                  </td>
                  <td className="px-4 py-4">
                    <select
                      aria-label={`Daily query cap for ${u.email}`}
                      value={u.dailyQueryLimit}
                      onChange={(e) =>
                        onUpdateUser(u, { dailyQueryLimit: Number(e.target.value) })
                      }
                      className="rounded-sm border border-border bg-background px-2.5 py-1 text-xs tabular-nums"
                    >
                      {QUOTA_PRESETS.map((cap) => (
                        <option key={cap} value={cap}>
                          {cap} / day
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      disabled={isSelf}
                      onClick={() => onUpdateUser(u, { isActive: !u.isActive })}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors disabled:opacity-40 ${
                        u.isActive
                          ? "border border-emerald-700/35 bg-emerald-50 text-emerald-900 hover:bg-rose-50 hover:text-rose-900 dark:border-emerald-400/35 dark:bg-emerald-950/55 dark:text-emerald-200 dark:hover:bg-rose-950/60 dark:hover:text-rose-200"
                          : "border border-rose-700/35 bg-rose-50 text-rose-900 hover:bg-emerald-50 hover:text-emerald-900 dark:border-rose-400/35 dark:bg-rose-950/55 dark:text-rose-200 dark:hover:bg-emerald-950/60 dark:hover:text-emerald-200"
                      }`}
                    >
                      {u.isActive ? "Active" : "Suspended"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
