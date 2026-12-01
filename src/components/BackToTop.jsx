import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export function BackToTop() {
  const { pathname } = useLocation();
  const [scrolledPastThreshold, setScrolledPastThreshold] = useState(false);

  const disabledOnRoute = pathname === "/chat" || pathname === "/";

  useEffect(() => {
    if (disabledOnRoute) return undefined;
    function onScroll() {
      setScrolledPastThreshold(window.scrollY > 480);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [disabledOnRoute]);

  const visible = !disabledOnRoute && scrolledPastThreshold;

  function scrollToTop() {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.18 }}
          className="no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/95 text-foreground shadow-[0_10px_28px_-10px_rgba(24,40,66,0.28)] backdrop-blur-md transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-primary-foreground active:scale-[0.96] sm:bottom-5 sm:right-5 sm:size-11"
        >
          <ArrowUp size={16} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
