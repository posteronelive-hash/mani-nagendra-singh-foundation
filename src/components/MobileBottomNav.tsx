import { useEffect, useState, type ComponentType } from 'react';
import {
  Briefcase,
  ChevronRight,
  HeartHandshake,
  Home,
  Info,
  Menu,
  Newspaper,
  PhoneCall,
  Trophy,
  X,
} from 'lucide-react';
import { FOUNDATION_LOGO } from '../data/foundationData';
import { PRIMARY_NAV_ROUTES, type PageId } from '../utils/routes';
import { ComicNewBadge } from './KhelMahotsavWelcomePopup';

interface MobileBottomNavProps {
  lang: 'en' | 'hi';
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onToggleLang: (next: 'en' | 'hi') => void;
  onOpenDonateModal: () => void;
}

function FacebookBrandIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  );
}

const ROUTE_ICONS: Record<
  PageId,
  ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>
> = {
  home: Home,
  about: Info,
  news: Newspaper,
  projects: Briefcase,
  'khel-mahotsav': Trophy,
  'facebook-feed': FacebookBrandIcon,
  donate: HeartHandshake,
  contact: PhoneCall,
};

export function MobileBottomNav({
  lang,
  currentPage,
  onNavigate,
  onToggleLang,
  onOpenDonateModal,
}: MobileBottomNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isHi = lang === 'hi';

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const handleSelectPage = (page: PageId) => {
    setDrawerOpen(false);
    onNavigate(page);
  };

  const quickTabs: {
    id: 'home' | 'khel-mahotsav' | 'facebook-feed' | 'donate';
    hash: string;
    labelHi: string;
    labelEn: string;
  }[] = [
    { id: 'home', hash: '#home', labelHi: 'होम', labelEn: 'Home' },
    { id: 'khel-mahotsav', hash: '#khel-mahotsav', labelHi: 'खेल महोत्सव', labelEn: 'Sports' },
    { id: 'facebook-feed', hash: '#facebook-feed', labelHi: 'फेसबुक लाइव', labelEn: 'FB Live' },
    { id: 'donate', hash: '#donate', labelHi: 'दान (80G)', labelEn: 'Donate' },
  ];

  const isMenuRouteActive =
    currentPage === 'about' ||
    currentPage === 'news' ||
    currentPage === 'projects' ||
    currentPage === 'contact';

  return (
    <>
      {/* STICKY MOBILE BOTTOM NAVIGATION BAR (< 1024px ONLY) */}
      <nav
        aria-label={isHi ? 'मोबाइल त्वरित नेविगेशन' : 'Mobile Quick Navigation'}
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 shadow-[0_-4px_20px_-6px_rgba(17,24,89,0.12)]"
      >
        <div className="grid grid-cols-5 h-15 max-w-lg mx-auto">
          {quickTabs.map((tab) => {
            const Icon = ROUTE_ICONS[tab.id];
            const isActive = currentPage === tab.id;
            const isFb = tab.id === 'facebook-feed';
            return (
              <a
                key={tab.id}
                href={tab.hash}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectPage(tab.id);
                }}
                className={`relative flex flex-col items-center justify-center gap-0.5 px-0.5 text-[10px] sm:text-[11px] font-semibold leading-tight transition-colors ${
                  isActive
                    ? isFb
                      ? 'text-[#1877F2]'
                      : 'text-[#E65100]'
                    : 'text-stone-600 hover:text-[#1A237E]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-2.5 h-0.5 rounded-b-full ${
                      isFb ? 'bg-[#1877F2]' : 'bg-[#E65100]'
                    }`}
                  />
                )}
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isFb
                      ? 'text-[#1877F2]'
                      : isActive
                        ? 'text-[#E65100]'
                        : 'text-[#1A237E]/80'
                  }`}
                  aria-hidden={true}
                />
                <span className={`truncate max-w-full ${isHi ? 'font-devanagari' : ''}`}>
                  {isHi ? tab.labelHi : tab.labelEn}
                </span>
              </a>
            );
          })}

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-label={isHi ? 'सभी पेज मेन्यू खोलें' : 'Open full page menu'}
            className={`relative flex flex-col items-center justify-center gap-0.5 px-0.5 text-[10px] sm:text-[11px] font-semibold leading-tight transition-colors cursor-pointer ${
              drawerOpen || isMenuRouteActive
                ? 'text-[#1A237E]'
                : 'text-stone-600 hover:text-[#1A237E]'
            }`}
          >
            {(drawerOpen || isMenuRouteActive) && (
              <span
                aria-hidden="true"
                className="absolute top-0 inset-x-4 h-0.5 bg-[#1A237E] rounded-b-full"
              />
            )}
            <Menu className="w-5 h-5 shrink-0 text-[#1A237E]" aria-hidden="true" />
            <span className={isHi ? 'font-devanagari' : ''}>
              {isHi ? 'मेन्यू' : 'Menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* SLIDE-OUT MOBILE DRAWER WITH ALL PAGES */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isHi ? 'वेबसाइट पेज मेन्यू' : 'Website Pages Menu'}
          className="lg:hidden fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[1px]"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-full max-w-xs h-full bg-white shadow-2xl border-l border-stone-200 flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="bg-[#111859] text-white px-5 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={FOUNDATION_LOGO}
                    alt=""
                    className="w-9 h-9 rounded-full object-contain bg-white p-0.5 shrink-0"
                  />
                  <div className="min-w-0">
                    <p
                      className={`text-sm font-bold text-white truncate ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? 'मणिनागेंद्र सिंह फाउंडेशन' : 'MNSF Portal'}
                    </p>
                    <p className="text-[11px] text-[#FFB300] truncate">
                      {isHi ? 'सभी प्रमुख अनुभाग' : 'All Website Pages'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={isHi ? 'मेन्यू बंद करें' : 'Close menu'}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Complete 6-Page Navigation List */}
              <div className="p-4 space-y-1.5">
                {PRIMARY_NAV_ROUTES.map((item) => {
                  const Icon = ROUTE_ICONS[item.id];
                  const isActive = currentPage === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.hash}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectPage(item.id);
                      }}
                      className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-lg text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#EEF2FF] text-[#1A237E] border border-[#C7D2FE]'
                          : item.isNew
                            ? 'bg-[#FFF8F0] text-[#E65100] border border-[#E65100]/20 hover:bg-[#FFF0E0]'
                            : 'text-stone-800 hover:bg-stone-100 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            item.id === 'facebook-feed'
                              ? 'text-[#1877F2]'
                              : isActive
                                ? 'text-[#1A237E]'
                                : item.isNew
                                  ? 'text-[#E65100]'
                                  : 'text-stone-500'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isHi ? 'font-devanagari' : ''}>
                          {isHi ? item.labelHi : item.labelEn}
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {item.isNew && <ComicNewBadge lang={lang} size="sm" />}
                        <ChevronRight className="w-4 h-4 text-stone-400" aria-hidden="true" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Drawer Footer: Language Toggle + Primary 80G Donation Modal Trigger */}
            <div className="p-4 border-t border-stone-200 bg-[#FAFAFA] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-stone-600">
                  {isHi ? 'भाषा बदलें:' : 'Language:'}
                </span>
                <div className="inline-flex items-center gap-1 bg-stone-200/70 p-0.5 rounded-md">
                  <button
                    type="button"
                    onClick={() => onToggleLang('en')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer ${
                      lang === 'en' ? 'bg-[#1A237E] text-white' : 'text-stone-700'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleLang('hi')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded font-devanagari cursor-pointer ${
                      lang === 'hi' ? 'bg-[#1A237E] text-white' : 'text-stone-700'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenDonateModal();
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors cursor-pointer"
              >
                {isHi ? '80G रसीद / सहयोग दर्ज करें' : 'Donate & Request 80G Receipt'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
