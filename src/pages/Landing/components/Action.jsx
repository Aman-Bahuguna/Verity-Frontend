import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"

export default function Action({
  children,
  onClick,
  variant = "primary",
  className = "",
}) {
  const styles =
    variant === "outline"
      ? "border border-foreground/25 bg-transparent text-foreground hover:border-primary hover:text-primary"
      : variant === "light"
        ? "border border-accent bg-accent text-accent-foreground hover:bg-background"
        : "border border-primary bg-primary text-primary-foreground hover:bg-foreground hover:border-foreground"

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`inline-flex items-center gap-3 rounded-sm px-5 py-3 text-sm font-medium transition-colors duration-150 ${styles} ${className}`}
    >
      {children}
      <motion.span
        variants={{ rest: { x: 0 }, hover: { x: 3 } }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="inline-flex"
      >
        <ArrowRight size={16} />
      </motion.span>
    </motion.button>
  )
}
