import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import WhyChooseSection from './components/WhyChooseSection';
import RegisteredOperationsPage from './components/RegisteredOperationsPage';
import GovernanceSection from './components/GovernanceSection';
import NewsletterBanner from './components/NewsletterBanner';
import Footer from './components/Footer';
import { InquiryModal, SearchModal } from './components/Modals';
import { SERVICE_PILLARS } from './data/orrData';

const VALID_PILLARS = new Set(['all', ...SERVICE_PILLARS.map((p) => p.id)]);

function parseRouteFromHash() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/registered-operations')) {
    const parts = hash.replace('#/registered-operations', '').split('/').filter(Boolean);
    const candidate = parts[0] || 'all';
    return {
      page: 'operations',
      pillar: VALID_PILLARS.has(candidate) ? candidate : 'all',
    };
  }
  return { page: 'home', pillar: 'all' };
}

export default function App() {
  const initialRoute = parseRouteFromHash();
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [activeSection, setActiveSection] = useState(
    initialRoute.page === 'operations' ? 'services' : 'home'
  );
  const [activePillar, setActivePillar] = useState(initialRoute.pillar);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  const [inquiryState, setInquiryState] = useState({
    pillarId: SERVICE_PILLARS[0].id,
    activityCode: SERVICE_PILLARS[0].activities[0].code,
    contactName: '',
    contactChannel: '',
  });

  useEffect(() => {
    const syncFromHash = () => {
      const next = parseRouteFromHash();
      setCurrentPage(next.page);
      if (next.page === 'operations') {
        setActivePillar(next.pillar);
        setActiveSection('services');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const sectionHash = (window.location.hash || '').replace('#', '');
        setActiveSection(sectionHash || 'home');
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') return undefined;

    const sectionIds = ['home', 'services', 'about', 'governance', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const scrollToElement = useCallback((id, focusInputId) => {
    const attemptScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({
          behavior: 'smooth',
          block: id === 'inquiry-bar' ? 'center' : 'start',
        });
        if (focusInputId) {
          setTimeout(() => {
            document.getElementById(focusInputId)?.focus();
          }, 420);
        }
      }
    };

    requestAnimationFrame(() => {
      setTimeout(attemptScroll, 40);
    });
  }, []);

  const navigateTo = (id) => {
    setActiveSection(id);
    if (currentPage !== 'home') {
      setCurrentPage('home');
      window.location.hash = id === 'home' ? '' : `#${id}`;
      if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scrollToElement(id);
      }
      return;
    }

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: id === 'inquiry-bar' ? 'center' : 'start',
      });
    }
  };

  const openOperationsPage = (pillarId = 'all') => {
    const normalized = VALID_PILLARS.has(pillarId) ? pillarId : 'all';
    setActivePillar(normalized);
    setCurrentPage('operations');
    setActiveSection('services');
    window.location.hash =
      normalized === 'all'
        ? '#/registered-operations'
        : `#/registered-operations/${normalized}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangePillarOnPage = (pillarId) => {
    const normalized = VALID_PILLARS.has(pillarId) ? pillarId : 'all';
    setActivePillar(normalized);
    window.location.hash =
      normalized === 'all'
        ? '#/registered-operations'
        : `#/registered-operations/${normalized}`;
  };

  const handleInquireActivity = (pillarId, activityCode) => {
    setInquiryState((prev) => ({
      ...prev,
      pillarId,
      activityCode,
    }));

    if (currentPage !== 'home') {
      setCurrentPage('home');
      setActiveSection('home');
      window.location.hash = '#inquiry-bar';
      scrollToElement('inquiry-bar', 'inquiry-name');
      return;
    }

    const el = document.getElementById('inquiry-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        document.getElementById('inquiry-name')?.focus();
      }, 450);
    }
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar
        activeSection={activeSection}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        {currentPage === 'operations' ? (
          <RegisteredOperationsPage
            activePillar={activePillar}
            onChangePillar={handleChangePillarOnPage}
            onInquireActivity={handleInquireActivity}
            onBackToServices={() => navigateTo('services')}
            onBackHome={() => navigateTo('home')}
          />
        ) : (
          <>
            <HeroSection
              inquiryState={inquiryState}
              onInquiryChange={setInquiryState}
              onInquirySubmit={handleInquirySubmit}
              onExploreServices={() => navigateTo('services')}
              onExploreActivities={() => openOperationsPage('all')}
            />

            <ServicesSection onSelectPillar={openOperationsPage} />

            <WhyChooseSection onNavigateToGovernance={() => navigateTo('governance')} />

            <GovernanceSection />

            <NewsletterBanner />
          </>
        )}
      </main>

      <Footer onSelectPillar={openOperationsPage} onNavigate={navigateTo} />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectActivity={(pillarId, code) => {
          setInquiryState((prev) => ({
            ...prev,
            pillarId,
            activityCode: code,
          }));
          openOperationsPage(pillarId);
        }}
      />

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        inquiry={inquiryState}
      />
    </div>
  );
}
