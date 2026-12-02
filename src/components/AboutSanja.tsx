import { motion } from 'framer-motion';
import { InstagramLogo } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface AboutSanjaProps {
  copy: SiteContent['about'];
}

export function AboutSanja({ copy }: AboutSanjaProps) {
  return (
    <section id="o-sanji" className="bg-[#F3EEE8] text-[#2B221C] overflow-hidden">
      {/* Editorial Magazine Spread Directly Honoring Sanja's Post 2 */}
      <div className="mx-auto max-w-[1400px] py-24 md:py-32 px-5 md:px-10">
        {/* Top Spread Folio Bar */}
        <div className="flex items-center justify-between pb-5 border-b border-[#9D705E]/35 text-[11px] uppercase tracking-[0.24em]">
          <span className="font-semibold text-[#2B221C]">{copy.brandLeft}</span>
          <span className="text-[#705949]">{copy.brandRight}</span>
        </div>

        {/* Main Spread Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 md:pt-16 items-center">
          {/* Left Personal Essay & Terracotta Accent Line */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-7 relative pl-6 md:pl-10 border-l-[3px] border-[#9D705E] space-y-6"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#9D705E]">
              {copy.eyebrow}
            </p>

            <h2 className="font-editorial text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.06] font-normal text-[#2B221C] max-w-2xl">
              {copy.quoteTitle}
            </h2>

            <div className="h-[2px] w-20 bg-[#9D705E]" />

            <p className="font-editorial italic text-2xl md:text-3xl text-[#705949] font-normal">
              “{copy.quoteSub}”
            </p>

            <div className="space-y-4 pt-2 max-w-[58ch] text-sm md:text-base leading-relaxed text-[#705949] font-light">
              <p>{copy.bioParagraph1}</p>
              <p>{copy.bioParagraph2}</p>
            </div>

            {/* 3 Concise Studio Commitments */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-[#705949]/15">
              {copy.values.map((val) => (
                <div key={val.label} className="space-y-1.5">
                  <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#2B221C]">
                    {val.label}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#705949] font-light">
                    {val.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-editorial italic text-2xl text-[#2B221C]">
                  {copy.signature}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#9D705E]">
                  {copy.folioRole}
                </p>
              </div>

              <a
                href="https://www.instagram.com/sanja.spdesign/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#705949]/25 bg-[#EBE2D5]/70 hover:bg-[#2B221C] hover:text-[#F3EEE8] px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#2B221C] transition-all duration-300"
              >
                <InstagramLogo size={15} weight="light" />
                <span>@sanja.spdesign</span>
              </a>
            </div>
          </motion.div>

          {/* Right Sanja Portrait inside Double-Bezel Matte Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-5"
          >
            <div className="max-w-md mx-auto lg:ml-auto">
              <div className="rounded-[2rem] bg-[#E0D3C0]/60 ring-1 ring-[#705949]/15 p-2 shadow-[0_28px_60px_-24px_rgba(43,34,28,0.2)]">
                <div className="overflow-hidden rounded-[calc(2rem-0.5rem)] aspect-square bg-[#EEE6DA]">
                  <img
                    src="/images/sanja-studio.webp"
                    alt="Sanja Petrović — Dizajner enterijera"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 px-1 text-[10px] uppercase tracking-[0.22em]">
                <span className="text-[#9D705E] font-medium">{copy.folioNumber}</span>
                <span className="text-[#2B221C] font-medium">{copy.folioRole}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Kinetic Travertine Typographic Ribbon inspired by site3.png + Post 1 palette */}
      <div className="bg-[#E0D3C0] border-y border-[#705949]/20 py-7 md:py-9 overflow-hidden select-none">
        <div className="flex w-max animate-marquee-slow">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 md:gap-14 pr-10 md:pr-14">
              {copy.marqueePhrases.map((phrase) => (
                <div key={`${dup}-${phrase}`} className="flex items-center gap-10 md:gap-14">
                  <span className="font-editorial text-3xl md:text-5xl tracking-[0.04em] uppercase text-[#5C493C] whitespace-nowrap font-normal">
                    {phrase}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#9D705E]/70 shrink-0" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
