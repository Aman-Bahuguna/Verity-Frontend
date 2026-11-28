import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowUp, BookOpen } from "lucide-react"
import Action from "../components/Action"
import Eyebrow from "../components/Eyebrow"
import { navigation } from "../constants"

gsap.registerPlugin(ScrollTrigger)

const YEAR = new Date().getFullYear()
const ease = [0.22, 1, 0.36, 1]

const subjects = [
  "Physiology",
  "Macroeconomics",
  "Contract Law",
  "Thermodynamics",
  "Organic Chemistry",
  "Linear Algebra",
  "Medieval History",
]

const sources = [
  "Your textbooks",
  "PubMed / NIH",
  "OpenAlex journals",
  "arXiv preprints",
  "Stack Exchange",
  "Wikipedia references",
  "Lecture slides",
  "Course handouts",
]

// Floating citation chips. depth drives mouse parallax strength.
const chips = [
  { ref: "[1]", text: "Human Physiology · p. 114", top: "6%", left: "8%", depth: 1.2 },
  { ref: "[2]", text: "PubMed · NIH review", top: "20%", left: "52%", depth: 0.6 },
  { ref: "[3]", text: "Macroeconomics · ch. 6, p. 88", top: "40%", left: "18%", depth: 1.6 },
  { ref: "[4]", text: "Law SE · stare decisis", top: "58%", left: "58%", depth: 0.9 },
  { ref: "[5]", text: "Thermal Physics · p. 62", top: "76%", left: "6%", depth: 1.3 },
  { ref: "[6]", text: "Lecture 3 · slide 14", top: "88%", left: "46%", depth: 0.7 },
]

function RotatingSubject() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % subjects.length), 2200)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="relative block h-[1.15em] overflow-hidden" aria-live="off">
      <AnimatePresence initial={false}>
        <motion.span
          key={subjects[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.55, ease }}
          className="absolute inset-x-0 top-0 block whitespace-nowrap font-medium italic text-accent"
        >
          {subjects[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function Chip({ chip, mx, my }) {
  const x = useTransform(mx, (v) => v * chip.depth * 46)
  const y = useTransform(my, (v) => v * chip.depth * 34)
  return (
    <motion.div style={{ x, y, top: chip.top, left: chip.left }} className="absolute">
      <div className="footer-chip flex items-center gap-2 whitespace-nowrap rounded-sm border border-border bg-card/80 px-3 py-2 font-mono text-[11.5px] shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)] backdrop-blur-sm">
        <span className="text-accent">{chip.ref}</span>
        <span className="text-foreground/85">{chip.text}</span>
      </div>
    </motion.div>
  )
}

function CitationField() {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 80, damping: 18 })
  const my = useSpring(rawY, { stiffness: 80, damping: 18 })

  return (
    <div
      className="relative hidden h-[360px] md:block"
      aria-hidden="true"
      onMouseMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        rawX.set((event.clientX - box.left) / box.width - 0.5)
        rawY.set((event.clientY - box.top) / box.height - 0.5)
      }}
      onMouseLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
    >
      {/* connecting lines, drawn by GSAP */}
      <svg className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {[
          "M14 10 L56 24",
          "M56 24 L24 44",
          "M24 44 L62 62",
          "M62 62 L12 80",
          "M12 80 L50 92",
        ].map((d) => (
          <path
            key={d}
            d={d}
            className="footer-link"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="0.25"
            strokeDasharray="1 1.4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {chips.map((chip) => (
        <Chip key={chip.ref} chip={chip} mx={mx} my={my} />
      ))}
    </div>
  )
}

