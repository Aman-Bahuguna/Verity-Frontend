import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Plus } from "lucide-react"
import { faqs } from "../constants"

const disclosureEase = [0.215, 0.61, 0.355, 1]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section
      id="faq"
      className="border-b border-[var(--v-border)] bg-[var(--v-bg)] py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--v-cobalt)]">
            Questions &amp; Grounding Rules
          </span>
          <h2 className="mt-3 font-editorial text-[clamp(2.35rem,4.3vw,3.5rem)] leading-[1.06] tracking-[-0.02em] text-[var(--v-ink)]">
            Clear rules for grounded study.
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.7] text-[var(--v-muted)]">
            How Verity handles citations, uploaded coursework, privacy, and
            strict academic grounding.
          </p>
        </div>

        <div className="border-t border-[var(--v-border)]">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className="border-b border-[var(--v-border)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                >
                  <span
                    className={`font-editorial text-[23px] leading-snug transition-colors sm:text-[25px] ${
                      isOpen
                        ? "text-[var(--v-cobalt)]"
                        : "text-[var(--v-ink)] group-hover:text-[var(--v-cobalt)]"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`mt-1 flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                      isOpen
                        ? "border-[var(--v-cobalt)] bg-[var(--v-cobalt)] text-[var(--v-cobalt-fg)]"
                        : "border-[var(--v-border)] bg-[var(--v-elevated)] text-[var(--v-muted)] group-hover:border-[var(--v-border-strong)] group-hover:text-[var(--v-ink)]"
                    }`}
                  >
                    <Plus
                      size={15}
                      className={`transition-transform duration-350 ease-[cubic-bezier(0.215,0.61,0.355,1)] ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      initial={
                        reduce
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0, filter: "blur(2px)" }
                      }
                      animate={{
                        height: "auto",
                        opacity: 1,
                        filter: "blur(0px)",
                        transitionEnd: { filter: "none" },
                      }}
                      exit={
                        reduce
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0, filter: "blur(2px)" }
                      }
                      transition={{ duration: 0.35, ease: disclosureEase }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-6 pr-8 text-[15px] leading-[1.74] text-[var(--v-muted)]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
