import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface HeroProps {
  copy: SiteContent['hero'];
  onPrimaryClick: () => void;
  onSecondaryClick: () => void;
}

export function Hero({ copy, onPrimaryClick, onSecondaryClick }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const mainImageY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const insetImageY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[94dvh] bg-[#F3EEE8] pt-24 md:pt-28 pb-16 md:pb-24 px-5 md:px-10 overflow-hidden"
    >
      {/* Subtle architectural corner warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#E0D3C0]/45 blur-3xl"
      />

      <div className="mx-auto max-w-[1400px] relative">
        {/* Top Symmetrical Folio Hairline Bar inspired by Post 1 & site1 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="flex items-center justify-between gap-4 pb-6 md:pb-8 border-b border-[#705949]/15 text-[10px] uppercase tracking-[0.26em] text-[#705949]"
        >
          <span>{copy.folioLeft}</span>
          <span className="hidden sm:block h-px flex-1 max-w-[140px] bg-[#705949]/25" />
          <span className="hidden md:inline-block text-[#9D705E] font-medium">
            {copy.folioCenter}
          </span>
          <span className="hidden sm:block h-px flex-1 max-w-[140px] bg-[#705949]/25" />
          <span>{copy.folioRight}</span>
        </motion.div>

        {/* Main Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-10 md:pt-14">
          {/* Left Typography Column */}
          <div className="lg:col-span-7 space-y-7 md:space-y-9">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
              className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#9D705E]"
            >
              {copy.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.18, ease: [0.32, 0.72, 0, 1] }}
              className="font-editorial text-[clamp(3rem,6.3vw,5.75rem)] leading-[0.98] tracking-[-0.02em] font-normal text-[#2B221C] max-w-4xl"
            >
              <span className="block">{copy.headlineLine1}</span>
              <span className="block">
                {copy.headlineLine2}{' '}
                <em className="italic font-light text-[#705949]">{copy.headlineAccent}</em>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.32, 0.72, 0, 1] }}
              className="text-base md:text-lg leading-relaxed text-[#705949] max-w-[54ch] font-light"
            >
              {copy.subheadline}
            </motion.p>

            {/* Primary & Secondary CTAs (High Conversion Clarity) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-wrap items-center gap-6 pt-2"
            >
              <button
                type="button"
                onClick={onPrimaryClick}
                className="group inline-flex items-center gap-4 rounded-full bg-[#2B221C] text-[#F3EEE8] pl-7 pr-2.5 py-2.5 text-xs uppercase tracking-[0.18em] font-medium shadow-[0_18px_38px_-14px_rgba(43,34,28,0.35)] hover:bg-[#3A2E26] active:scale-[0.98] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
              >
                <span>{copy.primaryCta}</span>
                <span className="w-9 h-9 rounded-full bg-[#E0D3C0]/20 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                  <ArrowUpRight size={16} weight="light" />
                </span>
              </button>

              <button
                type="button"
                onClick={onSecondaryClick}
                className="editorial-link text-xs uppercase tracking-[0.2em] font-medium text-[#2B221C] hover:text-[#9D705E] transition-colors duration-300 cursor-pointer py-2"
              >
                <span>{copy.secondaryCta}</span>
                <ArrowRight size={15} weight="light" />
              </button>
            </motion.div>

            {/* Architectural Divider Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.45 }}
              className="pt-8 md:pt-12 flex items-center gap-5"
            >
              <div className="h-px w-12 bg-[#9D705E]" />
              <p className="font-editorial italic text-lg text-[#705949]">
                {copy.quote}
              </p>
            </motion.div>
          </div>

          {/* Right Architectural Double-Bezel Stage */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.22, ease: [0.32, 0.72, 0, 1] }}
              style={{ y: mainImageY }}
              className="relative"
            >
              {/* Double-Bezel Outer Shell */}
              <div className="rounded-[2rem] bg-[#E0D3C0]/55 ring-1 ring-[#705949]/15 p-2 shadow-[0_32px_70px_-24px_rgba(43,34,28,0.22)]">
                {/* Inner Core Image */}
                <div className="relative overflow-hidden rounded-[calc(2rem-0.5rem)] aspect-[4/5] bg-[#DFD1BF]">
                  <img
                    src="/images/living-beige.webp"
                    alt={copy.plateLabel}
                    fetchPriority="high"
                    decoding="sync"
                    className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#181411]/55 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-5 left-5 right-5 text-[#F3EEE8]">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#E0D3C0] mb-1">
                      {copy.plateLabel}
                    </p>
                    <p className="font-editorial text-xl leading-snug font-normal">
                      {copy.plateMeta}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Materiality Inset Plate (Desktop & Tablet) */}
              <motion.div
                style={{ y: insetImageY }}
                className="hidden sm:block absolute -left-8 lg:-left-12 -bottom-6 w-44 md:w-52 rounded-[1.5rem] bg-[#F3EEE8] ring-1 ring-[#705949]/18 p-1.5 shadow-[0_24px_48px_-14px_rgba(24,20,17,0.28)]"
              >
                <div className="overflow-hidden rounded-[calc(1.5rem-0.375rem)] aspect-[4/3]">
                  <img
                    src="/images/interior-warm-2.webp"
                    alt={copy.insetCaption}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="px-2 pt-2 pb-1 text-[9px] uppercase tracking-[0.18em] text-[#705949] leading-tight">
                  {copy.insetCaption}
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
