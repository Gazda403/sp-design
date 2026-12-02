import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface ObsidianMonumentBandProps {
  copy: SiteContent['obsidianBand'];
  onBookClick: () => void;
}

export function ObsidianMonumentBand({ copy, onBookClick }: ObsidianMonumentBandProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const plate1Y = useTransform(scrollYProgress, [0, 1], [48, -48]);
  const plate2Y = useTransform(scrollYProgress, [0, 1], [-32, 54]);
  const plate3Y = useTransform(scrollYProgress, [0, 1], [38, -28]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#181411] text-[#F3EEE8] py-24 md:py-36 px-5 md:px-10 overflow-hidden"
    >
      {/* Subtle warm terracotta ambient radial bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-[#9D705E]/10 blur-[140px]"
      />

      <div className="mx-auto max-w-[1400px] relative z-10">
        {/* Top Metadata Grid inspired by site1.png (Barragan Monograph) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-16 md:pb-24 text-[10px] uppercase tracking-[0.26em] text-[#E0D3C0]/65 border-b border-[#F3EEE8]/10">
          <span>{copy.topLeft}</span>
          <span className="text-right md:text-left">{copy.topMidLeft}</span>
          <span className="hidden md:inline-block">{copy.topMidRight}</span>
          <span className="hidden md:inline-block text-right">{copy.topRight}</span>
        </div>

        {/* Monumental Typographic Stage with Parallax Floating Architectural Plates (site1.png evolved) */}
        <div className="relative py-16 md:py-28 flex flex-col items-center justify-center">
          {/* Floating Plate Left Top */}
          <motion.div
            style={{ y: plate1Y }}
            className="hidden md:block absolute left-[4%] top-8 w-52 lg:w-64 aspect-[4/3] overflow-hidden rounded-xl ring-1 ring-[#F3EEE8]/15 shadow-2xl opacity-45 brightness-75 transition-all duration-700 hover:opacity-80 hover:brightness-100"
          >
            <img
              src="/images/interior-arch-1.webp"
              alt="Travertine stone texture"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Floating Plate Right Top */}
          <motion.div
            style={{ y: plate2Y }}
            className="hidden md:block absolute right-[4%] top-12 w-48 lg:w-60 aspect-[3/4] overflow-hidden rounded-xl ring-1 ring-[#F3EEE8]/15 shadow-2xl opacity-50 brightness-75 transition-all duration-700 hover:opacity-85 hover:brightness-100"
          >
            <img
              src="/images/warm-bed-1.webp"
              alt="Golden afternoon linen light"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Floating Plate Bottom Left */}
          <motion.div
            style={{ y: plate3Y }}
            className="hidden lg:block absolute left-[10%] bottom-6 w-56 aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-[#F3EEE8]/15 shadow-2xl opacity-45 brightness-75 transition-all duration-700 hover:opacity-80 hover:brightness-100"
          >
            <img
              src="/images/sp-kitchen-rattan.webp"
              alt="Custom oak joinery and rattan lighting"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Monumental Centered Architectural Typography */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 text-center max-w-5xl mx-auto px-2"
          >
            <h2 className="font-editorial font-light uppercase tracking-[0.04em] leading-[0.95] text-[clamp(2.35rem,6.4vw,6.1rem)] text-[#F3EEE8] select-none">
              {copy.monumentLines.map((line, i) => (
                <span key={line} className={`block ${i === 1 || i === 2 ? 'text-[#E0D3C0]' : ''}`}>
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-8 text-[11px] uppercase tracking-[0.34em] text-[#9D705E] font-medium">
              {copy.monumentSub}
            </p>
          </motion.div>
        </div>

        {/* Bottom Editorial Arch Portal Split inspired by site2.png */}
        <div className="mt-16 md:mt-24 pt-16 md:pt-20 border-t border-[#F3EEE8]/12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#AE6A55] font-medium">
              {copy.editEyebrow}
            </p>
            <h3 className="font-editorial text-3xl md:text-5xl font-normal leading-[1.08] text-[#F3EEE8]">
              {copy.editTitle}
            </h3>
            <p className="text-sm md:text-base text-[#E0D3C0]/80 leading-relaxed font-light max-w-[44ch]">
              {copy.editBody}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onBookClick}
                className="editorial-link text-xs uppercase tracking-[0.2em] font-medium text-[#F3EEE8] hover:text-[#E0D3C0] transition-colors cursor-pointer py-2"
              >
                <span>{copy.editCta}</span>
                <ArrowRight size={15} weight="light" />
              </button>
            </div>
          </motion.div>

          {/* Sculptural Arch Frame Portal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2.2rem] bg-[#221C18] ring-1 ring-[#F3EEE8]/10 p-2.5">
              <div className="relative overflow-hidden rounded-t-[10rem] rounded-b-[1.6rem] aspect-[16/10] bg-[#120F0D]">
                <img
                  src="/images/arch-1.webp"
                  alt={copy.materialNote}
                  className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#181411]/70 via-transparent to-transparent"
                />
                <p className="absolute bottom-5 left-6 right-6 text-[10px] uppercase tracking-[0.22em] text-[#E0D3C0]/85">
                  {copy.materialNote}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
