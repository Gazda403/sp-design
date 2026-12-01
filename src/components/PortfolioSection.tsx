import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Check } from '@phosphor-icons/react';
import type { ProjectItem, SiteContent } from '../data/content';

interface PortfolioSectionProps {
  copy: SiteContent['portfolio'];
  onRequestSimilar: (projectTitle: string) => void;
}

export function PortfolioSection({ copy, onRequestSimilar }: PortfolioSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<0 | 1>(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  const openProject = (project: ProjectItem) => {
    setActivePhotoIndex(0);
    setActiveProject(project);
  };

  return (
    <section
      id="portfolio"
      className="bg-[#EBE2D5] border-t border-[#705949]/15 py-24 md:py-32 px-5 md:px-10"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-14 md:pb-20 border-b border-[#705949]/20"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9D705E] font-medium">
              {copy.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl md:text-6xl font-normal tracking-tight text-[#2B221C] leading-[1.03]">
              {copy.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-base text-[#705949] font-light leading-relaxed">
              {copy.subtitle}
            </p>
          </div>
        </motion.div>

        {/* Staggered Asymmetric Architectural Portfolio Grid */}
        <div className="pt-14 md:pt-20 space-y-16 md:space-y-24">
          {copy.projects.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.85, ease: [0.32, 0.72, 0, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Media Showcase */}
                <div
                  className={`${
                    isEven ? 'lg:col-span-7 lg:order-1' : 'lg:col-span-7 lg:order-2'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="w-full text-left group cursor-pointer focus:outline-none"
                  >
                    <div className="rounded-[2rem] bg-[#F3EEE8]/75 ring-1 ring-[#705949]/15 p-2 shadow-[0_24px_56px_-22px_rgba(43,34,28,0.16)] transition-all duration-500 group-hover:ring-[#9D705E]/40">
                      <div className="grid grid-cols-12 gap-2 overflow-hidden rounded-[calc(2rem-0.5rem)] aspect-[16/10]">
                        <div className="col-span-8 overflow-hidden h-full bg-[#DFD1BF]">
                          <img
                            src={project.coverImage}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <div className="col-span-4 overflow-hidden h-full bg-[#D8C8B4]">
                          <img
                            src={project.secondaryImage}
                            alt={`${project.title} detail`}
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`${
                    isEven ? 'lg:col-span-5 lg:order-2' : 'lg:col-span-5 lg:order-1'
                  } space-y-5`}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#9D705E] font-medium">
                    <span>{project.category}</span>
                    <span className="text-[#705949]">
                      {project.area} • {project.year}
                    </span>
                  </div>

                  <h3 className="font-editorial text-3xl md:text-5xl font-normal text-[#2B221C] leading-[1.06]">
                    {project.title}
                  </h3>

                  <p className="text-xs uppercase tracking-[0.18em] text-[#705949]/80">
                    {project.location}
                  </p>

                  <p className="text-sm md:text-base leading-relaxed text-[#705949] font-light">
                    {project.summary}
                  </p>

                  {/* Material Swatch Dots */}
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    {project.materials.map((mat) => (
                      <div key={mat.name} className="flex items-center gap-2">
                        <span
                          className="w-3.5 h-3.5 rounded-full ring-1 ring-[#2B221C]/20"
                          style={{ backgroundColor: mat.hex }}
                        />
                        <span className="text-[11px] text-[#705949]">{mat.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="group inline-flex items-center gap-3.5 rounded-full border border-[#705949]/30 bg-[#F3EEE8]/70 hover:bg-[#2B221C] hover:text-[#F3EEE8] hover:border-[#2B221C] text-[#2B221C] pl-5 pr-2 py-2 text-[11px] uppercase tracking-[0.18em] font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
                    >
                      <span>{copy.inspectLabel}</span>
                      <span className="w-7 h-7 rounded-full bg-[#2B221C]/8 group-hover:bg-[#F3EEE8]/15 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={14} weight="light" />
                      </span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Architectural Dossier Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 bg-[#181411]/85 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90dvh] overflow-y-auto rounded-[2rem] bg-[#F3EEE8] text-[#2B221C] border border-[#705949]/20 shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-10 py-5 bg-[#F3EEE8]/90 backdrop-blur-md border-b border-[#705949]/15">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9D705E]">
                    {activeProject.category} • {activeProject.area}
                  </p>
                  <h3 className="font-editorial text-2xl md:text-3xl font-normal">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="w-10 h-10 rounded-full border border-[#705949]/25 hover:bg-[#2B221C] hover:text-[#F3EEE8] flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={copy.modal.closeLabel}
                >
                  <X size={18} weight="light" />
                </button>
              </div>

              <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Gallery Switcher */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#DFD1BF]">
                    <img
                      src={
                        activePhotoIndex === 0
                          ? activeProject.coverImage
                          : activeProject.secondaryImage
                      }
                      alt={activeProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[activeProject.coverImage, activeProject.secondaryImage].map(
                      (src, i) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setActivePhotoIndex(i as 0 | 1)}
                          className={`overflow-hidden rounded-xl aspect-[16/10] ring-2 transition-all cursor-pointer ${
                            activePhotoIndex === i
                              ? 'ring-[#9D705E] opacity-100'
                              : 'ring-transparent opacity-60 hover:opacity-90'
                          }`}
                        >
                          <img src={src} alt="" className="w-full h-full object-cover" />
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Dossier Details */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#9D705E] mb-1.5 font-medium">
                      {copy.modal.challengeTitle}
                    </h4>
                    <p className="text-sm text-[#705949] leading-relaxed font-light">
                      {activeProject.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#9D705E] mb-1.5 font-medium">
                      {copy.modal.solutionTitle}
                    </h4>
                    <p className="text-sm text-[#705949] leading-relaxed font-light">
                      {activeProject.solution}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#705949]/15">
                    <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#9D705E] mb-3 font-medium">
                      {copy.modal.paletteTitle}
                    </h4>
                    <div className="grid grid-cols-2 gap-2.5">
                      {activeProject.materials.map((mat) => (
                        <div
                          key={mat.name}
                          className="flex items-center gap-2.5 rounded-xl bg-[#EBE2D5]/70 px-3 py-2"
                        >
                          <span
                            className="w-4 h-4 rounded-full shrink-0 ring-1 ring-black/10"
                            style={{ backgroundColor: mat.hex }}
                          />
                          <span className="text-xs text-[#2B221C]">{mat.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#705949]/15">
                    <h4 className="text-[10px] uppercase tracking-[0.22em] text-[#9D705E] mb-3 font-medium">
                      {copy.modal.deliverablesTitle}
                    </h4>
                    <ul className="space-y-2">
                      {activeProject.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2.5 text-xs text-[#705949]"
                        >
                          <Check size={14} weight="light" className="text-[#9D705E] mt-0.5 shrink-0" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const title = activeProject.title;
                      setActiveProject(null);
                      onRequestSimilar(title);
                    }}
                    className="w-full group inline-flex items-center justify-between rounded-full bg-[#2B221C] text-[#F3EEE8] pl-6 pr-2.5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#3A2E26] transition-colors cursor-pointer"
                  >
                    <span>{copy.modal.similarCta}</span>
                    <span className="w-8 h-8 rounded-full bg-[#F3EEE8]/15 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={15} weight="light" />
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
