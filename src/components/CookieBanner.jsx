import { useState } from "react";
import { ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const COOKIE_CONSENT_KEY = "verity-cookie-consent";

function hasAcknowledgedCookies() {
  if (typeof window === "undefined") return true;
  try {
    return Boolean(window.localStorage.getItem(COOKIE_CONSENT_KEY));
  } catch {
    return true;
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(() => !hasAcknowledgedCookies());

  function acknowledge() {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, "essential-only");
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  }

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.aside
          aria-label="Cookie and privacy notice"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.22 }}
          className="no-print fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[85] max-w-md rounded-2xl border border-border bg-card/95 p-4 text-foreground shadow-[0_18px_42px_-16px_rgba(15,20,25,0.28)] backdrop-blur-xl sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[calc(100%-2.5rem)]"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-foreground">
                Essential Security Cookies Only
              </p>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                Verity uses strictly necessary <code className="font-mono">HttpOnly</code> session
                and CSRF cookies to protect your account, plus local storage for your theme
                preference—zero advertising or cross-site trackers.
              </p>
              <div className="mt-3 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={acknowledge}
                  className="rounded-full bg-primary px-4 py-1.5 text-[11px] font-medium text-primary-foreground transition-[background-color,transform] duration-150 hover:bg-foreground active:scale-[0.96]"
                >
                  Got it
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={acknowledge}
              aria-label="Dismiss cookie notice"
              className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
