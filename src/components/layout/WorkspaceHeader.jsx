import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Asterisk, BookMarked, LogOut, MessageSquareText, ShieldCheck, Sparkles } from "lucide-react";
import { signOutUser } from "../../store/slices/authSlice";
import { resetLibrary } from "../../store/slices/librarySlice";
import { clearStudyWorkspace } from "../../store/slices/studySlice";
import { clearChatState } from "../../store/slices/chatSlice";

export function WorkspaceHeader() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, usage } = useSelector((state) => state.auth);

  const dailyLimit = user?.dailyQueryLimit || 50;
  const usedToday = usage?.queriesCount || 0;

  async function handleSignOut() {
    await dispatch(signOutUser());
    dispatch(resetLibrary());
    dispatch(clearStudyWorkspace());
    dispatch(clearChatState());
    navigate("/sign-in", { replace: true });
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-10 lg:px-14">
        <div className="flex items-center gap-8">
          <Link to="/" className="inline-flex items-center gap-2" aria-label="Verity home">
            <Asterisk size={26} strokeWidth={1.5} className="text-primary" />
            <span className="font-display text-[32px] leading-none tracking-[-0.02em]">
              verity<span className="text-primary">.</span>
            </span>
          </Link>

          <nav aria-label="Study workspace" className="flex items-center gap-4 sm:gap-6">
            <NavLink
              to="/chat"
              className={({ isActive }) =>
                `inline-flex items-center gap-2 border-b-2 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`
              }
            >
              <MessageSquareText size={14} />
              Academic Chat
            </NavLink>

            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `inline-flex items-center gap-2 border-b-2 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`
              }
            >
              <BookMarked size={14} />
              Study Library
            </NavLink>

            {user?.role === "admin" && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `inline-flex items-center gap-2 border-b-2 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                <ShieldCheck size={14} />
                Admin Console
              </NavLink>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <div
            title="Daily grounded AI query allowance"
            className="hidden items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] text-muted-foreground sm:inline-flex"
          >
            <Sparkles size={13} className="text-primary" />
            <span>
              Quota: <strong className="font-semibold text-foreground">{usedToday}</strong> / {dailyLimit}
            </span>
          </div>

          <div className="hidden border-l border-border pl-4 text-right lg:block">
            <p className="text-xs font-medium leading-none">{user?.name}</p>
            <p className="mt-1 text-[10px] tracking-[0.08em] uppercase text-muted-foreground">
              {user?.role}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-secondary"
          >
            <LogOut size={14} />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
