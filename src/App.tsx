import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HeroAndStats } from './components/HeroAndStats';
import { NewsHomeSection } from './components/NewsHomeSection';
import { NewsPortalPage } from './components/NewsPortalPage';
import { NewsArticleDetail } from './components/NewsArticleDetail';
import { NewsAdminPanel } from './components/NewsAdminPanel';
import type { NewsCategoryId } from './types/news';
import { HighlightsAndUpdatesSection } from './components/HighlightsAndUpdatesSection';
import { JayantiProgramsSection } from './components/JayantiProgramsSection';
import { TransparencyAndCsrSection } from './components/TransparencyAndCsrSection';
import { MediaAndTestimonialsSection } from './components/MediaAndTestimonialsSection';
import { NarsinghKhelMahotsavSection } from './components/NarsinghKhelMahotsavSection';
import { AboutSection } from './components/AboutSection';
import { InitiativesCarousel } from './components/InitiativesCarousel';
import { FlagshipInstitutionsSection } from './components/FlagshipInstitutionsSection';
import { PillarsAndArchive } from './components/PillarsAndArchive';
import { LeadershipAndCalendar } from './components/LeadershipAndCalendar';
import { DonationSection } from './components/DonationSection';
import { FacebookFeedPage } from './components/FacebookFeedPage';
import { ContactSection, SiteFooter } from './components/ContactAndFooter';
import { DonationReceiptModal } from './components/DonationReceiptModal';
import { KhelMahotsavWelcomePopup } from './components/KhelMahotsavWelcomePopup';
import { RamjiAssistant } from './components/RamjiAssistant';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { WebsiteEditorModal } from './components/WebsiteEditorModal';
import { VisualBuilderModal } from './components/VisualBuilderModal';
import { AdminSelectInspector } from './components/AdminSelectInspector';
import { CustomSectionsRenderer } from './components/CustomSectionsRenderer';
import { VisualSectionsRenderer } from './components/VisualSectionsRenderer';
import { OrganizationHierarchyTree } from './components/OrganizationHierarchyTree';
import { CmsProvider } from './context/CmsContext';
import type { PillarId } from './data/foundationData';
import { navigateToHash, resolveHashRoute, type PageId } from './utils/routes';

