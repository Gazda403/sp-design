import { useState, useEffect } from 'react';
import { CONTENT, type Lang, type ServiceTier } from './data/content';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialPillars } from './components/EditorialPillars';
import { PortfolioSection } from './components/PortfolioSection';
import { ObsidianMonumentBand } from './components/ObsidianMonumentBand';
import { AboutSanja } from './components/AboutSanja';
import { ServicesSection } from './components/ServicesSection';
import { ProcessAndFaq } from './components/ProcessAndFaq';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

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
      </main>

      <Footer copy={copy.footer} nav={copy.nav} />
    </div>
  );
}

export default App;
