import { motion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface EditorialPillarsProps {
  copy: SiteContent['pillars'];
  onExplorePortfolio: () => void;
}

export function EditorialPillars({ copy, onExplorePortfolio }: EditorialPillarsProps) {
  return (
    <section className="bg-[#F3EEE8] border-t border-[#705949]/15 py-20 md:py-28 px-5 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.32, 0.72, 0, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 md:pb-16"
        >
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9D705E] font-medium">
              {copy.headerEyebrow}
            </p>
            <h2 className="font-editorial text-3xl md:text-5xl font-normal tracking-tight text-[#2B221C] max-w-2xl leading-[1.08]">
              {copy.headerTitle}
            </h2>
          </div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#705949]/75">
            SP DESIGN — 01 / 03
          </span>
        </motion.div>

        {/* Three Editorial Columns inspired by site2.png */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {copy.items.map((item, index) => (
            <motion.article
              key={item.code}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.32, 0.72, 0, 1],
              }}
              className="group flex flex-col justify-between"
            >
              <div>
                {/* Double-Bezel Framed Photography */}
                <div className="rounded-[1.6rem] bg-[#E0D3C0]/45 ring-1 ring-[#705949]/12 p-1.5 mb-6 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:ring-[#9D705E]/35">
                  <div className="relative overflow-hidden rounded-[calc(1.6rem-0.375rem)] aspect-[4/3] bg-[#DFD1BF]">
                    <img
                      src={item.image}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Eyebrow + Serif Headline + Calm Copy */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[10px] uppercase tracking-[0.22em] font-medium text-[#9D705E]">
                    {item.eyebrow}
                  </span>
                  <span className="text-[10px] tracking-[0.16em] text-[#705949]/70">
                    {item.swatchLabel}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl md:text-[1.85rem] leading-[1.15] text-[#2B221C] font-normal mb-3">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#705949] font-light mb-6">
                  {item.description}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onExplorePortfolio}
                  className="editorial-link text-[11px] uppercase tracking-[0.2em] font-medium text-[#2B221C] hover:text-[#9D705E] transition-colors cursor-pointer"
                >
                  <span>{copy.actionLabel}</span>
                  <ArrowRight size={13} weight="light" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
