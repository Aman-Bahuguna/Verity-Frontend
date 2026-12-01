import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic"
import { Button } from "@animate-ui/react/primitives/buttons/button"
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import HeroCanvas3D from "../components/HeroCanvas3D"
import CitationAstrolabe from "../components/CitationAstrolabe"

export default function HeroSection({ onStartAsking, navigate }) {
  const user = useSelector((state) => state.auth?.user)

  return (
    <section
      id="home"
      className="relative flex min-h-[100dvh] flex-col overflow-hidden border-b border-[var(--v-border)] pt-20 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Interactive 3D-projected Knowledge Constellation background */}
      <HeroCanvas3D />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 sm:px-6">
        {/* Asymmetric Hero Split — centered in available viewport space */}
        <div className="my-auto grid items-center gap-8 py-4 sm:gap-10 sm:py-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Left: Kinetic Editorial Typography */}
          <div>
            <h1 className="font-editorial text-[clamp(2.65rem,8.4vw,5.5rem)] leading-[0.96] tracking-[-0.028em] text-[var(--v-ink)]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-wf-anchor block">Every claim,</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-wf-word block">traced to its</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-wf-light block">exact page.</span>
              </span>
            </h1>

            <p className="hero-detail mt-5 max-w-[46ch] text-[15px] leading-[1.66] text-[var(--v-muted)] sm:mt-6 sm:text-[17px]">
              Upload your textbooks, lecture slides, or notes—or query 250M+
              peer-reviewed papers. Verity pairs plain-language explanations with
              the exact passage they came from, and abstains when evidence is
              missing.
            </p>

            {/* Primary CTAs — stacked cleanly on narrow mobile, single-row on sm+ */}
            <div className="hero-detail mt-6 flex flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <div className="hidden sm:block">
                <Magnetic strength={0.22} range={110}>
                  <Button
                    type="button"
                    onClick={onStartAsking}
                    hoverScale={1.02}
                    tapScale={0.97}
                    className="inline-flex items-center justify-center rounded-xl bg-[var(--v-cobalt)] px-6 py-3.5 text-[14px] font-semibold text-[var(--v-cobalt-fg)] shadow-[0_14px_30px_-14px_rgba(30,58,138,0.6)] transition-opacity hover:opacity-95"
                  >
                    <span>Try a sample question</span>
                  </Button>
                </Magnetic>
              </div>
              <button
                type="button"
                onClick={onStartAsking}
                className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--v-cobalt)] px-5 py-3.5 text-[14px] font-semibold text-[var(--v-cobalt-fg)] shadow-[0_14px_30px_-14px_rgba(30,58,138,0.6)] transition-transform active:scale-[0.98] sm:hidden"
              >
                <span>Try a sample question</span>
              </button>

              <Button asChild hoverScale={1.01} tapScale={0.98}>
                <Link
                  to={user ? "/dashboard" : "/sign-up"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--v-border-strong)] bg-[var(--v-elevated)]/90 px-5 py-3.5 text-[14px] font-semibold text-[var(--v-ink)] backdrop-blur-sm transition-colors hover:border-[var(--v-ink)] sm:w-auto"
                >
                  <span>{user ? "Open study desk" : "Create free account"}</span>
                  <ArrowUpRight size={15} />
                </Link>
              </Button>

              <button
                type="button"
                onClick={() => navigate("pipeline")}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-[var(--v-muted)] transition-colors hover:text-[var(--v-ink)] sm:py-3"
              >
                <span>How it verifies</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Right: 3D Interactive Citation Astrolabe (No Card) */}
          <div className="hero-stage min-w-0">
            <CitationAstrolabe />
          </div>
        </div>

        {/* Architectural Metric Strip — anchored to bottom of hero */}
        <div className="hero-detail mt-6 grid grid-cols-1 divide-y divide-[var(--v-border)] border-t border-[var(--v-border)] pt-4 sm:mt-8 sm:pt-6 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 lg:py-1 lg:pr-6">
            <div className="font-editorial text-[34px] leading-none tracking-[-0.02em] text-[var(--v-ink)] tabular-nums sm:text-[38px]">
              <CountingNumber number={250} fromNumber={190} inView />
              <span className="text-[var(--v-cobalt)]">M+</span>
            </div>
            <p className="text-[12.5px] font-medium text-[var(--v-muted)] sm:text-[13px]">
              Peer-reviewed papers &amp; indexes
            </p>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3 lg:px-6 lg:py-1">
            <div className="flex items-baseline gap-2 font-editorial text-[34px] leading-none tracking-[-0.02em] text-[var(--v-ink)] tabular-nums sm:text-[38px]">
              <CountingNumber number={4} fromNumber={0} inView />
              <span className="font-jetbrains text-[10.5px] font-medium text-[var(--v-muted)] sm:text-[11px]">
                PDF · PPTX · DOCX · TXT
              </span>
            </div>
            <p className="text-[12.5px] font-medium text-[var(--v-muted)] sm:text-[13px]">
              Page-anchored Markdown
            </p>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3 lg:py-1 lg:pl-6">
            <div className="flex items-baseline gap-2 font-editorial text-[34px] leading-none tracking-[-0.02em] text-[var(--v-ink)] tabular-nums sm:text-[38px]">
              <CountingNumber number={0} fromNumber={12} inView />
              <span className="font-jetbrains text-[10.5px] font-medium text-[var(--v-signal)] sm:text-[11px]">
                STRICT ABSTENTION
              </span>
            </div>
            <p className="text-[12.5px] font-medium text-[var(--v-muted)] sm:text-[13px]">
              Fabricated citations tolerated
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
