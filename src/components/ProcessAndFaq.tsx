import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Quotes } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface ProcessAndFaqProps {
  processCopy: SiteContent['process'];
  reflectionsCopy: SiteContent['reflections'];
  faqCopy: SiteContent['faq'];
}

export function ProcessAndFaq({
  processCopy,
  reflectionsCopy,
  faqCopy,
}: ProcessAndFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="proces"
      className="bg-[#F3EEE8] text-[#2B221C] py-24 md:py-32 px-5 md:px-10 border-t border-[#705949]/15"
    >
      <div className="mx-auto max-w-[1400px] space-y-24 md:space-y-32">
        {/* Process 4-Step Editorial Matrix */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 md:pb-16 border-b border-[#705949]/15"
          >
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9D705E] font-medium">
                {processCopy.eyebrow}
              </p>
              <h2 className="font-editorial text-4xl md:text-5xl font-normal tracking-tight leading-[1.06]">
                {processCopy.title}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm md:text-base text-[#705949] font-light leading-relaxed">
                {processCopy.subtitle}
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-12">
            {processCopy.steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.08,
                  ease: [0.32, 0.72, 0, 1],
                }}
                className="flex flex-col justify-between border-t border-[#705949]/25 pt-6 space-y-6"
              >
                <div className="space-y-3">
                  <span className="font-editorial text-4xl font-light text-[#9D705E]">
                    {step.number}
                  </span>
                  <h3 className="font-editorial text-2xl font-normal text-[#2B221C]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#705949] font-light">
                    {step.detail}
                  </p>
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#2B221C]/80 pt-3 border-t border-[#705949]/12">
                  {step.outcome}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Client Reflections + FAQ Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-8 border-t border-[#705949]/15">
          {/* Left: Client Reflections */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9D705E] font-medium">
                {reflectionsCopy.eyebrow}
              </p>
              <h2 className="font-editorial text-3xl md:text-4xl font-normal leading-[1.1]">
                {reflectionsCopy.title}
              </h2>
            </div>

            <div className="space-y-6">
              {reflectionsCopy.items.map((item) => (
                <div
                  key={item.author}
                  className="rounded-[1.6rem] bg-[#EBE2D5]/75 ring-1 ring-[#705949]/12 p-7 space-y-4"
                >
                  <Quotes size={22} weight="light" className="text-[#9D705E]" />
                  <p className="font-editorial italic text-xl md:text-2xl leading-snug text-[#2B221C]">
                    “{item.quote}”
                  </p>
                  <div className="pt-2 border-t border-[#705949]/15">
                    <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[#2B221C]">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#705949] font-light mt-0.5">
                      {item.project}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#9D705E] font-medium">
                {faqCopy.eyebrow}
              </p>
              <h2 className="font-editorial text-3xl md:text-4xl font-normal leading-[1.1]">
                {faqCopy.title}
              </h2>
            </div>

            <div className="divide-y divide-[#705949]/20 border-y border-[#705949]/20">
              {faqCopy.items.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span className="font-editorial text-xl md:text-2xl text-[#2B221C] group-hover:text-[#9D705E] transition-colors">
                        {item.question}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-[#705949]/25 flex items-center justify-center shrink-0 text-[#705949] group-hover:bg-[#2B221C] group-hover:text-[#F3EEE8] transition-colors">
                        {isOpen ? (
                          <Minus size={14} weight="light" />
                        ) : (
                          <Plus size={14} weight="light" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 pr-10 text-sm md:text-base leading-relaxed text-[#705949] font-light">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
