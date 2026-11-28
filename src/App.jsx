import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { MotionConfig } from "motion/react";
import { Asterisk } from "lucide-react";
import Landing from "./pages/Landing";
import { AuthLayout, SignIn, SignUp } from "./pages/Auth";
import { ProtectedRoute } from "./guards/ProtectedRoute";
import { AdminRoute } from "./guards/AdminRoute";
import { BackToTop, CommandPalette, CookieBanner, ToastProvider } from "./components";
import { bootstrapAuth } from "./store/slices/authSlice";

const DashboardPage = lazy(() => import("./pages/Dashboard"));
const StudyDeskPage = lazy(() => import("./pages/StudyDesk"));
const ChatPage = lazy(() => import("./pages/Chat"));
const AdminPage = lazy(() => import("./pages/Admin"));

function RouteFallback() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 bg-background text-foreground">
      <Asterisk size={28} className="animate-spin text-primary" />
      <p className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
        Loading workspace…
      </p>
    </div>
  );
}

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Landing />} />

            <Route element={<AuthLayout />}>
              <Route path="/sign-in" element={<SignIn />} />
              <Route path="/sign-up" element={<SignUp />} />
              <Route path="/login" element={<Navigate to="/sign-in" replace />} />
              <Route path="/signup" element={<Navigate to="/sign-up" replace />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/study/:fileId" element={<StudyDeskPage />} />
            </Route>

            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <CommandPalette />
        <BackToTop />
        <CookieBanner />
      </ToastProvider>
    </MotionConfig>
  );
}
