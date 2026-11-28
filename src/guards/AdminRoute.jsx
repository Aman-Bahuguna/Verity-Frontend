import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { Asterisk } from "lucide-react";

// Rule #4: Route guard backed by server-verified /api/auth/me role (plus server requireAdmin on all API calls)
export function AdminRoute() {
  const { user, initialized } = useSelector((state) => state.auth);

  if (!initialized) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background text-foreground">
        <Asterisk size={32} className="animate-spin text-primary" />
        <p className="text-xs tracking-[0.16em] text-muted-foreground">
          VERIFYING ADMIN PRIVILEGES…
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
