import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { Asterisk } from "lucide-react";

export function ProtectedRoute() {
  const { user, initialized } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!initialized) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background text-foreground">
        <Asterisk size={32} className="animate-spin text-primary" />
        <p className="text-xs tracking-[0.16em] text-muted-foreground">
          OPENING YOUR STUDY DESK…
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/sign-in" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
