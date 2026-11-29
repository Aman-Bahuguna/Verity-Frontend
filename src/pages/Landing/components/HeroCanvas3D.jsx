import { useEffect, useRef } from "react"
import { useReducedMotion } from "motion/react"

/**
 * Clean 3D-projected Horizon Ribbons & Depth Particles for the Hero background.
 * Adds subtle spatial depth and pointer parallax without visual clutter.
 */
export default function HeroCanvas3D() {
  const canvasRef = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let rafId = 0
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      width = rect ? rect.width : window.innerWidth
      height = rect ? rect.height : window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.tx = ((e.clientX - rect.left) / (rect.width || 1) - 0.5) * 2
      pointer.ty = ((e.clientY - rect.top) / (rect.height || 1) - 0.5) * 2
    }
    window.addEventListener("mousemove", onMouseMove, { passive: true })

    let t = 0
    const RIBBONS = 5
    const POINTS = 48

    const renderFrame = () => {
      const isDark = document.documentElement.classList.contains("dark")
      ctx.clearRect(0, 0, width, height)

      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04
      if (!reduce) t += 0.008

      // Soft ambient focal glow
      const gx = width * (0.65 + pointer.x * 0.04)
      const gy = height * (0.38 + pointer.y * 0.04)
      const grad = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(width, height) * 0.55)
      if (isDark) {
        grad.addColorStop(0, "rgba(96, 165, 250, 0.12)")
        grad.addColorStop(0.5, "rgba(45, 82, 127, 0.06)")
        grad.addColorStop(1, "rgba(9, 12, 18, 0)")
      } else {
        grad.addColorStop(0, "rgba(45, 82, 127, 0.09)")
        grad.addColorStop(0.5, "rgba(217, 72, 15, 0.035)")
        grad.addColorStop(1, "rgba(242, 239, 233, 0)")
      }
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      // 3D-projected undulating contour ribbons
      const fov = 500
      for (let r = 0; r < RIBBONS; r++) {
        const zBase = -120 + r * 75
        const alpha = isDark ? 0.14 - r * 0.018 : 0.12 - r * 0.015

        ctx.beginPath()
        for (let i = 0; i <= POINTS; i++) {
          const u = i / POINTS
          const worldX = (u - 0.5) * width * 1.35
          const wave =
            Math.sin(u * 4.2 + t + r * 0.7) * 38 +
            Math.cos(u * 2.4 - t * 0.7 + r) * 22
          const worldY = height * 0.24 + r * 36 + wave + pointer.y * (18 + r * 6)
          const z = zBase + Math.sin(u * 3 + t) * 25
          const scale = fov / (fov + z + 240)

          const sx = width * 0.5 + (worldX + pointer.x * 30) * scale
          const sy = height * 0.5 + (worldY - height * 0.32) * scale

          if (i === 0) ctx.moveTo(sx, sy)
          else ctx.lineTo(sx, sy)
        }

        ctx.strokeStyle = isDark
          ? `rgba(147, 197, 253, ${Math.max(0.03, alpha)})`
          : `rgba(45, 82, 127, ${Math.max(0.03, alpha)})`
        ctx.lineWidth = 1.15
        ctx.stroke()
      }

      if (!reduce) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    renderFrame()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", onMouseMove)
    }
  }, [reduce])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
