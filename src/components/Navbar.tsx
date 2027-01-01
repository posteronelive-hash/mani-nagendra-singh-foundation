import { Languages } from 'lucide-react';
import { FOUNDATION_LOGO } from '../data/foundationData';
import { PRIMARY_NAV_ROUTES, type PageId } from '../utils/routes';
import { ComicNewBadge } from './KhelMahotsavWelcomePopup';

interface NavbarProps {
  lang: 'en' | 'hi';
  currentPage: PageId;
  onToggleLang: (next: 'en' | 'hi') => void;
  onNavigate: (page: PageId) => void;
  onOpenDonateModal: () => void;
}

export function Navbar({
  lang,
  currentPage,
  onToggleLang,
  onNavigate,
  onOpenDonateModal,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-4 xl:px-6 h-16 flex items-center justify-between gap-2 lg:gap-3">
        {/* Zone 1: Single-line Brand Wordmark with Official Crest */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-2 text-[#1A237E] font-bold tracking-tight text-xs sm:text-sm lg:text-xs xl:text-[15px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100] rounded"
        >
          <img
            src={FOUNDATION_LOGO}
            alt={
              lang === 'hi'
                ? 'मणिनागेंद्र सिंह फाउंडेशन आधिकारिक प्रतीक चिह्न'
                : 'Mani Nagendra Singh Foundation official logo'
            }
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-contain bg-white border border-stone-200 shrink-0"
          />
          <span className={lang === 'hi' ? 'font-devanagari' : ''}>
            {lang === 'hi' ? 'मणिनागेंद्र सिंह फाउंडेशन' : 'Mani Nagendra Singh Foundation'}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links (Desktop) */}
        <nav
          aria-label={lang === 'hi' ? 'मुख्य नेविगेशन' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-2 xl:gap-3.5 text-[11.5px] xl:text-[13px] font-medium text-stone-700"
        >
          {PRIMARY_NAV_ROUTES.map((item) => {
            const isActive = currentPage === item.id;
            const isFacebook = item.id === 'facebook-feed';
            return (
              <a
                key={item.id}
                href={item.hash}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100] rounded-sm inline-flex items-center gap-1 ${
                  isActive
                    ? isFacebook
                      ? 'border-[#1877F2] font-bold text-[#1877F2]'
                      : 'border-[#E65100] font-bold text-[#1A237E]'
                    : item.isNew
                      ? 'border-transparent font-bold text-[#E65100] hover:text-[#BF360C] hover:border-[#E65100]'
                      : isFacebook
                        ? 'border-transparent font-semibold text-[#1877F2] hover:text-[#145DBF] hover:border-[#1877F2]/60'
                        : 'border-transparent hover:text-[#E65100] hover:border-[#E65100]/60'
                }`}
              >
                {isFacebook && (
                  <svg
                    viewBox="0 0 24 24"
                    className="w-3.5 h-3.5 text-[#1877F2] shrink-0"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                  </svg>
                )}
                <span className={lang === 'hi' ? 'font-devanagari' : ''}>
                  {lang === 'hi' ? item.labelHi : item.labelEn}
                </span>
                {item.isNew && (
                  <span className="-mt-2.5 -ml-0.5 inline-flex">
                    <ComicNewBadge lang={lang} size="sm" />
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Persistent Language Switch + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={lang === 'hi' ? 'भाषा चुनें' : 'Language selection'}
            className="inline-flex items-center gap-0.5 bg-stone-100 border border-stone-200 p-0.5 rounded-md shrink-0"
          >
            <Languages
              className="w-3.5 h-3.5 text-[#1A237E] ml-1.5 mr-0.5 hidden xl:block"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 text-[11px] sm:text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#1A237E] text-white'
                  : 'text-stone-700 hover:text-[#1A237E]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`px-2 py-1 text-[11px] sm:text-xs font-semibold rounded transition-colors cursor-pointer font-devanagari whitespace-nowrap ${
                lang === 'hi'
                  ? 'bg-[#1A237E] text-white'
                  : 'text-stone-700 hover:text-[#1A237E]'
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenDonateModal}
            className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E65100]"
          >
            {lang === 'hi' ? 'दान करें' : 'Donate Now'}
          </button>
        </div>
      </div>
    </header>
  );
}