function Wordmark() {
  const mouseX = useMotionValue(-999)
  const mouseY = useMotionValue(-999)
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, black, transparent 70%)`

  return (
    <div
      className="relative select-none"
      onMouseMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        mouseX.set(event.clientX - box.left)
        mouseY.set(event.clientY - box.top)
      }}
      onMouseLeave={() => {
        mouseX.set(-999)
        mouseY.set(-999)
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1000 230" className="block w-full">
        <text
          x="50%"
          y="190"
          textAnchor="middle"
          className="footer-word font-serif"
          fontSize="250"
          fontWeight="600"
          letterSpacing="-6"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeDasharray="1400"
          strokeDashoffset="0"
        >
          Verity
        </text>
      </svg>
      {/* cursor spotlight fills the letters in accent colour */}
      <motion.svg
        viewBox="0 0 1000 230"
        className="pointer-events-none absolute inset-0 block w-full text-accent"
        style={{ WebkitMaskImage: spotlight, maskImage: spotlight }}
      >
        <text
          x="50%"
          y="190"
          textAnchor="middle"
          className="font-serif"
          fontSize="250"
          fontWeight="600"
          letterSpacing="-6"
          fill="currentColor"
        >
          Verity
        </text>
      </motion.svg>
    </div>
  )
}

export default function FooterSection({ onStartAsking, navigate }) {
  const root = useRef(null)
  const marquee = useRef(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add("(prefers-reduced-motion: no-preference)", () => {
        // Endless source marquee; slows down on hover.
        const loop = gsap.to(".footer-marquee-track", {
          xPercent: -50,
          duration: 38,
          ease: "none",
          repeat: -1,
        })
        const band = marquee.current
        const slow = () => gsap.to(loop, { timeScale: 0.2, duration: 0.6 })
        const fast = () => gsap.to(loop, { timeScale: 1, duration: 0.6 })
        band?.addEventListener("mouseenter", slow)
        band?.addEventListener("mouseleave", fast)

        // CTA intro
        gsap.from(".footer-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
        })

        // Chips pop in, then drift forever
        gsap.from(".footer-chip", {
          scale: 0.6,
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: "back.out(2)",
          scrollTrigger: { trigger: root.current, start: "top 60%", once: true },
        })
        gsap.utils.toArray(".footer-chip").forEach((chip, i) => {
          gsap.to(chip, {
            y: i % 2 ? 8 : -8,
            duration: 2.6 + i * 0.35,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          })
        })
        gsap.from(".footer-link", {
          strokeDashoffset: 40,
          opacity: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: { trigger: root.current, start: "top 60%", once: true },
        })

        // Wordmark outline draws itself as you reach the bottom
        gsap.fromTo(
          ".footer-word",
          { strokeDashoffset: 1400, fillOpacity: 0 },
          {
            strokeDashoffset: 0,
            fillOpacity: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: ".footer-word",
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.8,
            },
          },
        )

        return () => {
          band?.removeEventListener("mouseenter", slow)
          band?.removeEventListener("mouseleave", fast)
        }
      })
    }, root)
    return () => context.revert()
  }, [])

  return (
    <footer
      ref={root}
      id="begin"
      className="dark relative overflow-hidden bg-background font-plex text-foreground"
    >
      {/* soft grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(var(--foreground)_1px,transparent_1px),linear-gradient(90deg,var(--foreground)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      {/* Source marquee */}
      <div ref={marquee} className="relative overflow-hidden border-y border-border py-4">
        <div className="footer-marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center font-mono text-[12px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              {sources.map((s) => (
                <li key={s} className="flex items-center gap-8 pr-8">
                  <span className="transition-colors hover:text-accent">{s}</span>
                  <span className="text-accent">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10">
        {/* CTA + citation field */}
        <div className="grid items-center gap-12 pb-10 pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24">
          <div>
            <Eyebrow className="footer-reveal text-accent">Get started</Eyebrow>
            <h2 className="footer-reveal mt-6 font-serif text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[1.1] tracking-[-0.015em]">
              Ask your
              <RotatingSubject />
              notes anything.
            </h2>
            <p className="footer-reveal mt-6 max-w-[460px] text-[16px] leading-[1.75] text-muted-foreground">
              Every answer arrives with its sources attached. Bring a reading,
              leave with citations. Free to start.
            </p>
            <div className="footer-reveal mt-9 flex flex-wrap gap-3">
              <Action variant="light" onClick={onStartAsking}>
                Try a sample question
              </Action>
              <Link
                to="/sign-up"
                className="inline-flex items-center rounded-sm border border-foreground/30 px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                Create free account
              </Link>
            </div>
          </div>

          <CitationField />
        </div>

        {/* Link columns */}
        <div className="footer-reveal grid gap-10 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-sm border border-accent/50 text-accent">
                <BookOpen size={18} strokeWidth={1.6} />
              </span>
              <span className="font-serif text-[22px] font-semibold">Verity</span>
            </div>
            <p className="mt-4 max-w-[340px] text-[14px] leading-[1.7] text-muted-foreground">
              A grounded study assistant for students. Answers from your course
              material and peer-reviewed literature, always with citations.
            </p>
          </div>

          <nav aria-label="Footer sections">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(item.id)
                    }}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              Account
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { to: "/sign-in", label: "Sign in" },
                { to: "/sign-up", label: "Create account" },
                { to: "/dashboard", label: "Study library" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant self-drawing wordmark */}
        <div className="mt-14">
          <Wordmark />
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-border py-6 font-mono text-[11px] text-muted-foreground sm:flex-row sm:items-center">
          <span>© {YEAR} Verity. Made for curious minds.</span>
          <motion.button
            type="button"
            onClick={() => navigate("home")}
            initial="rest"
            whileHover="hover"
            className="flex items-center gap-2 transition-colors hover:text-accent"
          >
            Back to top
            <motion.span
              variants={{ rest: { y: 0 }, hover: { y: [0, -4, 0] } }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="inline-flex"
            >
              <ArrowUp size={13} />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
