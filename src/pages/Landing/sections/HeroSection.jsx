import { Link } from "react-router-dom"
import { useSelector } from "react-redux"
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic"
import { Button } from "@animate-ui/react/primitives/buttons/button"
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react"
import HeroCanvas3D from "../components/HeroCanvas3D"
import CitationAstrolabe from "../components/CitationAstrolabe"

export default function HeroSection({ onStartAsking, navigate }) {
  const user = useSelector((state) => state.auth?.user)

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--v-border)] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Interactive 3D-projected Knowledge Constellation background */}
      <HeroCanvas3D />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Asymmetric Hero Split */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Left: Kinetic Editorial Typography */}
          <div>
            <h1 className="font-editorial text-[clamp(3.25rem,6.4vw,5.5rem)] leading-[0.95] tracking-[-0.028em] text-[var(--v-ink)]">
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

            <p className="hero-detail mt-6 max-w-[46ch] text-[16px] leading-[1.68] text-[var(--v-muted)] sm:text-[17px]">
              Upload your textbooks, lecture slides, or notes—or query 250M+
              peer-reviewed papers. Verity pairs plain-language explanations with
              the exact passage they came from, and abstains when evidence is
              missing.
            </p>

            {/* Primary CTAs — clean single-row alignment */}
            <div className="hero-detail mt-8 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.22} range={110}>
                <Button
                  type="button"
                  onClick={onStartAsking}
                  hoverScale={1.02}
                  tapScale={0.97}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--v-cobalt)] px-6 py-3.5 text-[14px] font-semibold text-[var(--v-cobalt-fg)] shadow-[0_14px_30px_-14px_rgba(30,58,138,0.6)] transition-opacity hover:opacity-95"
                >
                  <Sparkles size={16} aria-hidden="true" />
                  <span>Try a sample question</span>
                </Button>
              </Magnetic>

              <Button asChild hoverScale={1.01} tapScale={0.98}>
                <Link
                  to={user ? "/dashboard" : "/sign-up"}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--v-border-strong)] bg-[var(--v-elevated)]/90 px-5 py-3.5 text-[14px] font-semibold text-[var(--v-ink)] backdrop-blur-sm transition-colors hover:border-[var(--v-ink)]"
                >
                  <span>{user ? "Open study desk" : "Create free account"}</span>
                  <ArrowUpRight size={15} />
                </Link>
              </Button>

              <button
                type="button"
                onClick={() => navigate("pipeline")}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-3 text-[13px] font-medium text-[var(--v-muted)] transition-colors hover:text-[var(--v-ink)]"
              >
                <span>How it verifies</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Right: 3D Interactive Citation Astrolabe (No Card) */}
          <div className="hero-stage">
            <CitationAstrolabe />
          </div>
        </div>

        {/* Architectural Metric Strip — clean hairline rules, no heavy box */}
        <div className="hero-detail mt-14 grid grid-cols-1 divide-y divide-[var(--v-border)] border-t border-b border-[var(--v-border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-baseline justify-between gap-4 py-5 sm:pr-6">
            <div className="font-editorial text-[40px] leading-none tracking-[-0.02em] text-[var(--v-ink)] tabular-nums">
              <CountingNumber number={250} fromNumber={190} inView />
              <span className="text-[var(--v-cobalt)]">M+</span>
            </div>
            <p className="text-[13px] font-medium text-[var(--v-muted)] sm:mt-1.5">
              Peer-reviewed papers &amp; indexes
            </p>
          </div>

          <div className="flex items-baseline justify-between gap-4 py-5 sm:px-6">
            <div className="font-editorial text-[40px] leading-none tracking-[-0.02em] text-[var(--v-ink)] tabular-nums">
              <CountingNumber number={4} fromNumber={0} inView />
              <span className="ml-2 font-jetbrains text-[12px] font-medium text-[var(--v-muted)]">
                PDF · PPTX · DOCX · TXT
              </span>
            </div>
            <p className="text-[13px] font-medium text-[var(--v-muted)] sm:mt-1.5">
              Page-anchored Markdown
            </p>
          </div>

          <div className="flex items-baseline justify-between gap-4 py-5 sm:pl-6">
            <div className="font-editorial text-[40px] leading-none tracking-[-0.02em] text-[var(--v-ink)] tabular-nums">
              <CountingNumber number={0} fromNumber={12} inView />
              <span className="ml-2 font-jetbrains text-[11px] font-medium text-[var(--v-signal)]">
                STRICT ABSTENTION
              </span>
            </div>
            <p className="text-[13px] font-medium text-[var(--v-muted)] sm:mt-1.5">
              Fabricated citations tolerated
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