function AppContent() {
  const [lang, setLang] = useState<'en' | 'hi'>('hi');
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    resolveHashRoute(typeof window !== 'undefined' ? window.location.hash : '').page
  );
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [donateAccountId, setDonateAccountId] = useState('general-fund');
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [editorModalOpen, setEditorModalOpen] = useState(false);
  const [visualBuilderOpen, setVisualBuilderOpen] = useState(false);
  const [cmsAuthenticated, setCmsAuthenticated] = useState(false);

  const isLocalPreview =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  useEffect(() => {
    let active = true;
    const syncSession = async () => {
      try {
        const res = await fetch('/api/cms/session', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as { authenticated?: boolean };
        if (active) {
          setCmsAuthenticated(Boolean(data.authenticated));
        }
      } catch {
        // ignore network errors
      }
    };
    void syncSession();

    const onAuthChanged = (e: Event) => {
      const detail = (e as CustomEvent<{ authenticated?: boolean }>).detail;
      if (typeof detail?.authenticated === 'boolean') {
        setCmsAuthenticated(detail.authenticated);
      } else {
        void syncSession();
      }
    };
    window.addEventListener('mnsf-cms-auth-changed', onAuthChanged);
    return () => {
      active = false;
      window.removeEventListener('mnsf-cms-auth-changed', onAuthChanged);
    };
  }, []);

  const handleInspectorLogout = async () => {
    await fetch('/api/cms/logout', { method: 'POST' });
    setCmsAuthenticated(false);
  };
  const [prefilledEventNote, setPrefilledEventNote] = useState('');
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [archiveCategoryReq, setArchiveCategoryReq] = useState<{
    category: PillarId;
    nonce: number;
  } | null>(null);
  const [khelTournamentReq, setKhelTournamentReq] = useState<{
    id: string;
    nonce: number;
  } | null>(null);
  const [highlightEventReq, setHighlightEventReq] = useState<{
    id: 'monu-bhaiya-jayanti' | 'kavi-sammelan' | 'blood-physio' | 'tennis-cricket';
    nonce: number;
  } | null>(null);
  const [newsSubView, setNewsSubView] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    if (window.location.pathname.startsWith('/news/')) {
      return decodeURIComponent(window.location.pathname.slice('/news/'.length)).trim() || null;
    }
    const r = resolveHashRoute(window.location.hash);
    return r.page === 'news' ? r.subAnchor : null;
  });
  const [newsInitialCategory, setNewsInitialCategory] = useState<NewsCategoryId | 'all'>('all');

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sync active page and sub-anchors with URL hash (#home, #about, #news, #khel-mahotsav, #projects, #donate, #contact)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    let subScrollTimer: number | undefined;
    const navEntry = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isBrowserReload = navEntry?.type === 'reload';

    const scrollToTopInstant = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    };

    const applyHashRoute = (isInitialLoad: boolean) => {
      // Support direct SEO URLs like /news/<slug>
      if (isInitialLoad && window.location.pathname.startsWith('/news/')) {
        const pathSlug = decodeURIComponent(window.location.pathname.slice('/news/'.length)).trim();
        if (pathSlug) {
          setCurrentPage('news');
          setNewsSubView(pathSlug);
          scrollToTopInstant();
          return;
        }
      }

      const cleanedHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
      if (cleanedHash === 'editor' || cleanedHash === 'builder') {
        setVisualBuilderOpen(true);
        return;
      }

      // On browser refresh (F5/Reload), always start fresh on the Home page at top (after popup)
      if (isInitialLoad && isBrowserReload) {
        if (window.location.hash) {
          window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
        }
        setCurrentPage('home');
        setKhelTournamentReq(null);
        setNewsSubView(null);
        scrollToTopInstant();
        return;
      }

      const { page, subAnchor } = resolveHashRoute(window.location.hash);
      setCurrentPage(page);

      if (page === 'news') {
        setNewsSubView(subAnchor);
        scrollToTopInstant();
        return;
      } else {
        setNewsSubView(null);
      }

      if (page === 'khel-mahotsav' && subAnchor) {
        setKhelTournamentReq({ id: subAnchor, nonce: Date.now() });
      } else if (
        subAnchor === 'monu-bhaiya-jayanti' ||
        subAnchor === 'kavi-sammelan' ||
        subAnchor === 'blood-physio' ||
        subAnchor === 'tennis-cricket'
      ) {
        setHighlightEventReq({ id: subAnchor, nonce: Date.now() });
        window.clearTimeout(subScrollTimer);
        subScrollTimer = window.setTimeout(() => {
          document.getElementById('monu-bhaiya-sewa-saptah')?.scrollIntoView({
            behavior: 'instant' as ScrollBehavior,
            block: 'start',
          });
        }, 50);
      } else if (subAnchor && !subAnchor.startsWith('donate-')) {
        window.clearTimeout(subScrollTimer);
        subScrollTimer = window.setTimeout(() => {
          const el = document.getElementById(subAnchor);
          if (el) {
            el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
          } else {
            scrollToTopInstant();
          }
        }, 50);
      } else {
        scrollToTopInstant();
      }
    };

    applyHashRoute(true);
    const onHashChange = () => applyHashRoute(false);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.clearTimeout(subScrollTimer);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const handleNavigatePage = useCallback((page: PageId) => {
    navigateToHash(`#${page}`);
  }, []);

  const openDonationModal = (accountId = 'general-fund') => {
    setDonateAccountId(accountId);
    setDonateModalOpen(true);
  };

  const handleVolunteerForEvent = (eventTitle: string) => {
    setPrefilledEventNote(eventTitle);
    navigateToHash('#contact');
  };

  const handleExploreSports = () => {
    setArchiveCategoryReq({ category: 'sports', nonce: Date.now() });
    navigateToHash('#projects');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#18181B]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        lang={lang}
        currentPage={currentPage}
        onToggleLang={setLang}
        onNavigate={handleNavigatePage}
        onOpenDonateModal={() => openDonationModal('general-fund')}
      />

      <main className="flex-1">
        <div key={currentPage} className="page-transition-enter">
          {currentPage === 'home' && (
            <>
              <HeroAndStats
                lang={lang}
                onOpenDonateModal={() => openDonationModal('general-fund')}
              />
              <NewsHomeSection
                lang={lang}
                onOpenCategory={(cat) => setNewsInitialCategory(cat)}
              />
              <JayantiProgramsSection lang={lang} />
              <HighlightsAndUpdatesSection
                lang={lang}
                onVolunteerForEvent={handleVolunteerForEvent}
                onExploreSports={handleExploreSports}
                externalEventRequest={highlightEventReq}
              />
              <section
                id="hierarchy"
                data-mnsf-component="src/components/OrganizationHierarchyTree.tsx"
                className="py-12 lg:py-16 bg-[#FAFAFA] border-b border-stone-200"
              >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <OrganizationHierarchyTree lang={lang} highlighted={true} />
                </div>
              </section>
              <TransparencyAndCsrSection lang={lang} />
              <MediaAndTestimonialsSection lang={lang} />
            </>
          )}

          {currentPage === 'about' && (
            <>
              <AboutSection lang={lang} />
              <InitiativesCarousel lang={lang} />
              <FlagshipInstitutionsSection
                lang={lang}
                onExploreSports={handleExploreSports}
              />
              <LeadershipAndCalendar
                lang={lang}
                onVolunteerForEvent={handleVolunteerForEvent}
                showLeadership={true}
                showCalendar={false}
              />
            </>
          )}

          {currentPage === 'news' && (
            newsSubView === '__admin__' ? (
              <NewsAdminPanel lang={lang} />
            ) : newsSubView ? (
              <NewsArticleDetail slug={newsSubView} lang={lang} />
            ) : (
              <NewsPortalPage
                lang={lang}
                initialCategory={newsInitialCategory}
                onOpenAdmin={() => navigateToHash('#news-admin')}
              />
            )
          )}

          {currentPage === 'khel-mahotsav' && (
            <NarsinghKhelMahotsavSection
              lang={lang}
              onVolunteerForEvent={handleVolunteerForEvent}
              externalTournamentRequest={khelTournamentReq}
            />
          )}

          {currentPage === 'projects' && (
            <>
              <PillarsAndArchive
                lang={lang}
                externalCategoryRequest={archiveCategoryReq}
              />
              <LeadershipAndCalendar
                lang={lang}
                onVolunteerForEvent={handleVolunteerForEvent}
                showLeadership={false}
                showCalendar={true}
              />
            </>
          )}

          {currentPage === 'facebook-feed' && (
            <FacebookFeedPage lang={lang} />
          )}

          {currentPage === 'donate' && (
            <DonationSection
              lang={lang}
              onOpenReceiptModal={(accId) => openDonationModal(accId ?? 'general-fund')}
            />
          )}

          {currentPage === 'contact' && (
            <ContactSection
              lang={lang}
              prefilledEventNote={prefilledEventNote}
            />
          )}

          <CustomSectionsRenderer page={currentPage} lang={lang} />
          <VisualSectionsRenderer page={currentPage} lang={lang} />
        </div>
      </main>

      <SiteFooter
        lang={lang}
        onOpenAdminModal={() => setAdminModalOpen(true)}
      />

      <MobileBottomNav
        lang={lang}
        currentPage={currentPage}
        onNavigate={handleNavigatePage}
        onToggleLang={setLang}
        onOpenDonateModal={() => openDonationModal('general-fund')}
      />

      <DonationReceiptModal
        isOpen={donateModalOpen}
        initialAccountId={donateAccountId}
        lang={lang}
        onClose={() => setDonateModalOpen(false)}
      />

      <AdminDashboardModal
        isOpen={adminModalOpen}
        lang={lang}
        onClose={() => setAdminModalOpen(false)}
      />

      <WebsiteEditorModal
        isOpen={editorModalOpen}
        lang={lang}
        onClose={() => setEditorModalOpen(false)}
      />

      <VisualBuilderModal
        isOpen={visualBuilderOpen}
        initialPage={currentPage}
        lang={lang}
        onToggleLang={setLang}
        onOpenClassicCms={() => {
          setVisualBuilderOpen(false);
          setEditorModalOpen(true);
        }}
        onClose={() => {
          setVisualBuilderOpen(false);
          const h = window.location.hash.toLowerCase();
          if (h === '#editor' || h === '#builder') {
            navigateToHash('#home');
          }
        }}
      />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={lang === 'hi' ? 'सबसे ऊपर जाएं' : 'Back to top'}
          className="fixed bottom-20 left-4 lg:bottom-5 z-40 inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-[#1A237E] bg-white/95 hover:bg-white border border-stone-300 shadow-lg rounded-full transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
          <span className="hidden sm:inline">
            {lang === 'hi' ? 'ऊपर जाएं' : 'Top'}
          </span>
        </button>
      )}

      <KhelMahotsavWelcomePopup lang={lang} />
      <RamjiAssistant lang={lang} />

      <AdminSelectInspector
        enabled={(cmsAuthenticated || isLocalPreview) && !visualBuilderOpen && !editorModalOpen}
        currentPage={currentPage}
        lang={lang}
        onOpenVisualBuilder={() => setVisualBuilderOpen(true)}
        onOpenClassicCms={() => setEditorModalOpen(true)}
        onLogout={handleInspectorLogout}
      />
    </div>
  );
}

export default function App() {
  return (
    <CmsProvider>
      <AppContent />
    </CmsProvider>
  );
}
