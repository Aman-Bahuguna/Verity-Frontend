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
      className="flex flex-col justify-center border-b border-border bg-secondary/45 px-6 py-24 md:px-12 lg:px-16 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1472px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div>
          <Eyebrow number="05">FREQUENTLY ASKED</Eyebrow>
          <h2
            data-reveal="true"
            className="mt-7 font-display text-[clamp(2.5rem,9vw,4.2rem)] leading-[1.04]"
          >
            Clear rules for{" "}
            <span className="italic text-primary">grounded study.</span>
          </h2>
          <p
            data-reveal="true"
            className="mt-5 max-w-[350px] text-[13px] leading-7 text-muted-foreground"
          >
            Everything you need to know about how Verity handles citations,
            uploaded coursework, privacy, and strict academic grounding.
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
                    <span className="text-[10px] font-medium tabular-nums text-muted-foreground">
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-display text-2xl leading-snug transition-colors sm:text-[26px] ${
                        isOpen ? "text-primary" : "text-foreground group-hover:text-primary"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>
                  <span className="mt-1.5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary">
                    {isOpen ? (
                      <Minus size={16} strokeWidth={1.4} aria-hidden="true" />
                    ) : (
                      <Plus size={16} strokeWidth={1.4} aria-hidden="true" />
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
                      <p className="pb-6 pl-8 pr-4 text-[13px] leading-7 text-muted-foreground">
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
