import { useState } from "react"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "motion/react"
import { ArrowRight, BookOpen, Menu, Search, X } from "lucide-react"
import { ThemeToggle, openCommandPalette } from "../../../components"
import { navigation } from "../constants"

const ease = [0.22, 1, 0.36, 1]

const menuList = {
  open: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
}
const menuItem = {
  open: { opacity: 1, y: 0, transition: { duration: 0.3, ease } },
  closed: { opacity: 0, y: -8, transition: { duration: 0.15 } },
}

export default function Navbar({ active, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const user = useSelector((state) => state.auth?.user)

  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24))

  const handleNav = (id) => {
    setMenuOpen(false)
    navigate(id)
  }

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease }}
      className={`site-nav fixed inset-x-0 top-0 z-40 border-b bg-background/90 font-plex backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-border shadow-[0_6px_24px_-18px_rgba(24,40,66,0.45)]"
          : "border-transparent"
      }`}
    >
      {/* Utility strip — collapses smoothly once the reader starts scrolling */}
      <motion.div
        initial={false}
        animate={{ height: scrolled ? 0 : 32, opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.3, ease }}
        className="hidden overflow-hidden border-b border-border/70 bg-secondary/60 md:block"
      >
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between px-6 font-mono text-[11px] text-muted-foreground md:px-10">
          <span>Academic study space · Answers cited to page &amp; passage</span>
          <span>PDF · DOCX · PPTX · TXT</span>
        </div>
      </motion.div>

      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-4 px-6 md:px-10">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            handleNav("home")
          }}
          aria-label="Verity home"
          className="group flex items-center gap-3"
        >
          <motion.span
            whileHover={{ rotate: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="flex size-9 items-center justify-center rounded-sm border border-primary/40 text-primary"
          >
            <BookOpen size={18} strokeWidth={1.6} />
          </motion.span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[22px] font-semibold tracking-[-0.01em]">
              Verity
            </span>
            <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
              Grounded study
            </span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  handleNav(item.id)
                }}
                aria-current={isActive ? "location" : undefined}
                className={`relative isolate rounded-sm px-3.5 py-2 text-[13.5px] transition-colors duration-200 ${
                  isActive ? "text-primary" : "text-foreground/75 hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-sm bg-secondary"
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Quick search (Command+K)"
            className="hidden items-center gap-2 rounded-sm border border-border bg-card px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground md:inline-flex"
          >
            <Search size={13} aria-hidden="true" />
            <span>Search</span>
            <kbd className="rounded-sm border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          {user ? (
            <Link
              to="/dashboard"
              className="group hidden items-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-foreground sm:flex"
            >
              Open study desk
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <>
              <Link
                to="/sign-in"
                className="hidden px-2 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:text-primary sm:block"
              >
                Sign in
              </Link>
              <Link
                to="/sign-up"
                className="group hidden items-center gap-2 rounded-sm bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-foreground sm:flex"
              >
                Create account
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex size-10 items-center justify-center rounded-sm border border-border bg-card lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <motion.div
        style={{ scaleX: progress }}
        className="reading-progress absolute bottom-0 left-0 h-[2px] w-full origin-left bg-primary"
      />

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <motion.div
              variants={menuList}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col px-6 py-6"
            >
              <motion.button
                variants={menuItem}
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  openCommandPalette()
                }}
                className="mb-4 flex items-center justify-between rounded-sm border border-border bg-card px-4 py-3 text-xs text-muted-foreground"
              >
                <span className="inline-flex items-center gap-2">
                  <Search size={14} className="text-primary" />
                  Search sections, files &amp; inquiries…
                </span>
                <kbd className="font-mono text-[10px]">⌘K</kbd>
              </motion.button>

              {navigation.map((item) => (
                <motion.a
                  variants={menuItem}
                  href={`#${item.id}`}
                  key={item.id}
                  onClick={(event) => {
                    event.preventDefault()
                    handleNav(item.id)
                  }}
                  className="flex items-baseline gap-3 border-b border-border py-4 font-serif text-2xl"
                >
                  {item.label}
                </motion.a>
              ))}

              <motion.div variants={menuItem} className="mt-6 flex items-center gap-3">
                <Link
                  to={user ? "/chat" : "/sign-in"}
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-sm border border-primary/40 px-5 py-3 text-center text-sm font-medium transition-colors hover:bg-secondary"
                >
                  {user ? "Academic chat" : "Sign in"}
                </Link>
                <Link
                  to={user ? "/dashboard" : "/sign-up"}
                  onClick={() => setMenuOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-foreground"
                >
                  {user ? "Study library" : "Create account"}
                  <ArrowRight size={15} />
                </Link>
              </motion.div>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
