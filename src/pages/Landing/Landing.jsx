import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { useGSAP } from "@gsap/react"
import { AnimateUIProvider } from "@animate-ui/react/provider"

import "./Landing.css"
import { goTo } from "./constants"
import Navbar from "./sections/Navbar"
import HeroSection from "./sections/HeroSection"
import PipelineSection from "./sections/PipelineSection"
import CapabilitiesSection from "./sections/CapabilitiesSection"
import ManifestoSection from "./sections/ManifestoSection"
import FaqSection from "./sections/FaqSection"
import FooterSection from "./sections/FooterSection"
import StudyDialog from "./components/StudyDialog"

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin)

export default function Landing() {
  const root = useRef(null)
  const [active, setActive] = useState("")
  const [studyOpen, setStudyOpen] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* ── Hero Waterfall Entry (cut-the-curve §6) ──────────────────────
           Weight-varied Y offsets + power4.out snap + overlapping cascade */
        const tl = gsap.timeline({ delay: 0.06 })

        tl.from(".hero-wf-anchor", {
          y: 68,
          duration: 0.42,
          ease: "power4.out",
        })
          .from(
            ".hero-wf-word",
            {
              y: 48,
              duration: 0.34,
              ease: "power4.out",
            },
            "-=0.28",
          )
          .from(
            ".hero-wf-light",
            {
              y: 36,
              duration: 0.28,
              ease: "expo.out",
            },
            "-=0.22",
          )
          .from(
            ".hero-detail",
            {
              y: 16,
              opacity: 0,
              duration: 0.48,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.18,
          )
          .from(
            ".hero-stage",
            {
              y: 26,
              opacity: 0,
              duration: 0.68,
              ease: "power3.out",
            },
            0.22,
          )
      })

      const refresh = () => ScrollTrigger.refresh()
      document.fonts?.ready.then(refresh)
      window.addEventListener("load", refresh)

      return () => {
        window.removeEventListener("load", refresh)
      }
    },
    { scope: root },
  )

  useEffect(() => {
    document.title = "Verity · Citation-Verified Academic Study"
  }, [])

  // Track active section in the middle band of the viewport for Navbar Highlight
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-42% 0px -54% 0px" },
    )

    document
      .querySelectorAll("section[id], footer[id]")
      .forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <AnimateUIProvider tempo={1}>
      <div
        ref={root}
        className="verity-landing min-h-svh overflow-x-clip antialiased selection:bg-[var(--v-cobalt)] selection:text-[var(--v-cobalt-fg)]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--v-cobalt)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--v-cobalt-fg)]"
        >
          Skip to content
        </a>

        <Navbar active={active} navigate={goTo} />

        <main id="main-content">
          <HeroSection
            onStartAsking={() => setStudyOpen(true)}
            navigate={goTo}
          />
          <PipelineSection />
          <CapabilitiesSection />
          <ManifestoSection />
          <FaqSection />
        </main>

        <FooterSection
          onStartAsking={() => setStudyOpen(true)}
          navigate={goTo}
        />

        {studyOpen && <StudyDialog onClose={() => setStudyOpen(false)} />}
      </div>
    </AnimateUIProvider>
  )
}
