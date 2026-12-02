import { useState, useEffect, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle, Copy, InstagramLogo } from '@phosphor-icons/react';
import type { ServiceTier, SiteContent } from '../data/content';

interface BookingSectionProps {
  copy: SiteContent['booking'];
  tiers: ServiceTier[];
  selectedTierId: ServiceTier['id'];
  onSelectTier: (tierId: ServiceTier['id']) => void;
  projectInspiration: string | null;
}

export function BookingSection({
  copy,
  tiers,
  selectedTierId,
  onSelectTier,
  projectInspiration,
}: BookingSectionProps) {
  const [spaceType, setSpaceType] = useState(copy.spaceTypes[0]);
  const [areaRange, setAreaRange] = useState(copy.areaRanges[1]);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  // Sync default selectors on language switch
  useEffect(() => {
    setSpaceType(copy.spaceTypes[0]);
    setAreaRange(copy.areaRanges[1]);
  }, [copy]);

  // Pre-fill inspiration note if user came from a portfolio dossier
  useEffect(() => {
    if (projectInspiration) {
      setNotes((prev) =>
        prev.includes(projectInspiration)
          ? prev
          : `${copy.inspirationPrefix}: ${projectInspiration}${prev ? ` — ${prev}` : ''}`
      );
    }
  }, [projectInspiration, copy.inspirationPrefix]);

  const activeTier = tiers.find((t) => t.id === selectedTierId) || tiers[2];

  const buildBriefText = () => {
    return [
      copy.briefHeader,
      `${activeTier.code}: ${activeTier.title}`,
      `${spaceType} (${areaRange})`,
      name || null,
      contact || null,
      notes || null,
    ]
      .filter(Boolean)
      .join(' | ');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError(copy.validationError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopyAndOpenInstagram = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 4500);
    } catch {
      // Clipboard may be unavailable in restricted contexts; link still opens cleanly.
    }
    window.open('https://www.instagram.com/sanja.spdesign/', '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="kontakt"
      className="bg-[#EBE2D5] text-[#2B221C] py-24 md:py-32 px-5 md:px-10 border-t border-[#705949]/20"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Editorial Persuasion & Visual Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-5 space-y-7"
          >
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9D705E] font-medium">
              {copy.eyebrow}
            </p>

            <h2 className="font-editorial text-4xl md:text-6xl font-normal tracking-tight leading-[1.03]">
              {copy.title}
            </h2>

            <p className="text-base leading-relaxed text-[#705949] font-light max-w-[42ch]">
              {copy.subtitle}
            </p>

            {/* Tactile Material & Light Preview Card */}
            <div className="rounded-[1.8rem] bg-[#F3EEE8]/80 ring-1 ring-[#705949]/15 p-2 max-w-md">
              <div className="overflow-hidden rounded-[calc(1.8rem-0.5rem)] aspect-[16/10] bg-[#D8C8B4]">
                <img
                  src="/images/interior-arch-1.webp"
                  alt="Travertine material mood"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="px-4 py-3.5 flex items-center justify-between text-xs text-[#705949]">
                <span className="font-medium text-[#2B221C]">{activeTier.title}</span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#9D705E]">
                  {copy.responseGuarantee}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right High-Conversion Interactive Brief Console */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2rem] bg-[#F3EEE8]/65 ring-1 ring-[#705949]/18 p-2 shadow-[0_28px_64px_-24px_rgba(43,34,28,0.18)]">
              <div className="rounded-[calc(2rem-0.5rem)] bg-[#F3EEE8] p-6 sm:p-9 md:p-10">
                {submitted ? (
                  <div className="py-10 space-y-6">
                    <div className="w-12 h-12 rounded-full bg-[#9D705E]/15 text-[#9D705E] flex items-center justify-center">
                      <CheckCircle size={26} weight="light" />
                    </div>
                    <h3 className="font-editorial text-3xl md:text-4xl font-normal text-[#2B221C]">
                      {copy.successTitle}
                    </h3>
                    <p className="text-sm md:text-base text-[#705949] leading-relaxed max-w-xl font-light">
                      {copy.successBody}
                    </p>

                    <div className="rounded-2xl bg-[#EBE2D5]/80 p-4 text-xs text-[#5B493B] border border-[#705949]/15">
                      {buildBriefText()}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="button"
                        onClick={handleCopyAndOpenInstagram}
                        className="group inline-flex items-center gap-3 rounded-full bg-[#2B221C] text-[#F3EEE8] pl-6 pr-2.5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#3A2E26] transition-colors cursor-pointer"
                      >
                        <InstagramLogo size={16} weight="light" />
                        <span>{copy.instagramBtn}</span>
                        <span className="w-8 h-8 rounded-full bg-[#F3EEE8]/15 flex items-center justify-center">
                          <ArrowUpRight size={15} weight="light" />
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="text-xs uppercase tracking-[0.18em] text-[#705949] hover:text-[#2B221C] underline underline-offset-4 cursor-pointer"
                      >
                        {copy.successReset}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-8">
                    {/* Step 1: Support Tier Selector */}
                    <div className="space-y-3">
                      <label className="block text-[11px] uppercase tracking-[0.2em] font-semibold text-[#705949]">
                        {copy.step1Label}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {tiers.map((tier) => {
                          const active = selectedTierId === tier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => onSelectTier(tier.id)}
                              className={`text-left rounded-2xl px-4 py-3.5 border transition-all duration-300 cursor-pointer ${
                                active
                                  ? 'bg-[#2B221C] text-[#F3EEE8] border-[#2B221C]'
                                  : 'bg-[#EBE2D5]/55 text-[#2B221C] border-[#705949]/20 hover:border-[#9D705E]'
                              }`}
                            >
                              <span
                                className={`block text-[9px] uppercase tracking-[0.22em] mb-1 ${
                                  active ? 'text-[#E0D3C0]' : 'text-[#9D705E]'
                                }`}
                              >
                                {tier.code}
                              </span>
                              <span className="block font-editorial text-lg leading-tight">
                                {tier.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Property Type & Area */}
                    <div className="space-y-4">
                      <label className="block text-[11px] uppercase tracking-[0.2em] font-semibold text-[#705949]">
                        {copy.step2Label}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {copy.spaceTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSpaceType(type)}
                            className={`rounded-full px-4 py-2 text-xs transition-all cursor-pointer border ${
                              spaceType === type
                                ? 'bg-[#9D705E] text-[#F3EEE8] border-[#9D705E]'
                                : 'bg-transparent text-[#5B493B] border-[#705949]/25 hover:border-[#705949]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {copy.areaRanges.map((range) => (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setAreaRange(range)}
                            className={`rounded-full px-4 py-1.5 text-[11px] tracking-wider transition-all cursor-pointer border ${
                              areaRange === range
                                ? 'bg-[#2B221C] text-[#F3EEE8] border-[#2B221C]'
                                : 'bg-[#EBE2D5]/50 text-[#705949] border-[#705949]/20 hover:border-[#705949]'
                            }`}
                          >
                            {range}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Step 3: Contact Inputs */}
                    <div className="space-y-5 pt-2 border-t border-[#705949]/15">
                      <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#705949]">
                        {copy.step3Label}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-name"
                            className="block text-xs font-medium text-[#5B493B]"
                          >
                            {copy.nameLabel}
                          </label>
                          <input
                            id="client-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder={copy.namePlaceholder}
                            className="w-full rounded-xl border border-[#705949]/25 bg-[#EBE2D5]/35 px-4 py-3 text-sm text-[#2B221C] placeholder:text-[#8C7766]/70 focus:outline-none focus:border-[#9D705E] transition-colors"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-contact"
                            className="block text-xs font-medium text-[#5B493B]"
                          >
                            {copy.contactLabel}
                          </label>
                          <input
                            id="client-contact"
                            type="text"
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                            placeholder={copy.contactPlaceholder}
                            className="w-full rounded-xl border border-[#705949]/25 bg-[#EBE2D5]/35 px-4 py-3 text-sm text-[#2B221C] placeholder:text-[#8C7766]/70 focus:outline-none focus:border-[#9D705E] transition-colors"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="client-notes"
                          className="block text-xs font-medium text-[#5B493B]"
                        >
                          {copy.notesLabel}
                        </label>
                        <textarea
                          id="client-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={copy.notesPlaceholder}
                          className="w-full rounded-xl border border-[#705949]/25 bg-[#EBE2D5]/35 px-4 py-3 text-sm text-[#2B221C] placeholder:text-[#8C7766]/70 focus:outline-none focus:border-[#9D705E] transition-colors resize-none"
                        />
                      </div>

                      {error && (
                        <p className="text-xs text-[#A14536] font-medium" role="alert">
                          {error}
                        </p>
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                        <button
                          type="submit"
                          className="group inline-flex items-center justify-between gap-4 rounded-full bg-[#2B221C] text-[#F3EEE8] pl-6 pr-2 py-2.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#3B2E26] active:scale-[0.98] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer"
                        >
                          <span>{copy.submitBtn}</span>
                          <span className="w-8 h-8 rounded-full bg-[#F3EEE8]/15 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                            <ArrowUpRight size={15} weight="light" />
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCopyAndOpenInstagram}
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#705949]/30 px-5 py-3 text-[11px] uppercase tracking-[0.14em] text-[#5B493B] hover:border-[#2B221C] hover:text-[#2B221C] transition-colors cursor-pointer"
                        >
                          <Copy size={14} weight="light" />
                          <span>{copy.instagramBtn}</span>
                        </button>
                      </div>

                      {copiedNotice && (
                        <p className="text-xs text-[#9D705E] font-medium">
                          {copy.copyConfirm}
                        </p>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
