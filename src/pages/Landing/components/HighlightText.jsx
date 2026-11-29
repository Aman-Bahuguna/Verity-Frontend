import { motion, useReducedMotion } from "motion/react"

/**
 * Animated highlighter sweep inspired by animate-ui HighlightText.
 * Sweeps an academic marker tint from left to right across the phrase.
 */
export default function HighlightText({ children, delay = 0.15, className = "" }) {
  const reduce = useReducedMotion()

  return (
    <span className={`relative inline-block px-1 ${className}`}>
      <motion.span
        aria-hidden="true"
        initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 -z-0 origin-left rounded-sm bg-accent/80"
      />
      <span className="relative z-10 text-foreground">{children}</span>
    </span>
  )
}
