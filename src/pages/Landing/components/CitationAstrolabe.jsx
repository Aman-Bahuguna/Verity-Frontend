import { useRef, useState } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { motion, useReducedMotion } from "motion/react"
import { spring as motionSpring } from "@animate-ui/react/utils/motion"

gsap.registerPlugin(useGSAP)

const MODES = [
  {
    id: "hybrid",
    label: "Hybrid",
    activeLayers: [0, 1, 2],
    scopeLabel: "Notes + journal",
    footnote: "[1] Lecture 07, p. 114  ·  [2] Circ. Res. (1974)",
  },
  {
    id: "syllabus",
    label: "Course notes",
    activeLayers: [0, 2],
    scopeLabel: "Notes only",
    footnote: "[1] Cardiovascular_Physiology.pdf, p. 114",
  },
  {
    id: "web",
    label: "Literature",
    activeLayers: [1, 2],
    scopeLabel: "Peer-reviewed",
    footnote: "[2] Circulation Research · 10.1161/01.res.35",
  },
]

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

      const mm = gsap.matchMedia()
      mm.add("(hover: hover) and (pointer: fine)", () => {
        gsap.set(stackRef.current, { rotationX: 16, rotationY: -14 })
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
      })

      mm.add("(hover: none), (pointer: coarse)", () => {
        gsap.set(stackRef.current, { rotationX: 8, rotationY: -6 })
      })
    },
    { scope: containerRef, dependencies: [reduce] },
  )

  const layerOffset = (idx) => {
    const baseZ = (idx - 1) * 38
    const isFocused = focusedLayer === idx
    const isEnabled = mode.activeLayers.includes(idx)
    return {
      z: isFocused ? baseZ + 20 : baseZ,
      y: (1 - idx) * 22 + (isFocused ? -6 : 0),
      opacity: isEnabled ? 1 : 0.28,
      scale: isFocused ? 1.02 : 0.96,
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative flex w-full flex-col items-center justify-center py-2 sm:py-4"
    >
      {/* Scope Switcher */}
      <div className="relative z-20 mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--v-border-strong)] bg-[var(--v-elevated)]/90 p-1 backdrop-blur-md sm:mb-8">
        {MODES.map((m) => {
          const active = modeId === m.id
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setModeId(m.id)}
              className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 ${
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
        className="relative flex h-[276px] w-full max-w-[410px] items-center justify-center sm:h-[340px]"
        style={{ perspective: "1200px" }}
      >
        <div
          ref={stackRef}
          className="relative flex h-[212px] w-[min(288px,82vw)] items-center justify-center sm:h-[224px] sm:w-[344px]"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(8deg) rotateY(-6deg)",
          }}
        >
          {/* Layer 0 (Back): Uploaded Course PDF */}
          <motion.button
            type="button"
            onClick={() => setFocusedLayer(0)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setFocusedLayer(0)
            }}
            animate={reduce ? undefined : layerOffset(0)}
            transition={motionSpring.dialog}
            style={{
              transformStyle: "preserve-3d",
              zIndex: focusedLayer === 0 ? 30 : 10,
            }}
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--v-border-strong)] bg-[var(--v-elevated)]/95 p-4 text-left shadow-[0_24px_50px_-24px_rgba(15,20,25,0.28)] backdrop-blur-md sm:p-5"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--v-muted)]">
              <span className="truncate font-medium text-[var(--v-ink)]">
                Cardiovascular_Physiology.pdf
              </span>
              <span className="shrink-0 font-jetbrains text-[10.5px]">p. 114</span>
            </div>

            <p className="border-l-2 border-[var(--v-signal)] pl-3 text-[12px] leading-relaxed text-[var(--v-ink)]/90 sm:text-[12.5px]">
              “Stroke volume rises in direct proportion to end-diastolic ventricular filling volume.”
            </p>

            <div className="flex items-center justify-between border-t border-[var(--v-border)] pt-2 text-[11px] text-[var(--v-muted)] sm:pt-2.5">
              <span>Lecture 07 · Guyton Ch. 9</span>
              <span className="font-jetbrains text-[10.5px] font-semibold text-[var(--v-signal)]">
                [1]
              </span>
            </div>
          </motion.button>

          {/* Layer 1 (Middle): Peer-Reviewed Paper */}
          <motion.button
            type="button"
            onClick={() => setFocusedLayer(1)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setFocusedLayer(1)
            }}
            animate={reduce ? undefined : layerOffset(1)}
            transition={motionSpring.dialog}
            style={{
              transformStyle: "preserve-3d",
              zIndex: focusedLayer === 1 ? 30 : 20,
            }}
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--v-border-strong)] bg-[var(--v-surface)]/95 p-4 text-left shadow-[0_24px_50px_-24px_rgba(15,20,25,0.28)] backdrop-blur-md sm:p-5"
          >
            <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--v-muted)]">
              <span className="truncate font-medium text-[var(--v-ink)]">Circulation Research</span>
              <span className="shrink-0 font-jetbrains text-[10.5px]">Vol. 35 · 1974</span>
            </div>

            <p className="border-l-2 border-[var(--v-cobalt)] pl-3 text-[12px] leading-relaxed text-[var(--v-ink)]/90 sm:text-[12.5px]">
              “Sarcomere stretch from 1.8 to 2.2 μm increases troponin C affinity for Ca²⁺.”
            </p>

            <div className="flex items-center justify-between border-t border-[var(--v-border)] pt-2 text-[11px] text-[var(--v-muted)] sm:pt-2.5">
              <span className="truncate font-jetbrains text-[10px]">doi:10.1161/01.res.35</span>
              <span className="shrink-0 font-jetbrains text-[10.5px] font-semibold text-[var(--v-cobalt)]">
                [2]
              </span>
            </div>
          </motion.button>

          {/* Layer 2 (Front): Cited Answer */}
          <motion.button
            type="button"
            onClick={() => setFocusedLayer(2)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setFocusedLayer(2)
            }}
            animate={reduce ? undefined : layerOffset(2)}
            transition={motionSpring.dialog}
            style={{
              transformStyle: "preserve-3d",
              zIndex: focusedLayer === 2 ? 30 : 25,
            }}
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/14 bg-[var(--v-invert-bg)] p-4 text-left text-white shadow-[0_32px_64px_-22px_rgba(15,20,25,0.55)] sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-medium text-white/90">
                Frank–Starling law
              </span>
              <span className="shrink-0 text-[11px] text-white/50">
                {mode.scopeLabel}
              </span>
            </div>

            {modeId === "hybrid" && (
              <p className="text-[12px] leading-[1.55] text-white/90 sm:text-[13px] sm:leading-[1.6]">
                Higher venous return stretches ventricular fibers before systole{" "}
                <span className="font-jetbrains text-[11px] text-[var(--v-signal)]">[1]</span>,
                raising myofilament Ca²⁺ sensitivity and stroke volume{" "}
                <span className="font-jetbrains text-[11px] text-blue-400">[2]</span>.
              </p>
            )}

            {modeId === "syllabus" && (
              <p className="text-[12px] leading-[1.55] text-white/90 sm:text-[13px] sm:leading-[1.6]">
                Greater end-diastolic filling volume stretches the ventricular wall,
                causing the heart to eject a proportionally larger stroke volume{" "}
                <span className="font-jetbrains text-[11px] text-[var(--v-signal)]">[1]</span>.
              </p>
            )}

            {modeId === "web" && (
              <p className="text-[12px] leading-[1.55] text-white/90 sm:text-[13px] sm:leading-[1.6]">
                Stretching cardiac sarcomeres toward 2.2 μm increases troponin C
                affinity for Ca²⁺, strengthening contractile force{" "}
                <span className="font-jetbrains text-[11px] text-blue-400">[2]</span>.
              </p>
            )}

            <div className="truncate border-t border-white/10 pt-2 font-jetbrains text-[10px] text-white/55 sm:pt-2.5 sm:text-[10.5px]">
              {mode.footnote}
            </div>
          </motion.button>
        </div>
      </div>

      {/* Layer Switcher */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[var(--v-muted)] sm:mt-4 sm:gap-5">
        {[
          { idx: 0, label: "Course notes" },
          { idx: 1, label: "Journal paper" },
          { idx: 2, label: "Cited answer" },
        ].map((item) => (
          <button
            key={item.idx}
            type="button"
            onClick={() => setFocusedLayer(item.idx)}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              focusedLayer === item.idx
                ? "bg-[var(--v-surface)] font-medium text-[var(--v-ink)] sm:bg-transparent sm:underline sm:underline-offset-4"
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
