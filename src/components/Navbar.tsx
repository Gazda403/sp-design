import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, InstagramLogo } from '@phosphor-icons/react';
import type { Lang, SiteContent } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  copy: SiteContent['nav'];
  onBookClick: () => void;
}

export function Navbar({ lang, onToggleLang, copy, onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: '#portfolio', label: copy.portfolio },
    { href: '#usluge', label: copy.services },
    { href: '#proces', label: copy.process },
    { href: '#o-sanji', label: copy.about },
    { href: '#kontakt', label: copy.contact },
  ];

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled ? 'pt-3 px-4 md:px-8' : 'pt-5 px-4 md:px-10'
        }`}
      >
        <div
          className={`relative overflow-hidden mx-auto max-w-[1400px] rounded-full transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center justify-between px-5 md:px-7 ${
            scrolled
              ? 'py-2.5 bg-[#F3EEE8]/85 backdrop-blur-xl border border-[#705949]/15 shadow-[0_14px_38px_-14px_rgba(43,34,28,0.12)]'
              : 'py-3 bg-transparent border border-transparent'
          }`}
        >
          {/* Architectural Reading Progress Hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className={`absolute bottom-0 left-6 right-6 h-[1.5px] origin-left bg-[#9D705E]/65 transition-opacity duration-500 ${
              scrolled ? 'opacity-100' : 'opacity-0'
            }`}
          />
          {/* Editorial Brand Lockup inspired by site2 */}
          <a
            href="#top"
            className="group flex items-baseline gap-2.5 focus:outline-none"
            aria-label="SP Design Home"
          >
            <span className="font-editorial text-xl md:text-2xl tracking-[0.06em] font-medium text-[#2B221C]">
              SP <span className="text-[#9D705E] font-light">/</span> DESIGN
            </span>
            <span className="hidden lg:inline-block text-[10px] uppercase tracking-[0.26em] text-[#705949]/75 font-ui">
              Sanja Petrović
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#705949] hover:text-[#2B221C] transition-colors duration-300 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-[#9D705E] hover:after:w-full after:transition-all after:duration-500"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Controls: Language Toggle + Button-in-Button Primary CTA */}
          <div className="flex items-center gap-3 md:gap-4">
            <div
              className="flex items-center rounded-full border border-[#705949]/20 bg-[#EBE2D5]/70 p-0.5 text-[10px] font-medium tracking-[0.14em]"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onToggleLang('sr')}
                className={`px-2.5 py-1 rounded-full transition-all duration-300 cursor-pointer ${
                  lang === 'sr'
                    ? 'bg-[#2B221C] text-[#F3EEE8]'
                    : 'text-[#705949] hover:text-[#2B221C]'
                }`}
              >
                SR
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2.5 py-1 rounded-full transition-all duration-300 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#2B221C] text-[#F3EEE8]'
                    : 'text-[#705949] hover:text-[#2B221C]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="hidden sm:inline-flex items-center gap-3 rounded-full bg-[#2B221C] text-[#F3EEE8] pl-4 pr-1.5 py-1.5 text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-[#3B2E26] active:scale-[0.98] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group cursor-pointer"
            >
              <span>{copy.bookCta}</span>
              <span className="w-7 h-7 rounded-full bg-[#F3EEE8]/15 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight size={14} weight="light" />
              </span>
            </button>

            {/* Mobile Hamburger Morph */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-10 h-10 rounded-full border border-[#705949]/25 bg-[#F3EEE8]/80 flex flex-col items-center justify-center gap-1.5 cursor-pointer relative z-50"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <span
                className={`w-4 h-px bg-[#2B221C] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? 'rotate-45 translate-y-[3.5px]' : ''
                }`}
              />
              <span
                className={`w-4 h-px bg-[#2B221C] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  mobileOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-30 bg-[#181411]/95 backdrop-blur-2xl flex flex-col justify-between px-7 pt-28 pb-10 md:hidden"
          >
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#9D705E]">
                SP DESIGN • SANJA PETROVIĆ
              </p>
              <nav className="flex flex-col gap-3">
                {navLinks.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + idx * 0.06,
                      duration: 0.6,
                      ease: [0.32, 0.72, 0, 1],
                    }}
                    className="font-editorial text-4xl text-[#F3EEE8] font-light tracking-tight py-1 border-b border-[#F3EEE8]/10"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="w-full inline-flex items-center justify-between rounded-full bg-[#E0D3C0] text-[#2B221C] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium"
              >
                <span>{copy.bookCta}</span>
                <span className="w-8 h-8 rounded-full bg-[#2B221C]/10 flex items-center justify-center">
                  <ArrowUpRight size={16} weight="light" />
                </span>
              </button>
              <a
                href="https://www.instagram.com/sanja.spdesign/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#E0D3C0]/80 tracking-wider"
              >
                <InstagramLogo size={16} weight="light" />
                <span>@sanja.spdesign</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
