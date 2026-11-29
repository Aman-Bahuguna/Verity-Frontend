import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "motion/react";
import {
  BookMarked,
  LogOut,
  Menu,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { ThemeToggle, VerityBrandMark, openCommandPalette } from "../index";
import { signOutUser } from "../../store/slices/authSlice";
import { resetLibrary } from "../../store/slices/librarySlice";
import { clearStudyWorkspace } from "../../store/slices/studySlice";
import { clearChatState } from "../../store/slices/chatSlice";

export function WorkspaceHeader() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, usage } = useSelector((state) => state.auth);
  const [mobileOpen, setMobileOpen] = useState(false);

  const dailyLimit = user?.dailyQueryLimit || 50;
  const usedToday = usage?.queriesCount || 0;

  async function handleSignOut() {
    setMobileOpen(false);
    await dispatch(signOutUser());
    dispatch(resetLibrary());
    dispatch(clearStudyWorkspace());
    dispatch(clearChatState());
    navigate("/sign-in", { replace: true });
  }

  return (
    <>
      <a
        href="#main-content"
        className="no-print fixed left-4 top-4 z-[100] -translate-y-24 rounded-sm bg-primary px-4 py-3 text-xs font-medium text-primary-foreground focus:translate-y-0"
      >
        Skip to workspace content
      </a>

      <header className="no-print sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-10 lg:px-14">
          <div className="flex items-center gap-8">
            <Link to="/" className="group inline-flex items-center gap-2.5" aria-label="Verity home">
              <VerityBrandMark className="size-8 transition-transform duration-200 group-hover:scale-105" />
              <span className="font-display text-[26px] leading-none tracking-[-0.02em] text-foreground">
                Verity
              </span>
            </Link>

            <nav aria-label="Study workspace" className="hidden items-center gap-6 md:flex">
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

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Quick search (Command+K)"
              className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] text-muted-foreground transition-[background-color,border-color,color] duration-150 hover:border-primary/60 hover:bg-secondary hover:text-foreground sm:inline-flex"
            >
              <Search size={13} aria-hidden="true" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="rounded-sm border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </button>

            <div
              title="Daily grounded AI query allowance"
              className="hidden items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-[11px] tabular-nums text-muted-foreground lg:inline-flex"
            >
              <Sparkles size={13} className="text-primary" />
              <span>
                Quota: <strong className="font-semibold text-foreground">{usedToday}</strong> /{" "}
                {dailyLimit}
              </span>
            </div>

            <ThemeToggle />

            <div className="hidden border-l border-border pl-3.5 text-right xl:block">
              <p className="text-xs font-medium leading-none">{user?.name}</p>
              <p className="mt-1 text-[10px] tracking-[0.08em] uppercase text-muted-foreground">
                {user?.role}
              </p>
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              className="hidden items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-[background-color,border-color,transform] duration-150 hover:border-primary hover:bg-secondary active:scale-[0.97] md:inline-flex"
            >
              <LogOut size={14} />
              <span>Sign out</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close workspace menu" : "Open workspace menu"}
              aria-expanded={mobileOpen}
              aria-controls="workspace-mobile-drawer"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary md:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              id="workspace-mobile-drawer"
              aria-label="Mobile workspace navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-border bg-card md:hidden"
            >
              <div className="space-y-2 px-5 py-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCommandPalette();
                  }}
                  className="flex w-full items-center justify-between rounded-sm border border-border bg-background px-3.5 py-2.5 text-xs text-muted-foreground"
                >
                  <span className="inline-flex items-center gap-2">
                    <Search size={13} className="text-primary" />
                    Jump to file, inquiry, or page…
                  </span>
                  <kbd className="font-mono text-[10px]">⌘K</kbd>
                </button>

                <NavLink
                  to="/chat"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-xs font-medium ${
                      isActive ? "bg-secondary text-primary" : "text-foreground hover:bg-secondary/60"
                    }`
                  }
                >
                  <MessageSquareText size={15} />
                  Academic Chat
                </NavLink>

                <NavLink
                  to="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-xs font-medium ${
                      isActive ? "bg-secondary text-primary" : "text-foreground hover:bg-secondary/60"
                    }`
                  }
                >
                  <BookMarked size={15} />
                  Study Library
                </NavLink>

                {user?.role === "admin" && (
                  <NavLink
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-xs font-medium ${
                        isActive ? "bg-secondary text-primary" : "text-foreground hover:bg-secondary/60"
                      }`
                    }
                  >
                    <ShieldCheck size={15} />
                    Admin Console
                  </NavLink>
                )}

                <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
                  <div>
                    <p className="font-medium text-foreground">{user?.name}</p>
                    <p className="text-[11px] tabular-nums text-muted-foreground">
                      Daily Quota: {usedToday} / {dailyLimit}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-secondary"
                  >
                    <LogOut size={13} />
                    Sign out
                  </button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
