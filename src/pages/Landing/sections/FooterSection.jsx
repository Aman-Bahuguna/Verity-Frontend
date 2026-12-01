import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { motion, useReducedMotion } from "motion/react"
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic"
import { Button } from "@animate-ui/react/primitives/buttons/button"
import { spring as motionSpring } from "@animate-ui/react/utils/motion"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { navigation } from "../constants"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const YEAR = new Date().getFullYear()

const VERITY_LETTERS = ["V", "E", "R", "I", "T", "Y"]

const TRUST_SOURCES = [
  "OPENALEX · 250M+ WORKS",
  "PUBMED / NIH",
  "ARXIV PREPRINTS",
  "STACK EXCHANGE",
  "PAGE-ANCHORED .MD",
  "STRICT ABSTENTION",
]

function ObservatoryCrest() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 48"
      fill="none"
      className="mb-6 h-11 w-28 text-[var(--v-signal)]"
    >
      {/* Outer observatory arc */}
      <path
        d="M 8 38 C 28 8, 92 8, 112 38"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="140"
        strokeDashoffset="140"
        className="footer-crest-arc"
      />
      {/* Inner citation trace */}
      <path
        d="M 24 38 C 40 20, 80 20, 96 38"
        stroke="var(--v-cobalt)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="100"
        strokeDashoffset="100"
        className="footer-crest-arc"
      />
      {/* Baseline rule */}
      <line
        x1="4"
        y1="38"
        x2="116"
        y2="38"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        strokeDasharray="120"
        strokeDashoffset="120"
        className="footer-crest-arc"
      />
      {/* Center focal node */}
      <circle
        cx="60"
        cy="17"
        r="3.5"
        fill="var(--v-signal)"
        className="footer-crest-node"
      />
      <circle
        cx="60"
        cy="38"
        r="2.5"
        fill="var(--v-emerald)"
        className="footer-crest-node"
      />
    </svg>
  )
}

