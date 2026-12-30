import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { QuoteCalculatorModal } from './components/QuoteCalculatorModal.tsx';
import { WordPressExportModal } from './components/WordPressExportModal.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { QuotePage } from './pages/QuotePage.tsx';
import { ServiceAreasPage } from './pages/ServiceAreasPage.tsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [defaultService, setDefaultService] = useState('residential');

  // Handle URL hash or query params if user pastes or navigates directly
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (hash) {
        setCurrentPage(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: string) => {
    setCurrentPage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuoteForService = (serviceId: string = 'residential') => {
    setDefaultService(serviceId);
    setQuoteModalOpen(true);
  };

  const renderCurrentView = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenQuote={() => openQuoteForService('residential')}
          />
        );
      case 'about':
        return (
          <AboutPage
            onNavigate={navigateTo}
            onOpenQuote={() => openQuoteForService('residential')}
          />
        );
      case 'services':
        return (
          <ServicesPage
            onNavigate={navigateTo}
            onOpenQuote={() => openQuoteForService('residential')}
          />
        );
      case 'gallery':
        return (
          <GalleryPage
            onOpenQuote={() => openQuoteForService('residential')}
          />
        );
      case 'service-areas':
        return (
          <ServiceAreasPage
            onNavigate={navigateTo}
            onOpenQuote={() => openQuoteForService('residential')}
          />
        );
      case 'contact':
        return <ContactPage />;
      case 'quote':
        return <QuotePage />;

      // Individual deep dive service pages
      case 'residential-cleaning':
      case 'commercial-cleaning':
      case 'recurring-cleaning':
      case 'fumigation':
      case 'deep-cleaning':
      case 'move-in-cleaning':
      case 'airbnb-cleaning':
      case 'sofa-upholstery-cleaning':
        return (
          <ServiceDetailPage
            slug={currentPage}
            onNavigate={navigateTo}
            onOpenQuote={() => openQuoteForService(currentPage)}
          />
        );

      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenQuote={() => openQuoteForService('residential')}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenQuote={() => openQuoteForService('residential')}
        onOpenExport={() => setExportModalOpen(true)}
      />

      <main className="flex-1">
        {renderCurrentView()}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenQuote={() => openQuoteForService('residential')}
        onOpenExport={() => setExportModalOpen(true)}
      />

      {/* Floating 24/7 WhatsApp Widget */}
      <FloatingWhatsApp />

      {/* Interactive Modals */}
      <QuoteCalculatorModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        defaultService={defaultService}
      />

      <WordPressExportModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
      />
    </div>
  );
}
