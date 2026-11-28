import { useSyncExternalStore } from "react";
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
  if (meta) meta.setAttribute("content", isDark ? "#1a2c47" : "#2d527f");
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

export function ThemeToggle({ className = "" }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`no-print relative inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[background-color,border-color,transform] duration-200 hover:border-primary hover:bg-secondary active:scale-[0.96] ${className}`}
    >
      <Sun
        size={15}
        aria-hidden="true"
        className={`transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
          isDark ? "scale-25 opacity-0 blur-[4px]" : "scale-100 opacity-100 blur-0"
        }`}
      />
      <Moon
        size={15}
        aria-hidden="true"
        className={`absolute transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
          isDark ? "scale-100 opacity-100 blur-0" : "scale-25 opacity-0 blur-[4px]"
        }`}
      />
    </button>
  );
}
