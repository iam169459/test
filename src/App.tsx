import { useState, Profiler } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import AboutUs from './components/AboutUs';
import ClientsAndWhyUs from './components/ClientsAndWhyUs';
import ProjectCalculator from './components/ProjectCalculator';
import TechStackMatrix from './components/TechStackMatrix';
import ContactFormModal from './components/ContactFormModal';
import Footer from './components/Footer';
import CircuitBackground from './components/CircuitBackground';
import PerformanceMonitor, { addPerformanceLog } from './components/PerformanceMonitor';

export default function App() {
  // Localization: 'en' for English
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  
  // State to force full re-render cycle diagnostics
  const [reRenderKey, setReRenderKey] = useState(0);
  const forceReRender = () => setReRenderKey(prev => prev + 1);

  // Profiler hook callback
  const onProfilerRender = (
    id: string,
    phase: 'mount' | 'update' | 'nested-update',
    actualDuration: number,
    baseDuration: number,
    startTime: number,
    commitTime: number
  ) => {
    addPerformanceLog({
      id,
      phase,
      actualDuration,
      baseDuration,
      startTime,
      commitTime,
      timestamp: Date.now()
    });
  };

  // Commission Modal triggers
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefilledMessage, setModalPrefilledMessage] = useState<string>('');

  const triggerContactForm = (prefillMessage: string = '') => {
    setModalPrefilledMessage(prefillMessage);
    setModalOpen(true);
  };

  // Safe scrolling back to calculator
  const triggerEstimatorScroll = () => {
    const calcEl = document.getElementById('calculator');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c1017] text-white flex flex-col font-sans select-none antialiased selection:bg-emerald-500 selection:text-black">
      
      {/* 1. Global High-Tech Circuit Board Layout Backdrop */}
      <CircuitBackground />

      {/* 2. Pristine Bilingual Sticky Header */}
      <Header 
        lang={lang} 
        setLang={setLang} 
        onContactClick={() => triggerContactForm('')} 
      />

      {/* Main interactive sections wrapper */}
      <main key={reRenderKey} className="flex-grow">
        {/* 3. Hero section: smartphone mockups & high impact sales pitch */}
        <Hero 
          lang={lang} 
          onContactClick={() => triggerContactForm('')} 
          onEstimateClick={triggerEstimatorScroll} 
        />

        {/* 4. Services section: "Mobile App", "Web Solutions", "UI/UX", "Custom ERP/Software" */}
        <Profiler id="services" onRender={onProfilerRender}>
          <Services 
            lang={lang} 
          />
        </Profiler>

        {/* 5. Project Estimator: Dynamic budget & timeline computer */}
        <Profiler id="calculator" onRender={onProfilerRender}>
          <ProjectCalculator 
            lang={lang} 
            onGetQuoteClick={(summaryStr) => triggerContactForm(summaryStr)}
          />
        </Profiler>

        {/* Dynamic & Interactive Tech Stack Matrix Explorer Section */}
        <Profiler id="techStack" onRender={onProfilerRender}>
          <TechStackMatrix 
            lang={lang} 
          />
        </Profiler>

        {/* 6. Portfolio section: Custom wireframe/vector interactive smartphones explorer */}
        <Profiler id="portfolio" onRender={onProfilerRender}>
          <Portfolio 
            lang={lang} 
            onContactClick={() => triggerContactForm('')} 
          />
        </Profiler>

        {/* 7. About Us section: Vector circuit details & Global map locator nodes */}
        <AboutUs 
          lang={lang} 
        />

        {/* 8. Clients and Why Us core sections featuring highlighted green bar */}
        <ClientsAndWhyUs 
          lang={lang} 
        />
      </main>

      {/* 9. Comprehensive footer: address lines, official direct email link & web links */}
      <Footer 
        lang={lang} 
        onContactClick={() => triggerContactForm('')} 
      />

      {/* 10. Floating Interactive Inquiry Modal Form */}
      <ContactFormModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        lang={lang} 
        prefilledMessage={modalPrefilledMessage}
      />

      {/* 11. High-Tech Performance & Diagnostic Monitor HUD */}
      <PerformanceMonitor 
        lang={lang} 
        onForceReRender={forceReRender}
      />

    </div>
  );
}
