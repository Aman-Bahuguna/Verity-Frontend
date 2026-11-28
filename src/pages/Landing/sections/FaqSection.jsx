import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Minus, Plus } from "lucide-react"
import Eyebrow from "../components/Eyebrow"
import { faqs } from "../constants"

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section
      id="faq"
      className="border-b border-border bg-background px-6 py-24 font-plex md:px-10 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1280px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Eyebrow>Frequently asked</Eyebrow>
          <h2
            data-reveal="true"
            className="mt-6 font-serif text-[clamp(2.1rem,4.2vw,3.2rem)] font-semibold leading-[1.1] tracking-[-0.01em]"
          >
            Clear rules for grounded study.
          </h2>
          <p
            data-reveal="true"
            className="mt-5 max-w-[380px] text-[15.5px] leading-[1.75] text-muted-foreground"
          >
            How Verity handles citations, uploaded coursework, privacy, and
            strict academic grounding.
          </p>
        </div>

        <div data-reveal="true" className="border-t border-border">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.question} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  className="group flex w-full items-start justify-between gap-5 py-5 text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-serif text-[20px] font-semibold leading-snug transition-colors sm:text-[21px] ${
                        isOpen ? "text-primary" : "text-foreground group-hover:text-primary"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>
                  <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                    {isOpen ? (
                      <Minus size={14} strokeWidth={1.6} aria-hidden="true" />
                    ) : (
                      <Plus size={14} strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${idx}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.28 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[640px] pb-6 pr-10 text-[15px] leading-[1.75] text-muted-foreground">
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
