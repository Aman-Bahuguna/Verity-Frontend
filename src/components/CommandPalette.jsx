import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowUpRight,
  BookMarked,
  Compass,
  FileText,
  HelpCircle,
  LogIn,
  MessageSquare,
  MessageSquareText,
  Moon,
  Search,
  ShieldCheck,
  Sun,
  UserPlus,
  X,
} from "lucide-react";
import { loadLibraryFiles } from "../store/slices/librarySlice";
import { loadFileChats, openChatThread } from "../store/slices/chatSlice";
import { useTheme } from "./ThemeToggle";

const paletteListeners = new Set();

export function openCommandPalette() {
  paletteListeners.forEach((fn) => fn(true));
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { isDark, toggleTheme } = useTheme();

  const user = useSelector((state) => state.auth?.user);
  const files = useSelector((state) => state.library?.files || []);
  const threads = useSelector((state) => state.chat?.threads || []);
  const fetchedForUserRef = useRef(null);

  useEffect(() => {
    const listener = (nextState) => {
      if (nextState) {
        setQuery("");
        setActiveIndex(0);
      }
      setOpen(nextState);
    };
    paletteListeners.add(listener);
    return () => paletteListeners.delete(listener);
  }, []);

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setActiveIndex(0);
          }
          return !prev;
        });
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());

    if (user?.id && fetchedForUserRef.current !== user.id) {
      fetchedForUserRef.current = user.id;
      if (files.length === 0) dispatch(loadLibraryFiles());
      if (threads.length === 0) dispatch(loadFileChats({ scope: "all" }));
    }

    return () => {
      window.cancelAnimationFrame(raf);
      if (dialog?.open) dialog.close();
    };
  }, [open, user?.id, files.length, threads.length, dispatch]);

  function closePalette() {
    setOpen(false);
  }

  function jumpToSection(sectionId) {
    closePalette();
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  const items = (() => {
    if (!open) return [];
    const entries = [];

    if (user) {
      entries.push(
        {
          id: "nav-library",
          group: "Workspaces",
          title: "Study Library",
          subtitle: "Upload PDFs, slides, and course notes",
          icon: BookMarked,
          action: () => {
            closePalette();
            navigate("/dashboard");
          },
        },
        {
          id: "nav-chat",
          group: "Workspaces",
          title: "Academic Proof Chat",
          subtitle: "Ask grounded questions across journals & coursework",
          icon: MessageSquareText,
          action: () => {
            closePalette();
            navigate("/chat");
          },
        }
      );

      if (user.role === "admin") {
        entries.push({
          id: "nav-admin",
          group: "Workspaces",
          title: "Admin Monitoring Console",
          subtitle: "Manage accounts, telemetry, and daily quotas",
          icon: ShieldCheck,
          action: () => {
            closePalette();
            navigate("/admin");
          },
        });
      }

      files
        .filter((f) => f.status === "ready")
        .slice(0, 12)
        .forEach((f) => {
          entries.push({
            id: `file-${f._id}`,
            group: "Course Materials",
            title: f.subject || f.originalName,
            subtitle: `${f.originalName} · ${f.topicCount || 0} topics`,
            icon: FileText,
            action: () => {
              closePalette();
              navigate(`/study/${f._id}`);
            },
          });
        });

      threads.slice(0, 10).forEach((t) => {
        entries.push({
          id: `thread-${t._id}`,
          group: "Saved Inquiries",
          title: t.title,
          subtitle: `${t.sourceMode || "web"} mode · ${t.messageCount || 0} messages`,
          icon: MessageSquare,
          action: () => {
            closePalette();
            navigate("/chat");
            dispatch(openChatThread(t._id));
          },
        });
      });
    } else {
      entries.push(
        {
          id: "auth-signin",
          group: "Account",
          title: "Sign in to Verity",
          subtitle: "Open your study library and saved inquiries",
          icon: LogIn,
          action: () => {
            closePalette();
            navigate("/sign-in");
          },
        },
        {
          id: "auth-signup",
          group: "Account",
          title: "Create a free account",
          subtitle: "Start studying with grounded academic proofs",
          icon: UserPlus,
          action: () => {
            closePalette();
            navigate("/sign-up");
          },
        }
      );
    }

    entries.push(
      {
        id: "sec-pipeline",
        group: "Verity Overview",
        title: "Verification Pipeline",
        subtitle: "Three-stage retrieval, cross-check, and citation gate",
        icon: Compass,
        action: () => jumpToSection("pipeline"),
      },
      {
        id: "sec-capabilities",
        group: "Verity Overview",
        title: "Observatory Architecture",
        subtitle: "Verified provenance, 9 academic streams, zero guesswork",
        icon: Compass,
        action: () => jumpToSection("capabilities"),
      },
      {
        id: "sec-faq",
        group: "Verity Overview",
        title: "Frequently Asked Questions",
        subtitle: "Supported formats, privacy, citations, and grounding rules",
        icon: HelpCircle,
        action: () => jumpToSection("faq"),
      },
      {
        id: "pref-theme",
        group: "Preferences",
        title: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
        subtitle: "Save your reading theme preference on this device",
        icon: isDark ? Sun : Moon,
        action: () => {
          toggleTheme();
          closePalette();
        },
      }
    );

    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return entries;
    return entries.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.subtitle.toLowerCase().includes(trimmed) ||
        item.group.toLowerCase().includes(trimmed)
    );
  })();

  const safeIndex = items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0;

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Quick search and navigation"
      onCancel={(e) => {
        e.preventDefault();
        closePalette();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) closePalette();
      }}
      className="no-print fixed inset-0 m-auto mt-[4dvh] max-h-[86dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-hidden rounded-sm border border-border bg-card p-0 text-foreground shadow-2xl sm:mt-[10svh] sm:max-h-[76svh] sm:w-[calc(100%-2rem)]"
    >
      <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
        <Search size={16} className="shrink-0 text-primary" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && items.length > 0) {
              e.preventDefault();
              setActiveIndex((i) => (i + 1) % items.length);
            } else if (e.key === "ArrowUp" && items.length > 0) {
              e.preventDefault();
              setActiveIndex((i) => (i - 1 + items.length) % items.length);
            } else if (e.key === "Enter" && items[safeIndex]) {
              e.preventDefault();
              items[safeIndex].action();
            }
          }}
          placeholder="Jump to a course file, chat inquiry, section, or setting…"
          aria-label="Search pages, course files, and inquiries"
          className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden rounded-sm border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
          ESC
        </kbd>
        <button
          type="button"
          onClick={closePalette}
          aria-label="Close quick search"
          className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[58svh] overflow-y-auto p-2">
        {items.length === 0 ? (
          <p className="px-4 py-10 text-center text-xs text-muted-foreground">
            No matching pages, course files, or inquiries for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul role="listbox" aria-label="Search results" className="space-y-0.5">
            {items.map((item, idx) => {
              const Icon = item.icon;
              const selected = idx === safeIndex;
              const prevGroup = idx > 0 ? items[idx - 1].group : null;
              return (
                <li key={item.id}>
                  {item.group !== prevGroup && (
                    <p className="px-3 pt-2.5 pb-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-muted-foreground">
                      {item.group}
                    </p>
                  )}
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.action}
                    className={`flex w-full items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-left transition-colors ${
                      selected
                        ? "bg-secondary text-foreground"
                        : "text-foreground hover:bg-secondary/60"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Icon size={15} className="shrink-0 text-primary" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium">{item.title}</p>
                        <p className="truncate text-[11px] text-muted-foreground">{item.subtitle}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className={`shrink-0 transition-opacity ${
                        selected ? "text-primary opacity-100" : "opacity-30"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="hidden items-center justify-between border-t border-border bg-background/70 px-4 py-2 text-[10px] text-muted-foreground sm:flex">
        <span>Use ↑↓ to navigate · Enter to open</span>
        <span>Shortcut: ⌘K / Ctrl+K</span>
      </div>
    </dialog>
  );
}
