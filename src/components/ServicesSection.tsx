import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle } from '@phosphor-icons/react';
import type { ServiceTier, SiteContent } from '../data/content';

interface ServicesSectionProps {
  copy: SiteContent['services'];
  selectedTierId: ServiceTier['id'];
  onSelectTier: (tierId: ServiceTier['id']) => void;
  onProceedToBook: (tierId: ServiceTier['id']) => void;
}

export function ServicesSection({
  copy,
  selectedTierId,
  onSelectTier,
  onProceedToBook,
}: ServicesSectionProps) {
  return (
    <section
      id="usluge"
      className="bg-[#E0D3C0] text-[#5B493B] py-24 md:py-32 px-5 md:px-10 relative"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Architectural Monograph Header Directly Honoring Post 1 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.32, 0.72, 0, 1] }}
          className="max-w-3xl mx-auto text-center space-y-6 pb-16 md:pb-20"
        >
          <div className="flex items-center justify-center gap-5 text-[10px] uppercase tracking-[0.26em] text-[#705949]">
            <span>{copy.topLeft}</span>
            <span className="h-px w-16 md:w-28 bg-[#705949]/35" />
            <span>{copy.topRight}</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-normal uppercase tracking-[0.02em] leading-[1.02] text-[#503F32]">
            {copy.title}
          </h2>

          <div className="w-px h-10 bg-[#705949]/35 mx-auto" />

          <div className="space-y-2 text-base md:text-lg text-[#5B493B] max-w-xl mx-auto font-light leading-relaxed">
            <p>{copy.lead1}</p>
            <p className="font-medium text-[#3D2F25]">{copy.lead2}</p>
          </div>
        </motion.div>

        {/* Interactive 3-Tier Architectural Support Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {copy.tiers.map((tier, idx) => {
            const isSelected = selectedTierId === tier.id;
            const isComplete = tier.id === 'complete';

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.08,
                  ease: [0.32, 0.72, 0, 1],
                }}
                onClick={() => onSelectTier(tier.id)}
                className={`rounded-[2rem] p-2 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer flex flex-col ${
                  isComplete
                    ? 'bg-[#2B221C]/12 ring-2 ring-[#2B221C]'
                    : isSelected
                    ? 'bg-[#F3EEE8]/75 ring-2 ring-[#9D705E]'
                    : 'bg-[#F3EEE8]/45 ring-1 ring-[#705949]/20 hover:ring-[#705949]/45'
                }`}
              >
                <div
                  className={`flex-1 rounded-[calc(2rem-0.5rem)] p-7 md:p-8 flex flex-col justify-between transition-colors duration-500 ${
                    isComplete
                      ? 'bg-[#2B221C] text-[#F3EEE8]'
                      : 'bg-[#F3EEE8] text-[#2B221C]'
                  }`}
                >
                  <div>
                    {/* Top Code & Popular Badge */}
                    <div className="flex items-center justify-between gap-2 pb-5 border-b border-current/12">
                      <span
                        className={`text-[10px] uppercase tracking-[0.24em] font-semibold ${
                          isComplete ? 'text-[#E0D3C0]' : 'text-[#9D705E]'
                        }`}
                      >
                        {tier.code}
                      </span>
                      {tier.badge ? (
                        <span className="rounded-full bg-[#9D705E] text-[#F3EEE8] px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-medium">
                          {tier.badge}
                        </span>
                      ) : (
                        <span
                          className={`text-[10px] uppercase tracking-[0.18em] ${
                            isComplete ? 'text-[#E0D3C0]/70' : 'text-[#705949]/75'
                          }`}
                        >
                          {tier.duration}
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div className="pt-6 space-y-3">
                      <h3 className="font-editorial text-3xl md:text-[2.1rem] leading-[1.1] font-normal">
                        {tier.title}
                      </h3>
                      <p
                        className={`text-sm leading-relaxed font-light ${
                          isComplete ? 'text-[#E0D3C0]/85' : 'text-[#705949]'
                        }`}
                      >
                        {tier.subtitle}
                      </p>
                    </div>

                    {/* Meta: Ideal For & Timeline */}
                    <div
                      className={`mt-6 pt-5 border-t border-current/12 space-y-2 text-xs ${
                        isComplete ? 'text-[#E0D3C0]/80' : 'text-[#705949]'
                      }`}
                    >
                      <p>
                        <span className="uppercase tracking-[0.16em] text-[10px] font-semibold block mb-0.5 opacity-75">
                          {copy.idealLabel}
                        </span>
                        {tier.idealFor}
                      </p>
                      <p>
                        <span className="uppercase tracking-[0.16em] text-[10px] font-semibold block mb-0.5 opacity-75">
                          {copy.durationLabel}
                        </span>
                        {tier.duration}
                      </p>
                    </div>

                    {/* Deliverables List Styled Like Post 3 Horizontal Em-Dash Lines */}
                    <div className="mt-6 pt-5 border-t border-current/12">
                      <p className="text-[10px] uppercase tracking-[0.2em] font-semibold mb-4 opacity-75">
                        {copy.deliverablesLabel}
                      </p>
                      <ul className="space-y-2.5">
                        {tier.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm font-light">
                            <span
                              className={`mt-2.5 w-4 h-px shrink-0 ${
                                isComplete ? 'bg-[#9D705E]' : 'bg-[#705949]/60'
                              }`}
                            />
                            <span
                              className={
                                isComplete ? 'text-[#F3EEE8]/95' : 'text-[#2B221C]/90'
                              }
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Closing Quote & Conversion Button */}
                  <div className="mt-8 pt-6 border-t border-current/12 space-y-5">
                    <p
                      className={`font-editorial italic text-lg leading-snug ${
                        isComplete ? 'text-[#E0D3C0]' : 'text-[#705949]'
                      }`}
                    >
                      “{tier.closingQuote}”
                    </p>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onProceedToBook(tier.id);
                      }}
                      className={`w-full group inline-flex items-center justify-between rounded-full pl-5 pr-2 py-2 text-[11px] uppercase tracking-[0.16em] font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                        isComplete
                          ? 'bg-[#E0D3C0] text-[#2B221C] hover:bg-[#F3EEE8]'
                          : 'bg-[#2B221C] text-[#F3EEE8] hover:bg-[#3B2E26]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {isSelected && <CheckCircle size={15} weight="fill" />}
                        <span>{tier.ctaLabel}</span>
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isComplete ? 'bg-[#2B221C]/12' : 'bg-[#F3EEE8]/15'
                        }`}
                      >
                        <ArrowUpRight size={15} weight="light" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Monograph Lockup Honoring Post 1 & Post 3 */}
        <div className="pt-14 md:pt-16 flex items-center justify-center gap-5 text-center">
          <span className="h-px w-12 md:w-28 bg-[#705949]/35" />
          <div>
            <p className="text-xs uppercase tracking-[0.26em] font-medium text-[#503F32]">
              {copy.footerTag}
            </p>
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#705949] mt-1">
              {copy.footerSub}
            </p>
          </div>
          <span className="h-px w-12 md:w-28 bg-[#705949]/35" />
        </div>
      </div>
    </section>
  );
}
