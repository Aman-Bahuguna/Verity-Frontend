import { useState } from "react"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react"
import {
  Highlight,
  HighlightItem,
} from "@animate-ui/react/primitives/effects/highlight"
import { Button } from "@animate-ui/react/primitives/buttons/button"
import { spring as motionSpring } from "@animate-ui/react/utils/motion"
import { ArrowRight, Menu, Search, X } from "lucide-react"
import { ThemeToggle, openCommandPalette } from "../../../components"
import { navigation } from "../constants"

const easeOut = [0.23, 1, 0.32, 1]

function VerityLogoMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className="size-8 shrink-0"
    >
      <rect width="64" height="64" rx="16" fill="#2d527f" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        stroke="#42699d"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />
      <g
        stroke="#f3f6fb"
        strokeWidth="5"
        strokeLinecap="round"
        className="origin-center transition-transform duration-300 group-hover:rotate-60"
      >
        <line x1="32" y1="13" x2="32" y2="51" />
        <line x1="48.5" y1="22.5" x2="15.5" y2="41.5" />
        <line x1="15.5" y1="22.5" x2="48.5" y2="41.5" />
      </g>
    </svg>
  )
}

export default function Navbar({ active, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const user = useSelector((state) => state.auth?.user)

  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    mass: 0.25,
  })
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 28))

  const handleNav = (id) => {
    setMenuOpen(false)
    navigate(id)
  }

  return (
    <header className="site-nav pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-2.5 sm:px-6 sm:pt-4">
      <motion.div
        initial={{ y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: easeOut }}
        className={`pointer-events-auto relative mx-auto max-w-6xl overflow-hidden rounded-xl border transition-[background-color,border-color,box-shadow] duration-300 ${scrolled || menuOpen
          ? "border-[var(--v-border-strong)] bg-[var(--v-elevated)]/95 shadow-[0_18px_48px_-24px_rgba(15,20,25,0.28)] backdrop-blur-xl"
          : "border-[var(--v-border)] bg-[var(--v-elevated)]/82 backdrop-blur-md"
          }`}
      >
        <div className="flex h-[56px] items-center justify-between gap-2.5 px-3.5 sm:h-[60px] sm:gap-3 sm:px-5">
          {/* Brand */}
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault()
              handleNav("home")
            }}
            aria-label="Verity home"
            className="group flex items-center gap-2.5 text-[var(--v-ink)]"
          >
            <span className="transition-transform duration-200 group-hover:scale-105">
              <VerityLogoMark />
            </span>
            <span className="flex items-baseline gap-2">
              <span className="font-editorial text-[24px] leading-none tracking-[-0.02em]">
                Verity
              </span>
              <span className="hidden font-jetbrains text-[10px] uppercase tracking-[0.14em] text-[var(--v-muted)] sm:inline">
                Obs.01
              </span>
            </span>
          </a>

          {/* Desktop Navigation with Animate UI Highlight */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center lg:flex"
          >
            <Highlight
              value={active || null}
              hover
              controlledItems
              transition={motionSpring.highlight}
              className="rounded-lg bg-[var(--v-surface)]"
            >
              <div className="flex items-center gap-0.5">
                {navigation.map((item) => {
                  const isActive = active === item.id
                  return (
                    <HighlightItem key={item.id} value={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(event) => {
                          event.preventDefault()
                          handleNav(item.id)
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={`relative z-10 block rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${isActive
                          ? "text-[var(--v-ink)]"
                          : "text-[var(--v-muted)] hover:text-[var(--v-ink)]"
                          }`}
                      >
                        {item.label}
                      </a>
                    </HighlightItem>
                  )
                })}
              </div>
            </Highlight>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Quick search (Command+K)"
              className="hidden items-center gap-2 rounded-lg border border-[var(--v-border)] bg-[var(--v-bg)]/70 px-2.5 py-1.5 text-xs text-[var(--v-muted)] transition-colors hover:border-[var(--v-border-strong)] hover:text-[var(--v-ink)] md:inline-flex"
            >
              <Search size={13} aria-hidden="true" />
              <span className="font-medium">Search</span>
              <kbd className="rounded border border-[var(--v-border)] bg-[var(--v-elevated)] px-1.5 py-0.5 font-jetbrains text-[10px]">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            {user ? (
              <Button asChild hoverScale={1.01} tapScale={0.97}>
                <Link
                  to="/dashboard"
                  className="hidden items-center gap-2 rounded-lg bg-[var(--v-cobalt)] px-4 py-2 text-[13px] font-semibold text-[var(--v-cobalt-fg)] transition-opacity hover:opacity-92 sm:inline-flex"
                >
                  Open study desk
                  <ArrowRight size={14} />
                </Link>
              </Button>
            ) : (
              <>
                <Link
                  to="/sign-in"
                  className="hidden rounded-lg px-3 py-1.5 text-[13px] font-medium text-[var(--v-ink-soft)] transition-colors hover:text-[var(--v-ink)] sm:inline-flex"
                >
                  Sign in
                </Link>
                <Button asChild hoverScale={1.01} tapScale={0.97}>
                  <Link
                    to="/sign-up"
                    className="hidden items-center gap-1.5 rounded-lg bg-[var(--v-ink)] px-4 py-2 text-[13px] font-semibold text-[var(--v-bg)] transition-opacity hover:opacity-90 sm:inline-flex"
                  >
                    Start free
                    <ArrowRight size={14} />
                  </Link>
                </Button>
              </>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--v-border)] bg-[var(--v-bg)]/80 text-[var(--v-ink)] lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "open"}
                  initial={{ rotate: -60, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  {menuOpen ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX: progress }}
          className="reading-progress h-[2px] w-full origin-left bg-[var(--v-signal)]"
        />

        {/* Mobile Drawer */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: easeOut }}
              className="overflow-hidden border-t border-[var(--v-border)] bg-[var(--v-elevated)] lg:hidden"
            >
              <div className="flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto px-4 py-4">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    openCommandPalette()
                  }}
                  className="mb-3 flex items-center justify-between gap-2 rounded-lg border border-[var(--v-border)] bg-[var(--v-bg)] px-3.5 py-2.5 text-left text-xs text-[var(--v-muted)]"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <Search size={14} className="shrink-0 text-[var(--v-cobalt)]" />
                    <span className="truncate">Search sections, files &amp; inquiries…</span>
                  </span>
                  <kbd className="hidden shrink-0 font-jetbrains text-[10px] sm:inline">⌘K</kbd>
                </button>

                {navigation.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      handleNav(item.id)
                    }}
                    className="flex items-center justify-between border-b border-[var(--v-border)] py-3 font-editorial text-[22px] text-[var(--v-ink)] active:opacity-75 sm:py-3.5 sm:text-2xl"
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={15} className="text-[var(--v-muted)]" />
                  </a>
                ))}

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    to={user ? "/chat" : "/sign-in"}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg border border-[var(--v-border-strong)] px-3 py-2.5 text-center text-sm font-medium text-[var(--v-ink)]"
                  >
                    {user ? "Academic chat" : "Sign in"}
                  </Link>
                  <Link
                    to={user ? "/dashboard" : "/sign-up"}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-lg bg-[var(--v-cobalt)] px-3 py-2.5 text-sm font-semibold text-[var(--v-cobalt-fg)]"
                  >
                    <span>{user ? "Study library" : "Start free"}</span>
                    <ArrowRight size={14} className="shrink-0" />
                  </Link>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  )
}
