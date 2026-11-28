import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { MotionConfig } from "motion/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"

import { goTo } from "./constants"
import Navbar from "./sections/Navbar"
import HeroSection from "./sections/HeroSection"
import FeaturesSection from "./sections/FeaturesSection"
import HowItWorksSection from "./sections/HowItWorksSection"
import PhilosophySection from "./sections/PhilosophySection"
import FaqSection from "./sections/FaqSection"
import FooterSection from "./sections/FooterSection"
import StudyDialog from "./components/StudyDialog"

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

/*
 * Animation split:
 *  - GSAP     → page-level choreography: hero intro timeline, scroll-triggered
 *               reveals, staggered grids, count-ups, scrubbed rules.
 *  - Motion   → component state & interaction: navbar, active indicators,
 *               tabs, accordions, menus, hover/tap feedback.
 * The two never animate the same element, so transforms never fight.
 */
export default function Landing() {
  const root = useRef(null)
  const [active, setActive] = useState("")
  const [studyOpen, setStudyOpen] = useState(false)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()

      media.add("(prefers-reduced-motion: no-preference)", () => {
        /* ── Hero intro ─────────────────────────────────────── */
        gsap
          .timeline({ defaults: { ease: "power3.out" }, delay: 0.15 })
          .from(".hero-line", { yPercent: 105, duration: 0.9, stagger: 0.12 })
          .from(".hero-underline", { scaleX: 0, duration: 0.6, ease: "power2.inOut" }, "-=0.35")
          .from(".hero-detail", { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.25)
          .from(".hero-paper", { y: 28, opacity: 0, duration: 0.9 }, 0.35)
          .from(".hero-sup", { scale: 0, duration: 0.35, stagger: 0.12, ease: "back.out(3)" }, 1.0)
          .from(".hero-ref", { x: -10, opacity: 0, duration: 0.45, stagger: 0.12 }, 1.1)
          .from(".hero-verified", { opacity: 0, duration: 0.4 }, 1.4)

        /* ── Stat count-up ──────────────────────────────────── */
        gsap.utils.toArray("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count)
          const prefix = el.dataset.prefix || ""
          const suffix = el.dataset.suffix || ""
          const counter = { value: 0 }
          gsap.to(counter, {
            value: end,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
            onStart: () => (el.textContent = `${prefix}0${suffix}`),
            onUpdate: () => (el.textContent = `${prefix}${Math.round(counter.value)}${suffix}`),
          })
        })

        /* ── Generic section reveals ────────────────────────── */
        gsap.utils.toArray("section, footer").forEach((section) => {
          const elements = section.querySelectorAll("[data-reveal]")
          if (!elements.length) return
          gsap.from(elements, {
            y: 24,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 75%", once: true },
          })
        })

        /* ── Feature grid: batched stagger ──────────────────── */
        gsap.set(".feature-cell", { opacity: 0, y: 28 })
        ScrollTrigger.batch(".feature-cell", {
          start: "top 85%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.09,
              ease: "power3.out",
              overwrite: true,
            }),
        })

        /* ── Principles: abstract rule draws with scroll ────── */
        gsap.from(".abstract-rule", {
          scaleY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".abstract-rule",
            start: "top 85%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        })
        gsap.from(".principle-item", {
          x: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: "#philosophy", start: "top 65%", once: true },
        })
      })
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    document.fonts.ready.then(refresh)
    window.addEventListener("load", refresh)

    return () => {
      context.revert()
      window.removeEventListener("load", refresh)
    }
  }, [])

  useEffect(() => {
    document.title = "Verity · Academic Study Space"
  }, [])

  // Active section = whichever section crosses the middle band of the viewport.
  // Exactly one section can match at a time, so the nav indicator never flickers.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        }),
      { rootMargin: "-45% 0px -54% 0px" },
    )

    document
      .querySelectorAll("section[id], footer[id]")
      .forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} className="overflow-x-clip bg-background">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-primary p-4 text-primary-foreground focus:translate-y-0"
        >
          Skip to content
        </a>

        <Navbar active={active} navigate={goTo} />

        <main id="main">
          <HeroSection onStartAsking={() => setStudyOpen(true)} navigate={goTo} />
          <FeaturesSection />
          <HowItWorksSection onOpenStudy={() => setStudyOpen(true)} />
          <PhilosophySection />
          <FaqSection />
        </main>

        <FooterSection onStartAsking={() => setStudyOpen(true)} navigate={goTo} />

        {studyOpen && <StudyDialog onClose={() => setStudyOpen(false)} />}
      </div>
    </MotionConfig>
  )
}
