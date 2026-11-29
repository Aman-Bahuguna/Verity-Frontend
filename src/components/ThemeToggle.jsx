import { useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ThemeToggler } from "@animate-ui/react/primitives/effects/theme-toggler";
import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "verity-theme";
const listeners = new Set();

function readPreferredTheme() {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // Ignore storage access errors in restricted privacy modes
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(theme) {
  if (typeof document === "undefined") return;
  const isDark = theme === "dark";
  document.documentElement.classList.toggle("dark", isDark);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#090c12" : "#1e3a8a");
}

export function initTheme() {
  applyTheme(readPreferredTheme());
}

export function setThemePreference(nextTheme) {
  const normalized = nextTheme === "dark" ? "dark" : "light";
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage quota / privacy mode blocks
  }
  applyTheme(normalized);
  listeners.forEach((fn) => fn());
}

export function toggleThemePreference() {
  const current = document.documentElement.classList.contains("dark") ? "dark" : "light";
  setThemePreference(current === "dark" ? "light" : "dark");
}

function subscribeTheme(callback) {
  listeners.add(callback);
  const onStorage = (event) => {
    if (event.key === THEME_STORAGE_KEY) {
      applyTheme(readPreferredTheme());
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeSnapshot() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => "light");
  return { theme, isDark: theme === "dark", toggleTheme: toggleThemePreference };
}

export function ThemeToggle({ className = "", direction = "ltr" }) {
  const { theme, isDark } = useTheme();
  const reduce = useReducedMotion();

  return (
    <ThemeToggler
      theme={theme}
      resolvedTheme={theme}
      setTheme={setThemePreference}
      direction={direction}
    >
      {({ resolved, toggleTheme }) => {
        const nextTheme = resolved === "dark" ? "light" : "dark";
        return (
          <button
            type="button"
            onClick={() => toggleTheme(nextTheme)}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className={`no-print relative inline-flex size-10 items-center justify-center overflow-hidden rounded-full border border-border bg-card text-foreground transition-[background-color,border-color,transform] duration-200 hover:border-primary hover:bg-secondary active:scale-[0.95] ${className}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={resolved}
                initial={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: -90, scale: 0.65, filter: "blur(3px)" }
                }
                animate={
                  reduce
                    ? { opacity: 1 }
                    : { opacity: 1, rotate: 0, scale: 1, filter: "blur(0px)" }
                }
                exit={
                  reduce
                    ? { opacity: 0 }
                    : { opacity: 0, rotate: 90, scale: 0.65, filter: "blur(3px)" }
                }
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="inline-flex items-center justify-center"
              >
                {resolved === "dark" ? (
                  <Moon size={15} aria-hidden="true" />
                ) : (
                  <Sun size={15} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        );
      }}
    </ThemeToggler>
  );
}