export default function FooterSection({ onStartAsking, navigate }) {
  const footerRef = useRef(null)
  const spotlightRef = useRef(null)
  const [hoveredLetter, setHoveredLetter] = useState(null)
  const user = useSelector((state) => state.auth?.user)
  const reduce = useReducedMotion()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Scrubbed Observatory Crest draw-in
        gsap.to(".footer-crest-arc", {
          strokeDashoffset: 0,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 86%",
            end: "top 42%",
            scrub: 0.45,
          },
        })

        gsap.from(".footer-crest-node", {
          scale: 0,
          opacity: 0,
          duration: 0.45,
          stagger: 0.1,
          ease: "back.out(2.2)",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 72%",
            once: true,
          },
        })

        // 2. Waterfall Entry on closing headline lines
        gsap.from(".footer-wf-line", {
          y: 62,
          duration: 0.55,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".footer-cta-block",
            start: "top 80%",
            once: true,
          },
        })

        // 3. Staggered directory columns
        gsap.from(".footer-col", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-directory",
            start: "top 86%",
            once: true,
          },
        })

        // 4. Monumental wordmark scrubbed parallax reveal
        gsap.from(".footer-wordmark-letter", {
          y: 48,
          opacity: 0.12,
          stagger: 0.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-wordmark",
            start: "top 95%",
            end: "bottom bottom",
            scrub: 0.5,
          },
        })
      })

      // Pointer-following spotlight using quickTo (high-FPS, zero layout thrash)
      if (spotlightRef.current && !reduce) {
        const xTo = gsap.quickTo(spotlightRef.current, "x", {
          duration: 0.45,
          ease: "power3.out",
        })
        const yTo = gsap.quickTo(spotlightRef.current, "y", {
          duration: 0.45,
          ease: "power3.out",
        })

        const el = footerRef.current
        const onMove = (e) => {
          const rect = el.getBoundingClientRect()
          xTo(e.clientX - rect.left)
          yTo(e.clientY - rect.top)
        }
        el.addEventListener("mousemove", onMove)
        return () => el.removeEventListener("mousemove", onMove)
      }
    },
    { scope: footerRef, dependencies: [reduce] },
  )

  return (
    <footer
      ref={footerRef}
      id="begin"
      className="relative scroll-mt-20 overflow-hidden bg-[var(--v-invert-bg)] text-[var(--v-invert-ink)]"
    >
      {/* Subtle architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px]"
      />

      {/* Pointer-tracking radial observatory spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-64 -top-64 size-[512px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(96,165,250,0.32) 0%, rgba(251,113,68,0.14) 45%, transparent 72%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Source Provenance Telemetry Strip */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 py-4 font-jetbrains text-[10px] tracking-[0.11em] text-white/55 sm:justify-between sm:text-[10.5px] sm:tracking-[0.12em]">
          {TRUST_SOURCES.map((src) => (
            <span
              key={src}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <span className="size-1.5 shrink-0 rounded-full bg-[var(--v-emerald)]" />
              {src}
            </span>
          ))}
        </div>

        {/* Closing Kinetic CTA */}
        <div className="footer-cta-block flex flex-col justify-between gap-8 py-12 sm:gap-10 sm:py-20 lg:flex-row lg:items-end">
          <div className="max-w-[54ch]">
            <ObservatoryCrest />

            <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--v-signal)]">
              Ready to study with proof
            </span>

            <h2 className="mt-3 font-editorial text-[clamp(2.35rem,5.4vw,4.5rem)] leading-[0.98] tracking-[-0.025em] text-white">
              <span className="block overflow-hidden pb-1">
                <span className="footer-wf-line block">Bring a reading.</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="footer-wf-line block text-white/85">
                  Leave with citations.
                </span>
              </span>
            </h2>

            <p className="mt-4 max-w-[44ch] text-[14.5px] leading-[1.7] text-[var(--v-invert-muted)] sm:mt-5 sm:text-[15.5px]">
              Every answer arrives with its sources attached. Test a sample
              question now or open your private study desk.
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <div className="hidden sm:block">
              <Magnetic strength={0.22} range={110}>
                <Button
                  type="button"
                  onClick={onStartAsking}
                  hoverScale={1.02}
                  tapScale={0.97}
                  className="inline-flex items-center justify-center rounded-xl bg-[var(--v-signal)] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_16px_36px_-14px_rgba(217,72,15,0.65)] transition-opacity hover:opacity-95"
                >
                  <span>Try a sample question</span>
                </Button>
              </Magnetic>
            </div>
            <button
              type="button"
              onClick={onStartAsking}
              className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--v-signal)] px-5 py-3.5 text-[14px] font-semibold text-white shadow-[0_16px_36px_-14px_rgba(217,72,15,0.65)] transition-transform active:scale-[0.98] sm:hidden"
            >
              <span>Try a sample question</span>
            </button>

            <Button asChild hoverScale={1.01} tapScale={0.98}>
              <Link
                to={user ? "/dashboard" : "/sign-up"}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-[14px] font-semibold text-white backdrop-blur-sm transition-colors hover:border-white/45 hover:bg-white/10 sm:w-auto"
              >
                <span>{user ? "Open study desk" : "Create account"}</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Button>
          </div>
        </div>

        {/* Directory */}
        <div className="footer-directory grid gap-10 border-t border-white/12 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="footer-col">
            <div className="flex items-center gap-3">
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
                <g stroke="#f3f6fb" strokeWidth="5" strokeLinecap="round">
                  <line x1="32" y1="13" x2="32" y2="51" />
                  <line x1="48.5" y1="22.5" x2="15.5" y2="41.5" />
                  <line x1="15.5" y1="22.5" x2="48.5" y2="41.5" />
                </g>
              </svg>
              <span className="font-editorial text-[30px] leading-none tracking-[-0.02em] text-white">
                Verity
              </span>
            </div>
            <p className="mt-3 max-w-[36ch] text-[14px] leading-[1.7] text-[var(--v-invert-muted)]">
              A grounded academic study desk for students. Answers from your
              course material and peer-reviewed literature, always with
              citations.
            </p>
          </div>

          <nav aria-label="Footer sections" className="footer-col">
            <p className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--v-invert-muted)]">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(item.id)
                    }}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-[var(--v-signal)] transition-all duration-200 group-hover:w-3" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
              Account
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[var(--v-invert-muted)]">
              {[
                { to: "/sign-in", label: "Sign in" },
                { to: "/sign-up", label: "Create account" },
                { to: "/dashboard", label: "Study library" },
                { to: "/chat", label: "Academic chat" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-blue-400 transition-all duration-200 group-hover:w-3" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Colophon + Animated Back-to-Top */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/12 py-6 font-jetbrains text-[11.5px] text-white/55 sm:flex-row sm:items-center">
          <span>© {YEAR} Verity · Grounded Academic Study</span>

          <Button asChild hoverScale={1.03} tapScale={0.96}>
            <button
              type="button"
              onClick={() => navigate("home")}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white/80 transition-colors hover:border-white/35 hover:bg-white/10 hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
            </button>
          </Button>
        </div>

        {/* Monumental Interactive Wordmark */}
        <div
          aria-hidden="true"
          className="footer-wordmark select-none overflow-hidden pt-2 pb-4"
        >
          <div className="flex items-end justify-between font-editorial text-[clamp(3.2rem,17vw,13.5rem)] leading-[0.82] tracking-[-0.04em] text-white/[0.08]">
            {VERITY_LETTERS.map((letter, idx) => (
              <span key={letter} className="footer-wordmark-letter inline-block">
                <motion.span
                  onMouseEnter={() => setHoveredLetter(idx)}
                  onMouseLeave={() => setHoveredLetter(null)}
                  animate={
                    reduce
                      ? undefined
                      : {
                          y: hoveredLetter === idx ? -10 : 0,
                          color:
                            hoveredLetter === idx
                              ? "rgba(251, 113, 68, 0.72)"
                              : "rgba(255, 255, 255, 0.08)",
                        }
                  }
                  transition={motionSpring.highlight}
                  className="inline-block cursor-default"
                >
                  {letter}
                </motion.span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
