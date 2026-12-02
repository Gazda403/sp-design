import { useState, useEffect, lazy, Suspense } from 'react';
import { CONTENT, type Lang, type ServiceTier } from './data/content';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialPillars } from './components/EditorialPillars';

const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection }))
);
const ObsidianMonumentBand = lazy(() =>
  import('./components/ObsidianMonumentBand').then((m) => ({
    default: m.ObsidianMonumentBand,
  }))
);
const AboutSanja = lazy(() =>
  import('./components/AboutSanja').then((m) => ({ default: m.AboutSanja }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const ProcessAndFaq = lazy(() =>
  import('./components/ProcessAndFaq').then((m) => ({ default: m.ProcessAndFaq }))
);
const BookingSection = lazy(() =>
  import('./components/BookingSection').then((m) => ({ default: m.BookingSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

export function App() {
  const [lang, setLang] = useState<Lang>('sr');
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedTierId, setSelectedTierId] = useState<ServiceTier['id']>('complete');
  const [projectInspiration, setProjectInspiration] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const copy = CONTENT[lang];

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleProceedToBook = (tierId: ServiceTier['id']) => {
    setSelectedTierId(tierId);
    scrollToSection('#kontakt');
  };

  const handleRequestSimilar = (projectTitle: string) => {
    setProjectInspiration(projectTitle);
    setSelectedTierId('complete');
    scrollToSection('#kontakt');
  };

  return (
    <div className="min-h-[100dvh] bg-[#F3EEE8] text-[#2B221C] relative selection:bg-[#9D705E]/25">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      {/* Subtle Fixed Archival Paper Texture */}
      <div className="paper-grain" aria-hidden="true" />

      <Navbar
        lang={lang}
        onToggleLang={setLang}
        copy={copy.nav}
        onBookClick={() => scrollToSection('#kontakt')}
      />

      <main className="overflow-x-hidden w-full max-w-full">
        <Hero
          copy={copy.hero}
          onPrimaryClick={() => scrollToSection('#usluge')}
          onSecondaryClick={() => scrollToSection('#portfolio')}
        />

        <EditorialPillars
          copy={copy.pillars}
          onExplorePortfolio={() => scrollToSection('#portfolio')}
        />

        <Suspense fallback={<div className="min-h-[400px] bg-[#EBE2D5]" />}>
          <PortfolioSection
            copy={copy.portfolio}
            onRequestSimilar={handleRequestSimilar}
          />

          <ObsidianMonumentBand
            copy={copy.obsidianBand}
            onBookClick={() => scrollToSection('#kontakt')}
          />

          <AboutSanja copy={copy.about} />

          <ServicesSection
            copy={copy.services}
            selectedTierId={selectedTierId}
            onSelectTier={setSelectedTierId}
            onProceedToBook={handleProceedToBook}
          />

          <ProcessAndFaq
            processCopy={copy.process}
            reflectionsCopy={copy.reflections}
            faqCopy={copy.faq}
          />

          <BookingSection
            copy={copy.booking}
            tiers={copy.services.tiers}
            selectedTierId={selectedTierId}
            onSelectTier={setSelectedTierId}
            projectInspiration={projectInspiration}
          />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer copy={copy.footer} nav={copy.nav} />
      </Suspense>
    </div>
  );
}

export default App;
