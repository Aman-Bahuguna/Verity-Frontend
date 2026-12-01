import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RefreshCw } from "lucide-react";
import { Alert, ConfirmDialog, useToast } from "../../components";
import { WorkspaceHeader } from "../../components/layout/WorkspaceHeader";
import {
  fetchAdminOverviewApi,
  fetchAdminUsersApi,
  updateAdminUserApi,
} from "../../api/admin.api";
import { extractApiError } from "../../api/client";
import { AdminMetricsGrid } from "./components/AdminMetricsGrid";
import { AdminUsersTable } from "./components/AdminUsersTable";

export default function AdminPage() {
  const { user } = useSelector((state) => state.auth);
  const { toast } = useToast();

  const [overview, setOverview] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);
  const [applyingAction, setApplyingAction] = useState(false);

  const fetchTelemetry = useCallback(async () => {
    try {
      const [ov, list] = await Promise.all([
        fetchAdminOverviewApi(),
        fetchAdminUsersApi(),
      ]);
      setOverview(ov);
      setUsers(list);
      setError(null);
    } catch (err) {
      setError(extractApiError(err, "Unable to load admin telemetry."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = "Admin Console · Verity";
    fetchTelemetry();
  }, [fetchTelemetry]);

  function handleRefresh() {
    setLoading(true);
    fetchTelemetry();
  }

  async function applyUserPatch(userId, patch) {
    try {
      const updated = await updateAdminUserApi(userId, patch);
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...updated } : u)));
      toast({
        variant: "success",
        title: "Account updated",
        message: `${updated.email} settings saved.`,
      });
    } catch (err) {
      toast({
        variant: "error",
        title: "Update rejected",
        message: extractApiError(err),
      });
    }
  }

  function handleRequestUpdateUser(targetUser, patch) {
    if (patch.isActive === false) {
      setPendingAction({
        userId: targetUser.id,
        patch,
        destructive: true,
        confirmLabel: "Suspend account",
        title: "Suspend scholar account?",
        description: `Suspending ${targetUser.email} immediately revokes workspace access until re-activated by an administrator.`,
      });
      return;
    }
    if (patch.role === "admin") {
      setPendingAction({
        userId: targetUser.id,
        patch,
        destructive: false,
        confirmLabel: "Grant admin role",
        title: "Grant administrator privileges?",
        description: `Promoting ${targetUser.email} allows full visibility into system telemetry, quotas, and user governance.`,
      });
      return;
    }
    applyUserPatch(targetUser.id, patch);
  }

  async function handleConfirmPendingAction() {
    if (!pendingAction) return;
    setApplyingAction(true);
    await applyUserPatch(pendingAction.userId, pendingAction.patch);
    setApplyingAction(false);
    setPendingAction(null);
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <WorkspaceHeader />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 focus:outline-none sm:space-y-8 sm:px-10 sm:py-9 lg:px-14"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5 sm:pb-6">
          <div>
            <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-primary">
              SERVER-VERIFIED GOVERNANCE
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl">Admin Monitoring Console</h1>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="no-print inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium transition-[background-color,border-color,transform] duration-150 hover:border-primary/60 hover:bg-secondary active:scale-[0.97] disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            Refresh Telemetry
          </button>
        </div>

        {error && <Alert variant="error">{error}</Alert>}

        {loading && !overview ? (
          <div className="space-y-8" aria-busy="true" aria-label="Loading admin telemetry">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-32 animate-pulse bg-card p-6" />
              ))}
            </div>
            <div className="h-72 animate-pulse rounded-sm border border-border bg-card" />
          </div>
        ) : (
          <>
            <AdminMetricsGrid overview={overview} />

            <AdminUsersTable
              users={users}
              currentAdminId={user?.id}
              onUpdateUser={handleRequestUpdateUser}
            />
          </>
        )}
      </main>

      <ConfirmDialog
        open={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        onConfirm={handleConfirmPendingAction}
        pending={applyingAction}
        destructive={Boolean(pendingAction?.destructive)}
        confirmLabel={pendingAction?.confirmLabel}
        title={pendingAction?.title || ""}
        description={pendingAction?.description || ""}
      />
    </div>
  );
}
