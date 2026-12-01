import { ArrowUp, InstagramLogo } from '@phosphor-icons/react';
import type { SiteContent } from '../data/content';

interface FooterProps {
  copy: SiteContent['footer'];
  nav: SiteContent['nav'];
}

export function Footer({ copy, nav }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#181411] text-[#F3EEE8] pt-20 pb-12 px-5 md:px-10 border-t border-[#F3EEE8]/10">
      <div className="mx-auto max-w-[1400px] space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#F3EEE8]/12">
          <div className="md:col-span-5 space-y-4">
            <p className="font-editorial text-3xl md:text-4xl tracking-[0.06em] font-normal">
              SP <span className="text-[#9D705E] font-light">/</span> DESIGN
            </p>
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#E0D3C0]/75">
              {copy.tagline}
            </p>
            <p className="text-sm text-[#E0D3C0]/70 font-light max-w-sm leading-relaxed">
              {copy.description}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#9D705E] font-medium">
              {copy.navTitle}
            </p>
            <ul className="space-y-2 text-xs uppercase tracking-[0.18em] text-[#E0D3C0]/80">
              <li>
                <a href="#portfolio" className="hover:text-[#F3EEE8] transition-colors">
                  {nav.portfolio}
                </a>
              </li>
              <li>
                <a href="#usluge" className="hover:text-[#F3EEE8] transition-colors">
                  {nav.services}
                </a>
              </li>
              <li>
                <a href="#proces" className="hover:text-[#F3EEE8] transition-colors">
                  {nav.process}
                </a>
              </li>
              <li>
                <a href="#o-sanji" className="hover:text-[#F3EEE8] transition-colors">
                  {nav.about}
                </a>
              </li>
              <li>
                <a href="#kontakt" className="hover:text-[#F3EEE8] transition-colors">
                  {nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4 md:text-right flex flex-col md:items-end justify-between">
            <div className="space-y-2">
              <p className="text-xs text-[#E0D3C0]/75 font-light">{copy.location}</p>
              <a
                href="https://www.instagram.com/sanja.spdesign/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-[#F3EEE8] hover:text-[#E0D3C0] transition-colors"
              >
                <InstagramLogo size={17} weight="light" className="text-[#9D705E]" />
                <span>{copy.instagramLabel}</span>
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-[#F3EEE8]/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#E0D3C0] hover:bg-[#F3EEE8] hover:text-[#181411] transition-colors cursor-pointer w-max"
            >
              <span>{copy.backToTop}</span>
              <ArrowUp size={13} weight="light" />
            </button>
          </div>
        </div>

        {/* Monumental Subtle Footer Monogram */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#E0D3C0]/55">
          <span>{copy.copyright}</span>
          <span className="font-editorial italic text-base text-[#E0D3C0]/70">
            {copy.roleLine}
          </span>
        </div>
      </div>
    </footer>
  );
}
