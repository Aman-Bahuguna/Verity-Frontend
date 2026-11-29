import { useRef, useState } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { motion, useReducedMotion } from "motion/react"
import { spring as motionSpring } from "@animate-ui/react/utils/motion"
import { CheckCircle2, FileText, Globe, Sparkles } from "lucide-react"

gsap.registerPlugin(useGSAP)

const MODES = [
  {
    id: "hybrid",
    label: "Hybrid",
    activeLayers: [0, 1, 2],
    badge: "Notes + Literature",
    tag: "p. 114 + PubMed",
  },
  {
    id: "syllabus",
    label: "Syllabus",
    activeLayers: [0, 2],
    badge: "Strict File Only",
    tag: "Slide 62 · .md",
  },
  {
    id: "web",
    label: "Academic Web",
    activeLayers: [1, 2],
    badge: "250M+ Papers",
    tag: "OpenAlex DOI",
  },
]

/**
 * Interactive 3D Layered Document Stack — visual-first, minimal text.
 * Three physical-feeling translucent planes in 3D space representing
 * Your Notes -> Scholarly Index -> Cited Output, fanning apart on hover/click.
 */
export default function CitationAstrolabe() {
  const containerRef = useRef(null)
  const stackRef = useRef(null)
  const [modeId, setModeId] = useState("hybrid")
  const [focusedLayer, setFocusedLayer] = useState(2)
  const reduce = useReducedMotion()

  const mode = MODES.find((m) => m.id === modeId) || MODES[0]

  useGSAP(
    () => {
      if (reduce || !containerRef.current || !stackRef.current) return

      const rotX = gsap.quickTo(stackRef.current, "rotationX", {
        duration: 0.55,
        ease: "power3.out",
      })
      const rotY = gsap.quickTo(stackRef.current, "rotationY", {
        duration: 0.55,
        ease: "power3.out",
      })

      const el = containerRef.current
      const onMove = (e) => {
        const rect = el.getBoundingClientRect()
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        const ny = (e.clientY - rect.top) / rect.height - 0.5
        rotY(-14 + nx * 18)
        rotX(16 - ny * 14)
      }
      const onLeave = () => {
        rotY(-14)
        rotX(16)
      }

      el.addEventListener("mousemove", onMove)
      el.addEventListener("mouseleave", onLeave)
      return () => {
        el.removeEventListener("mousemove", onMove)
        el.removeEventListener("mouseleave", onLeave)
      }
    },
    { scope: containerRef, dependencies: [reduce] },
  )

  const layerOffset = (idx) => {
    const baseZ = (idx - 1) * 48
    const isFocused = focusedLayer === idx
    const isEnabled = mode.activeLayers.includes(idx)
    return {
      z: isFocused ? baseZ + 22 : baseZ,
      y: (1 - idx) * 26 + (isFocused ? -8 : 0),
      opacity: isEnabled ? 1 : 0.28,
      scale: isFocused ? 1.03 : 0.98,
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center py-4"
    >
      {/* Minimal Mode Pill */}
      <div className="relative z-20 mb-8 inline-flex items-center gap-1 rounded-full border border-[var(--v-border-strong)] bg-[var(--v-elevated)]/90 p-1 backdrop-blur-md">
        {MODES.map((m) => {
          const active = modeId === m.id
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeId(m.id)}
              className={`relative rounded-full px-3.5 py-1.5 font-jetbrains text-[11px] font-medium transition-colors ${
                active
                  ? "text-[var(--v-bg)]"
                  : "text-[var(--v-muted)] hover:text-[var(--v-ink)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="hero-stack-mode"
                  transition={motionSpring.selection}
                  className="absolute inset-0 rounded-full bg-[var(--v-ink)]"
                />
              )}
              <span className="relative z-10">{m.label}</span>
            </button>
          )
        })}
      </div>

      {/* 3D Isometric Document Stack */}
      <div
        className="relative flex h-[320px] w-full max-w-[400px] items-center justify-center sm:h-[340px]"
        style={{ perspective: "1200px" }}
      >
        <div
          ref={stackRef}
          className="relative flex h-[220px] w-[300px] items-center justify-center sm:w-[330px]"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(16deg) rotateY(-14deg)",
          }}
        >
          {/* Layer 0 (Back): Uploaded Course PDF / Slides */}
          <motion.button
            type="button"
            onClick={() => setFocusedLayer(0)}
            onMouseEnter={() => setFocusedLayer(0)}
            animate={reduce ? undefined : layerOffset(0)}
            transition={motionSpring.dialog}
            style={{ transformStyle: "preserve-3d" }}
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--v-border-strong)] bg-[var(--v-elevated)]/95 p-5 text-left shadow-[0_24px_50px_-24px_rgba(15,20,25,0.28)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-jetbrains text-[11px] font-semibold text-[var(--v-cobalt)]">
                <FileText size={14} />
                YOUR NOTES · .MD
              </span>
              <span className="rounded bg-[var(--v-surface)] px-2 py-0.5 font-jetbrains text-[10px] text-[var(--v-muted)]">
                p. 114
              </span>
            </div>

            {/* Visual Wireframe Lines + Highlighted Passage Bar */}
            <div className="space-y-2.5">
              <div className="h-2 w-4/5 rounded-full bg-[var(--v-border)]" />
              <div className="h-2.5 w-full rounded-full bg-[var(--v-signal)]/25 ring-1 ring-[var(--v-signal)]/50" />
              <div className="h-2 w-3/4 rounded-full bg-[var(--v-border)]" />
            </div>

            <div className="flex items-center justify-between font-jetbrains text-[10px] text-[var(--v-muted)]">
              <span>SHA-256 Verified</span>
              <span className="text-[var(--v-signal)]">[1] Anchor</span>
            </div>
          </motion.button>

          {/* Layer 1 (Middle): Peer-Reviewed Literature */}
          <motion.button
            type="button"
            onClick={() => setFocusedLayer(1)}
            onMouseEnter={() => setFocusedLayer(1)}
            animate={reduce ? undefined : layerOffset(1)}
            transition={motionSpring.dialog}
            style={{ transformStyle: "preserve-3d" }}
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--v-border-strong)] bg-[var(--v-surface)]/95 p-5 text-left shadow-[0_24px_50px_-24px_rgba(15,20,25,0.28)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-jetbrains text-[11px] font-semibold text-[var(--v-emerald)]">
                <Globe size={14} />
                SCHOLARLY INDEX
              </span>
              <span className="rounded bg-[var(--v-elevated)] px-2 py-0.5 font-jetbrains text-[10px] text-[var(--v-muted)]">
                DOI
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="h-2 w-5/6 rounded-full bg-[var(--v-border-strong)]/40" />
              <div className="h-2 w-2/3 rounded-full bg-[var(--v-border-strong)]/40" />
              <div className="h-2.5 w-11/12 rounded-full bg-[var(--v-emerald)]/25 ring-1 ring-[var(--v-emerald)]/50" />
            </div>

            <div className="flex items-center justify-between font-jetbrains text-[10px] text-[var(--v-muted)]">
              <span>OpenAlex · PubMed</span>
              <span className="text-[var(--v-emerald)]">[2] Peer-reviewed</span>
            </div>
          </motion.button>

          {/* Layer 2 (Front): Verified Synthesis Output */}
          <motion.button
            type="button"
            onClick={() => setFocusedLayer(2)}
            onMouseEnter={() => setFocusedLayer(2)}
            animate={reduce ? undefined : layerOffset(2)}
            transition={motionSpring.dialog}
            style={{ transformStyle: "preserve-3d" }}
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--v-cobalt)]/45 bg-[var(--v-invert-bg)] p-5 text-left text-white shadow-[0_32px_64px_-22px_rgba(15,20,25,0.55)]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-jetbrains text-[11px] font-semibold text-blue-300">
                <Sparkles size={14} className="text-[var(--v-signal)]" />
                VERITY ANSWER
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-jetbrains text-[10px] text-emerald-300">
                <CheckCircle2 size={11} />
                {mode.badge}
              </span>
            </div>

            {/* Visual Claim + Inline Citation Badges */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <div className="h-2.5 flex-1 rounded-full bg-white/80" />
                <span className="rounded bg-[var(--v-signal)] px-1.5 py-0.5 font-jetbrains text-[9.5px] font-bold text-white">
                  1
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-3/4 rounded-full bg-white/55" />
                <span className="rounded bg-blue-500 px-1.5 py-0.5 font-jetbrains text-[9.5px] font-bold text-white">
                  2
                </span>
              </div>
              <div className="h-2 w-1/2 rounded-full bg-white/25" />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3 font-jetbrains text-[10.5px] text-white/65">
              <span>Provenance: {mode.tag}</span>
              <span className="text-emerald-300">100% Grounded</span>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Subtle Layer Hint */}
      <div className="mt-4 flex items-center gap-4 font-jetbrains text-[10.5px] text-[var(--v-muted)]">
        {[
          { idx: 0, label: "01 Notes" },
          { idx: 1, label: "02 Literature" },
          { idx: 2, label: "03 Cited Output" },
        ].map((item) => (
          <button
            key={item.idx}
            type="button"
            onClick={() => setFocusedLayer(item.idx)}
            className={`transition-colors ${
              focusedLayer === item.idx
                ? "font-semibold text-[var(--v-ink)] underline underline-offset-4"
                : "hover:text-[var(--v-ink)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
