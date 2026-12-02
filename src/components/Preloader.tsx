import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'drafting' | 'opening' | 'done'>('drafting');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth architectural ease-out-quartic curve
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setPhase('opening'), 110);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (phase === 'opening') {
      const timer = setTimeout(() => {
        setPhase('done');
        document.body.style.overflow = '';
        onComplete();
      }, 680);
      return () => clearTimeout(timer);
    }
  }, [phase, onComplete]);

  const handleSkip = () => {
    setPhase('opening');
  };

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 pointer-events-auto select-none overflow-hidden"
        aria-label="SP Design studio loading"
      >
        {/* Top Split Curtain */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isOpening ? '-100%' : '0%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#181411] border-b border-[#9D705E]/35 will-change-transform"
        />

        {/* Bottom Split Curtain */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: isOpening ? '100%' : '0%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#181411] border-t border-[#9D705E]/35 will-change-transform"
        />

        {/* Center Architectural Stage (fades & lifts as curtains part) */}
        <motion.div
          animate={{
            opacity: isOpening ? 0 : 1,
            scale: isOpening ? 0.97 : 1,
          }}
          transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
          className="relative z-10 h-full w-full flex flex-col justify-between px-6 md:px-12 py-8 md:py-10 text-[#F3EEE8]"
        >
          {/* Ambient Warm Terracotta Bloom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#9D705E]/12 blur-[120px]"
          />

          {/* Top Folio Metadata */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.32, 0.72, 0, 1] }}
            className="flex items-center justify-between text-[10px] uppercase tracking-[0.28em] text-[#E0D3C0]/70"
          >
            <span>OD IDEJE</span>
            <span className="hidden sm:block h-px w-24 bg-[#9D705E]/40" />
            <span className="text-[#9D705E] font-medium">SANJA PETROVIĆ</span>
            <span className="hidden sm:block h-px w-24 bg-[#9D705E]/40" />
            <span>DO REALNOG PROSTORA</span>
          </motion.div>

          {/* Center Architectural Arch Blueprint & Monogram */}
          <div className="relative flex flex-col items-center justify-center my-auto">
            {/* Self-Drawing Architectural Arch & Proportion Grid */}
            <svg
              viewBox="0 0 320 360"
              className="w-56 h-64 md:w-72 md:h-80 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Outer Architectural Frame */}
              <motion.rect
                x="18"
                y="18"
                width="284"
                height="324"
                stroke="rgba(224, 211, 192, 0.16)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
              />

              {/* Inner Classical Arch */}
              <motion.path
                d="M 60 342 L 60 160 A 100 100 0 0 1 260 160 L 260 342"
                stroke="#9D705E"
                strokeWidth="1.25"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.32, 0.72, 0, 1] }}
              />

              {/* Subtle Golden-Ratio Horizontal Axis */}
              <motion.line
                x1="0"
                y1="160"
                x2="320"
                y2="160"
                stroke="rgba(224, 211, 192, 0.12)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.32, 0.72, 0, 1] }}
              />

              {/* Vertical Center Axis */}
              <motion.line
                x1="160"
                y1="0"
                x2="160"
                y2="360"
                stroke="rgba(224, 211, 192, 0.09)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
              />
            </svg>

            {/* Centered Brand Lockup Floating Inside the Arch */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pt-4">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.25, ease: [0.32, 0.72, 0, 1] }}
                className="space-y-2"
              >
                <p className="font-editorial text-4xl md:text-5xl tracking-[0.12em] font-normal text-[#F3EEE8]">
                  SP <span className="text-[#9D705E] font-light">/</span> DESIGN
                </p>
                <p className="text-[10px] uppercase tracking-[0.36em] text-[#E0D3C0]/80">
                  PROSTORI SA SMISLOM
                </p>
              </motion.div>

              {/* Materiality Trio Swatches Blooming In */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.6, ease: [0.32, 0.72, 0, 1] }}
                className="flex items-center gap-3 mt-6"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#E0D3C0] ring-1 ring-[#F3EEE8]/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#9D705E] ring-1 ring-[#F3EEE8]/25" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#5B493B] ring-1 ring-[#F3EEE8]/25" />
              </motion.div>
            </div>
          </div>

          {/* Bottom Progress Numerals & Skip Action */}
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="block text-[9px] uppercase tracking-[0.24em] text-[#E0D3C0]/55">
                ARHITEKTONSKA PRIPREMA
              </span>
              <div className="w-36 sm:w-48 h-px bg-[#F3EEE8]/12 overflow-hidden">
                <div
                  className="h-full bg-[#9D705E] transition-all duration-150 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-baseline gap-5">
              <button
                type="button"
                onClick={handleSkip}
                className="text-[10px] uppercase tracking-[0.22em] text-[#E0D3C0]/55 hover:text-[#F3EEE8] transition-colors cursor-pointer"
              >
                Preskoči
              </button>
              <span className="font-editorial text-4xl md:text-5xl font-light tabular-nums text-[#E0D3C0] leading-none">
                {String(progress).padStart(2, '0')}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
