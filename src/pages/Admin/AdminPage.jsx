import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RefreshCw } from "lucide-react";
import { Alert, useToast } from "../../components";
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

  async function handleUpdateUser(userId, patch) {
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

  return (
    <div className="min-h-svh bg-background text-foreground">
      <WorkspaceHeader />

      <main className="mx-auto max-w-[1440px] space-y-8 px-5 py-9 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-primary">
              SERVER-VERIFIED GOVERNANCE
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">Admin Monitoring Console</h1>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium hover:bg-secondary disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            Refresh Telemetry
          </button>
        </div>

        {error && <Alert variant="error">{error}</Alert>}

        <AdminMetricsGrid overview={overview} />

        <AdminUsersTable
          users={users}
          currentAdminId={user?.id}
          onUpdateUser={handleUpdateUser}
        />
      </main>
    </div>
  );
}
