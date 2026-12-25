import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, Check, Link2, PlayCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HeroAndStats } from './components/HeroAndStats';
import { HighlightsAndUpdatesSection } from './components/HighlightsAndUpdatesSection';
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
    id: 'kavi-sammelan' | 'blood-physio' | 'tennis-cricket';
    nonce: number;
  } | null>(null);
  const [copiedTopLiveLink, setCopiedTopLiveLink] = useState(false);

  const handleCopyTopLiveLink = async () => {
    const url =
      typeof window !== 'undefined' && window.location?.origin
        ? `${window.location.origin}${window.location.pathname}#kavi-sammelan`
        : 'https://maninagendrasinghfoundation.in/#kavi-sammelan';
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const el = document.createElement('textarea');
      el.value = url;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedTopLiveLink(true);
    window.setTimeout(() => setCopiedTopLiveLink(false), 2400);
  };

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

  // Sync active page and sub-anchors with URL hash (#home, #about, #khel-mahotsav, #projects, #donate, #contact)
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
        scrollToTopInstant();
        return;
      }

      const { page, subAnchor } = resolveHashRoute(window.location.hash);
      setCurrentPage(page);

      if (page === 'khel-mahotsav' && subAnchor) {
        setKhelTournamentReq({ id: subAnchor, nonce: Date.now() });
      } else if (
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
              <div className="bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#1A237E] text-white border-b-2 border-[#FFB300] shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                  <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white text-[#B91C1C] text-[11px] font-extrabold tracking-wider shrink-0">
                      <span className="inline-flex h-2 w-2 rounded-full bg-[#DC2626] animate-pulse" aria-hidden="true" />
                      LIVE
                    </span>
                    <p
                      className={`text-xs sm:text-sm font-bold text-white leading-snug ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {lang === 'hi'
                        ? 'भव्य कवि सम्मेलन (अटल जी जन्म जयंती · 25 दिसंबर 2026, अटल पथ नरसिंहपुर) — प्रारंभ होने वाला है!'
                        : 'Grand Kavi Sammelan (Atal Jayanti · 25 Dec 2026, Atal Path Narsinghpur) — Starting Shortly!'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => navigateToHash('#kavi-sammelan')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#FFB300] hover:bg-[#FFA000] text-[#1A237E] text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'यहीं लाइव देखें' : 'Watch Live Here'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCopyTopLiveLink()}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedTopLiveLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#86EFAC]" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'कॉपी हुआ!' : 'Copied!'}</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'लिंक कॉपी' : 'Copy Link'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <HeroAndStats
                lang={lang}
                onOpenDonateModal={() => openDonationModal('general-fund')}
              />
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
