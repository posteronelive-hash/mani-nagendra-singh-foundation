import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Camera,
  CheckCircle2,
  ChevronRight,
  LayoutGrid,
  List,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import {
  CORE_PILLARS,
  getLocalizedImpact,
  getLocalizedLocation,
  INITIATIVES_ARCHIVE,
  ONGOING_CONTINUOUS_WORKS,
  type InitiativeItem,
  type PillarId,
} from '../data/foundationData';
import { PhotoLightbox, type LightboxPhoto } from './PhotoLightbox';

interface PillarsAndArchiveProps {
  lang: 'en' | 'hi';
  externalCategoryRequest?: { category: PillarId; nonce: number } | null;
}

const PILLAR_LABELS: Record<PillarId, { en: string; hi: string }> = {
  education: { en: 'Education', hi: 'शिक्षा' },
  healthcare: { en: 'Healthcare', hi: 'स्वास्थ्य' },
  sports: { en: 'Sports', hi: 'खेल' },
  environment: { en: 'Environment & Rivers', hi: 'पर्यावरण व जल' },
  social: { en: 'Social & Heritage', hi: 'सामाजिक व संस्कृति' },
};

export function PillarsAndArchive({
  lang,
  externalCategoryRequest,
}: PillarsAndArchiveProps) {
  const [activePillarId, setActivePillarId] = useState<PillarId>('education');
  const [selectedCategory, setSelectedCategory] = useState<'all' | PillarId>('all');
  const [selectedYear, setSelectedYear] = useState<'all' | 2026 | 2025 | 2024 | 2023>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'cards'>('list');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [selectedInitiative, setSelectedInitiative] = useState<InitiativeItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    photos: LightboxPhoto[];
    index: number;
  } | null>(null);

  useEffect(() => {
    if (!externalCategoryRequest) return;
    setActivePillarId(externalCategoryRequest.category);
    setSelectedCategory(externalCategoryRequest.category);
    setSelectedYear('all');
    setSearchQuery('');
    setShowAllArchive(false);
    const timer = window.setTimeout(() => {
      document
        .getElementById('initiatives-archive')
        ?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [externalCategoryRequest]);

  const activePillar = useMemo(
    () => CORE_PILLARS.find((p) => p.id === activePillarId) ?? CORE_PILLARS[0],
    [activePillarId]
  );

  const filteredInitiatives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = INITIATIVES_ARCHIVE.filter((item) => {
      if (selectedCategory !== 'all' && item.pillar !== selectedCategory) return false;
      if (selectedYear !== 'all' && item.year !== selectedYear) return false;
      if (!q) return true;
      return (
        item.titleEn.toLowerCase().includes(q) ||
        item.titleHi.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        getLocalizedLocation(item.location, 'hi').toLowerCase().includes(q) ||
        item.impactFigure.toLowerCase().includes(q) ||
        getLocalizedImpact(item.impactFigure, 'hi').toLowerCase().includes(q) ||
        item.dateLabel.toLowerCase().includes(q) ||
        item.dateLabelHi.toLowerCase().includes(q) ||
        item.summaryEn.toLowerCase().includes(q) ||
        item.summaryHi.toLowerCase().includes(q) ||
        String(item.serialNo) === q
      );
    });
    return sortOrder === 'asc' ? list : [...list].reverse();
  }, [selectedCategory, selectedYear, searchQuery, sortOrder]);

  const defaultVisibleCount = viewMode === 'list' ? 15 : 9;
  const visibleInitiatives = showAllArchive
    ? filteredInitiatives
    : filteredInitiatives.slice(0, defaultVisibleCount);

  return (
    <>
      {/* SECTION C1: INTERACTIVE 5-TAB CORE PILLARS */}
      <section id="pillars" className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#E65100]">
              {lang === 'hi' ? '02. प्रमुख सेवा स्तंभ' : '02. Five Core Pillars of Seva'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] tracking-tight">
              {lang === 'hi'
                ? 'शिक्षा, स्वास्थ्य, खेल, पर्यावरण और संस्कृति में समर्पित कार्य'
                : 'Focused Initiatives Transforming Rural Narsinghpur & Madhya Pradesh'}
            </h2>
          </div>

          {/* 5 Interactive Pillar Tabs */}
          <div
            role="tablist"
            aria-label="Foundation Core Pillars"
            className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
          >
            {CORE_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillarId;
              const activeBg =
                pillar.accentColor === 'emerald'
                  ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                  : pillar.accentColor === 'navy'
                    ? 'bg-[#1A237E] text-white border-[#1A237E]'
                    : 'bg-[#E65100] text-white border-[#E65100]';

              return (
                <button
                  key={pillar.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`px-4 py-2.5 text-sm font-semibold rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100] ${
                    isActive
                      ? activeBg
                      : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400 hover:text-stone-900'
                  }`}
                >
                  <span className="font-mono text-xs opacity-75 mr-1.5">{pillar.index}.</span>
                  <span className={lang === 'hi' ? 'font-devanagari' : ''}>
                    {lang === 'hi' ? pillar.shortLabelHi : pillar.shortLabelEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Content Stage */}
          <div
            role="tabpanel"
            className="mt-6 bg-white border border-stone-200 rounded-xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Photography Column */}
              <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-stone-900">
                <img
                  src={activePillar.image}
                  alt={lang === 'hi' ? activePillar.imageCaptionHi : activePillar.imageCaptionEn}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    activePillar.id === 'education' ? 'object-top' : 'object-center'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5">
                  <p className="text-xs font-medium text-[#FFB300]">
                    {lang === 'hi' ? activePillar.titleHi : activePillar.titleEn}
                  </p>
                  <p className="mt-1 text-xs text-white/90 leading-relaxed">
                    {lang === 'hi' ? activePillar.imageCaptionHi : activePillar.imageCaptionEn}
                  </p>
                </div>
              </div>

              {/* Right Structured Highlights Column */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-stone-500">
                    <span className="font-mono font-semibold text-[#1A237E]">
                      {lang === 'hi' ? `स्तंभ ${activePillar.index}` : `Pillar ${activePillar.index}`}
                    </span>
                  </div>

                  <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1A237E]">
                    {lang === 'hi' ? activePillar.titleHi : activePillar.titleEn}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                    {lang === 'hi' ? activePillar.summaryHi : activePillar.summaryEn}
                  </p>

                  <div className="mt-6 divide-y divide-stone-200 border-t border-stone-200">
                    {activePillar.highlights.map((hl) => (
                      <div key={hl.titleEn} className="py-4">
                        <h4 className="text-sm sm:text-base font-bold text-stone-900 flex items-start gap-2">
                          <CheckCircle2
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              activePillar.accentColor === 'emerald'
                                ? 'text-[#2E7D32]'
                                : activePillar.accentColor === 'navy'
                                  ? 'text-[#1A237E]'
                                  : 'text-[#E65100]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{lang === 'hi' ? hl.titleHi : hl.titleEn}</span>
                        </h4>
                        <p className="mt-1.5 pl-6 text-sm text-stone-600 leading-relaxed">
                          {lang === 'hi' ? hl.detailHi : hl.detailEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs font-medium text-stone-600">
                    {lang === 'hi' ? activePillar.keyStatHi : activePillar.keyStatEn}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory(activePillar.id);
                      setSelectedYear('all');
                      document.getElementById('initiatives-archive')?.scrollIntoView({
                      behavior: 'instant' as ScrollBehavior,
                      block: 'start',
                    });
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E65100] hover:text-[#BF360C] cursor-pointer whitespace-nowrap"
                  >
                    {lang === 'hi' ? 'इस श्रेणी के सभी कार्य देखें' : 'View Related Works'}
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C2: COMPLETE 55-WORK CHRONOLOGICAL REGISTER & GALLERY (MAY 2023 – MAY 2026) */}
      <section id="initiatives-archive" className="py-16 lg:py-24 bg-[#F4F2EE] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#2E7D32]">
                {lang === 'hi'
                  ? '03. मणिनागेंद्र सिंह फाउंडेशन द्वारा किए गए अब तक के कार्य (क्रमवार विवरण)'
                  : '03. Official Chronological Register of Works (May 2023 – Present)'}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#1A237E] tracking-tight">
                {lang === 'hi'
                  ? 'क्रमवार जनकल्याणकारी प्रकल्प एवं कार्यक्रम'
                  : 'Chronological Welfare Projects & Programs'}
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                {lang === 'hi'
                  ? `मई 2023 से अब तक संपन्न समस्त ${INITIATIVES_ARCHIVE.length} कार्यों का दिनांक सहित क्रमवार अभिलेख। किसी भी प्रविष्टि पर क्लिक कर पूर्ण विवरण देखें।`
                  : `Complete chronological record of all ${INITIATIVES_ARCHIVE.length} official programs from 13 May 2023 to date. Switch between the Chronological Register and Photo Card Gallery or click any work for full program details.`}
              </p>
            </div>

            {/* Search & View Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'hi' ? 'कार्य, दिनांक या स्थान खोजें...' : 'Search work, date, or place...'}
                  aria-label="Search foundation works"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                />
              </div>

              <div
                role="group"
                aria-label="Archive view mode"
                className="inline-flex items-center p-1 bg-white border border-stone-200 rounded-md shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'list'
                      ? 'bg-[#1A237E] text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <List className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'क्रमवार सूची' : 'Register'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'cards'
                      ? 'bg-[#1A237E] text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'hi' ? 'गैलरी कार्ड्स' : 'Cards'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Filter Toolbar (Category + Year + Order) */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-stone-300">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setShowAllArchive(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === 'all'
                    ? 'bg-[#1A237E] text-white'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
                }`}
              >
                {lang === 'hi' ? `सभी (${INITIATIVES_ARCHIVE.length})` : `All (${INITIATIVES_ARCHIVE.length})`}
              </button>
              {(['education', 'healthcare', 'sports', 'environment', 'social'] as PillarId[]).map(
                (pillarKey) => {
                  const count = INITIATIVES_ARCHIVE.filter((i) => i.pillar === pillarKey).length;
                  const active = selectedCategory === pillarKey;
                  return (
                    <button
                      key={pillarKey}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(pillarKey);
                        setShowAllArchive(false);
                      }}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? pillarKey === 'environment'
                            ? 'bg-[#2E7D32] text-white'
                            : 'bg-[#E65100] text-white'
                          : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {lang === 'hi' ? PILLAR_LABELS[pillarKey].hi : PILLAR_LABELS[pillarKey].en}{' '}
                      <span className="opacity-75 tabular-nums">({count})</span>
                    </button>
                  );
                }
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="flex items-center gap-1">
                <span className="text-xs font-medium text-stone-500 mr-1">
                  {lang === 'hi' ? 'वर्ष:' : 'Year:'}
                </span>
                {(['all', 2023, 2024, 2025, 2026] as const).map((yr) => (
                  <button
                    key={String(yr)}
                    type="button"
                    onClick={() => setSelectedYear(yr)}
                    className={`px-2.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer tabular-nums whitespace-nowrap ${
                      selectedYear === yr
                        ? 'bg-stone-900 text-white'
                        : 'bg-white text-stone-600 border border-stone-200 hover:text-stone-900'
                    }`}
                  >
                    {yr === 'all' ? (lang === 'hi' ? 'सभी' : 'All') : yr}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white text-stone-700 border border-stone-200 hover:border-stone-400 rounded cursor-pointer whitespace-nowrap"
              >
                <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {sortOrder === 'asc'
                    ? `01 → ${INITIATIVES_ARCHIVE.length}`
                    : `${INITIATIVES_ARCHIVE.length} → 01`}
                </span>
              </button>
            </div>
          </div>

          {/* Archive Content: Empty / Chronological Register / Card Gallery */}
          {filteredInitiatives.length === 0 ? (
            <div className="mt-10 bg-white border border-stone-200 rounded-xl p-10 text-center">
              <p className="text-base font-semibold text-stone-800">
                {lang === 'hi' ? 'कोई कार्य नहीं मिला।' : 'No works matched your filters.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedYear('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-[#1A237E] rounded-md hover:bg-[#111859] cursor-pointer"
              >
                {lang === 'hi' ? 'फ़िल्टर रीसेट करें' : 'Reset Filters'}
              </button>
            </div>
          ) : viewMode === 'list' ? (
            <>
              {/* CHRONOLOGICAL OFFICIAL REGISTER VIEW */}
              <div className="mt-8 bg-white border border-stone-200 rounded-xl overflow-hidden">
                <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-3.5 bg-[#FAFAFA] border-b border-stone-200 text-xs font-semibold text-stone-500">
                  <div className="col-span-1">{lang === 'hi' ? 'क्र.' : 'No.'}</div>
                  <div className="col-span-2">{lang === 'hi' ? 'दिनांक' : 'Date'}</div>
                  <div className="col-span-5">{lang === 'hi' ? 'कार्य का विवरण' : 'Program / Initiative'}</div>
                  <div className="col-span-2">{lang === 'hi' ? 'स्थान' : 'Location'}</div>
                  <div className="col-span-2 text-right">{lang === 'hi' ? 'प्रमुख परिणाम' : 'Highlight'}</div>
                </div>

                <div className="divide-y divide-stone-200">
                  {visibleInitiatives.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedInitiative(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedInitiative(item);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 sm:px-6 py-4 hover:bg-[#FAFAFA] transition-colors cursor-pointer items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E65100]"
                    >
                      <div className="md:col-span-1 flex items-center justify-between md:block">
                        <span className="font-mono text-xs font-bold text-[#1A237E] tabular-nums">
                          #{String(item.serialNo).padStart(2, '0')}
                        </span>
                        <span className="md:hidden text-xs font-medium text-stone-500 tabular-nums">
                          {lang === 'hi' ? item.dateLabelHi : item.dateLabel}
                        </span>
                      </div>

                      <div className="hidden md:block md:col-span-2 text-xs font-medium text-stone-600 tabular-nums">
                        {lang === 'hi' ? item.dateLabelHi : item.dateLabel}
                      </div>

                      <div className="md:col-span-5">
                        <p className="text-sm font-bold text-stone-900 leading-snug">
                          {lang === 'hi' ? item.titleHi : item.titleEn}
                        </p>
                        <p className="mt-0.5 text-xs text-stone-500 flex flex-wrap items-center gap-x-2">
                          <span
                            className={`font-semibold ${
                              item.pillar === 'environment'
                                ? 'text-[#2E7D32]'
                                : item.pillar === 'education'
                                  ? 'text-[#1A237E]'
                                  : 'text-[#E65100]'
                            }`}
                          >
                            {lang === 'hi'
                              ? PILLAR_LABELS[item.pillar].hi
                              : PILLAR_LABELS[item.pillar].en}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="line-clamp-1">
                            {lang === 'hi' ? item.summaryHi : item.summaryEn}
                          </span>
                        </p>
                      </div>

                      <div className="md:col-span-2 text-xs text-stone-600">
                        {getLocalizedLocation(item.location, lang)}
                      </div>

                      <div className="md:col-span-2 md:text-right flex items-center justify-between md:justify-end gap-2">
                        <span className="text-xs font-semibold text-[#1A237E] tabular-nums">
                          {getLocalizedImpact(item.impactFigure, lang)}
                        </span>
                        <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {filteredInitiatives.length > defaultVisibleCount && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllArchive((prev) => !prev)}
                    className="px-6 py-3 text-sm font-semibold text-[#1A237E] bg-white border border-stone-300 hover:border-[#1A237E] hover:bg-[#1A237E]/5 rounded-md transition-colors cursor-pointer"
                  >
                    {showAllArchive
                      ? lang === 'hi'
                        ? 'संक्षिप्त सूची दिखाएं'
                        : 'Show Fewer Entries'
                      : lang === 'hi'
                        ? `सभी ${filteredInitiatives.length} क्रमवार कार्य देखें`
                        : `Show All ${filteredInitiatives.length} Chronological Works`}
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              {/* PHOTO CARD GALLERY VIEW */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleInitiatives.map((item) => {
                  const previewImg = item.image;
                  return (
                    <article
                      key={item.id}
                      onClick={() => setSelectedInitiative(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedInitiative(item);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      className="group bg-white border border-stone-200 hover:border-[#1A237E]/50 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                    >
                      <div>
                        <div className="aspect-[16/10] bg-stone-100 border-b border-stone-200 overflow-hidden relative">
                          {previewImg ? (
                            <>
                              <img
                                src={previewImg}
                                alt={lang === 'hi' ? item.titleHi : item.titleEn}
                                referrerPolicy="no-referrer"
                                loading="lazy"
                                className={`w-full h-full transition-transform duration-300 ${
                                  item.imageFit === 'contain'
                                    ? 'object-contain bg-stone-50 p-1 group-hover:scale-[1.02]'
                                    : 'object-cover group-hover:scale-[1.03]'
                                }`}
                              />
                              {item.gallery && item.gallery.length > 1 && (
                                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/65 text-white text-[11px] font-semibold tabular-nums backdrop-blur-xs">
                                  <Camera className="w-3 h-3" aria-hidden="true" />
                                  {item.gallery.length}
                                </span>
                              )}
                            </>
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#FAFAFA] via-[#F4F2EE] to-stone-200/70">
                              <Camera
                                className="w-6 h-6 text-[#1A237E]/50 mb-2"
                                aria-hidden="true"
                              />
                              <span className="text-xs font-semibold text-[#1A237E]/80">
                                {lang === 'hi'
                                  ? `कार्य #${String(item.serialNo).padStart(2, '0')} · ${item.dateLabelHi}`
                                  : item.photoSlotLabel}
                              </span>
                              <span className="mt-1 text-[11px] text-stone-500">
                                {lang === 'hi'
                                  ? 'पूर्ण विवरण देखने हेतु क्लिक करें'
                                  : 'Click to view full program details'}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="p-5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500">
                            <span className="font-mono font-bold text-[#1A237E] tabular-nums">
                              #{String(item.serialNo).padStart(2, '0')}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`font-semibold ${
                                item.pillar === 'environment'
                                  ? 'text-[#2E7D32]'
                                  : item.pillar === 'education'
                                    ? 'text-[#1A237E]'
                                    : 'text-[#E65100]'
                              }`}
                            >
                              {lang === 'hi'
                                ? PILLAR_LABELS[item.pillar].hi
                                : PILLAR_LABELS[item.pillar].en}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {lang === 'hi' ? item.dateLabelHi : item.dateLabel}
                            </span>
                          </div>

                          <h3 className="mt-2 text-base font-bold text-stone-900 group-hover:text-[#1A237E] leading-snug">
                            {lang === 'hi' ? item.titleHi : item.titleEn}
                          </h3>

                          <p className="mt-2 text-sm text-stone-600 line-clamp-2 leading-relaxed">
                            {lang === 'hi' ? item.summaryHi : item.summaryEn}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 py-3.5 border-t border-stone-100 flex items-center justify-between gap-2 text-xs">
                        <span className="text-stone-500 truncate">
                          {getLocalizedLocation(item.location, lang)}
                        </span>
                        <span className="font-semibold text-[#1A237E] tabular-nums shrink-0">
                          {getLocalizedImpact(item.impactFigure, lang)}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {filteredInitiatives.length > defaultVisibleCount && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllArchive((prev) => !prev)}
                    className="px-6 py-3 text-sm font-semibold text-[#1A237E] bg-white border border-stone-300 hover:border-[#1A237E] hover:bg-[#1A237E]/5 rounded-md transition-colors cursor-pointer"
                  >
                    {showAllArchive
                      ? lang === 'hi'
                        ? 'संक्षिप्त सूची दिखाएं'
                        : 'Show Fewer Initiatives'
                      : lang === 'hi'
                        ? `सभी ${filteredInitiatives.length} कार्य देखें`
                        : `View All ${filteredInitiatives.length} Filtered Works`}
                  </button>
                </div>
              )}
            </>
          )}

          {/* ONGOING CONTINUOUS SERVICE WORKS ("अन्य निरंतर जनहित कार्य") */}
          <div className="mt-14 pt-12 border-t border-stone-300">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wider text-[#E65100]">
                {lang === 'hi' ? 'अन्य निरंतर जनहित कार्य' : 'Ongoing Continuous Seva Programs'}
              </p>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#1A237E]">
                {lang === 'hi'
                  ? 'वर्षभर संचालित होने वाली स्थायी सेवा पहलें'
                  : 'Year-Round Humanitarian, Medical, Educational & Athletic Support'}
              </h3>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {ONGOING_CONTINUOUS_WORKS.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-white border border-stone-200 rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-sm font-bold text-[#1A237E] pb-3 border-b border-stone-100">
                      {lang === 'hi' ? cat.titleHi : cat.titleEn}
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-xs text-stone-700 leading-relaxed">
                      {(lang === 'hi' ? cat.pointsHi : cat.pointsEn).map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#2E7D32] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INITIATIVE DETAIL & PHOTO FRAME MODAL */}
      {selectedInitiative && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="initiative-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setSelectedInitiative(null)}
        >
          <div
            className="bg-white rounded-xl border border-stone-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 sticky top-0 bg-white z-10">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className="font-mono font-bold text-[#1A237E] tabular-nums">
                  {lang === 'hi'
                    ? `कार्य #${String(selectedInitiative.serialNo).padStart(2, '0')}`
                    : `Work #${String(selectedInitiative.serialNo).padStart(2, '0')}`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#E65100]">
                  {lang === 'hi'
                    ? PILLAR_LABELS[selectedInitiative.pillar].hi
                    : PILLAR_LABELS[selectedInitiative.pillar].en}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {lang === 'hi' ? selectedInitiative.dateLabelHi : selectedInitiative.dateLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInitiative(null)}
                aria-label={lang === 'hi' ? 'विवरण बंद करें' : 'Close initiative details'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {/* Official Program Photo & Full Gallery */}
              {(() => {
                const allPhotos =
                  selectedInitiative.gallery && selectedInitiative.gallery.length > 0
                    ? selectedInitiative.gallery
                    : selectedInitiative.image
                      ? [selectedInitiative.image]
                      : [];
                const openArchiveLightbox = (idx: number) => {
                  if (allPhotos.length === 0) return;
                  setLightboxState({
                    photos: allPhotos.map((src, i) => ({
                      src,
                      caption:
                        lang === 'hi'
                          ? `${selectedInitiative.titleHi} (${i + 1}/${allPhotos.length})`
                          : `${selectedInitiative.titleEn} (${i + 1}/${allPhotos.length})`,
                      subCaption:
                        lang === 'hi'
                          ? selectedInitiative.dateLabelHi
                          : selectedInitiative.dateLabel,
                      downloadName: `work-${selectedInitiative.serialNo}-${String(i + 1).padStart(2, '0')}.jpg`,
                    })),
                    index: idx,
                  });
                };

                return (
                  <div className="mb-6 space-y-3">
                    <div className="aspect-[16/9] rounded-lg overflow-hidden border border-stone-200 bg-stone-100 relative">
                      {allPhotos.length > 0 ? (
                        <button
                          type="button"
                          onClick={() => openArchiveLightbox(0)}
                          className="group w-full h-full relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                        >
                          <img
                            src={allPhotos[0]}
                            alt={lang === 'hi' ? selectedInitiative.titleHi : selectedInitiative.titleEn}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full transition-transform duration-200 ${
                              selectedInitiative.imageFit === 'contain'
                                ? 'object-contain bg-stone-50 p-1 group-hover:scale-[1.01]'
                                : 'object-cover group-hover:scale-[1.02]'
                            }`}
                          />
                          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 text-white text-xs font-bold backdrop-blur-sm">
                            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                            {allPhotos.length > 1
                              ? lang === 'hi'
                                ? `सभी ${allPhotos.length} फ़ोटो देखें`
                                : `View all ${allPhotos.length} photos`
                              : lang === 'hi'
                                ? 'बड़ा देखें'
                                : 'Enlarge'}
                          </span>
                        </button>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAFAFA] to-stone-200/70">
                          <Camera className="w-8 h-8 text-[#1A237E]/50 mb-2" aria-hidden="true" />
                          <p className="text-sm font-semibold text-[#1A237E]">
                            {lang === 'hi'
                              ? `कार्य #${String(selectedInitiative.serialNo).padStart(2, '0')} · ${selectedInitiative.dateLabelHi}`
                              : selectedInitiative.photoSlotLabel}
                          </p>
                          <p className="mt-1 text-xs text-stone-500 max-w-sm">
                            {lang === 'hi'
                              ? 'आधिकारिक कार्यक्रम अभिलेख — मणिनागेंद्र सिंह फाउंडेशन'
                              : 'Official program archive record — Mani Nagendra Singh Foundation'}
                          </p>
                        </div>
                      )}
                    </div>

                    {allPhotos.length > 1 && (
                      <div>
                        <div className="flex items-center justify-between text-xs text-stone-600 mb-2">
                          <span className="font-bold">
                            {lang === 'hi'
                              ? `कार्यक्रम की सभी फ़ोटो (${allPhotos.length})`
                              : `All Program Photos (${allPhotos.length})`}
                          </span>
                          <span className="text-stone-500">
                            {lang === 'hi' ? 'किसी भी फ़ोटो पर क्लिक करें' : 'Click any photo to open'}
                          </span>
                        </div>
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-48 overflow-y-auto pr-1">
                          {allPhotos.map((src, idx) => (
                            <button
                              key={`${src}-${idx}`}
                              type="button"
                              onClick={() => openArchiveLightbox(idx)}
                              className="group aspect-[4/3] rounded-md overflow-hidden border border-stone-200 bg-stone-100 hover:border-[#E65100] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                            >
                              <img
                                src={src}
                                alt={`${lang === 'hi' ? selectedInitiative.titleHi : selectedInitiative.titleEn} - ${idx + 1}`}
                                loading="lazy"
                                className="w-full h-full object-cover object-top group-hover:scale-[1.05] transition-transform duration-150"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}

              <h3
                id="initiative-modal-title"
                className={`${
                  lang === 'hi' ? 'font-devanagari' : ''
                } text-xl sm:text-2xl font-bold text-[#1A237E]`}
              >
                {lang === 'hi' ? selectedInitiative.titleHi : selectedInitiative.titleEn}
              </h3>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-stone-200 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#E65100] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-stone-500">
                      {lang === 'hi' ? 'स्थान' : 'Location'}
                    </div>
                    <div className="font-semibold text-stone-900">
                      {getLocalizedLocation(selectedInitiative.location, lang)}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-stone-500">
                    {lang === 'hi' ? 'दिनांक एवं प्रमुख परिणाम' : 'Date & Highlight'}
                  </div>
                  <div className="font-semibold text-[#2E7D32] tabular-nums">
                    {lang === 'hi' ? selectedInitiative.dateLabelHi : selectedInitiative.dateLabel} ·{' '}
                    {getLocalizedImpact(selectedInitiative.impactFigure, lang)}
                  </div>
                </div>
              </div>

              <div className="mt-5 text-sm sm:text-base text-stone-700 leading-relaxed">
                <p className={lang === 'hi' ? 'font-devanagari' : ''}>
                  {lang === 'hi' ? selectedInitiative.summaryHi : selectedInitiative.summaryEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {lightboxState && (
        <PhotoLightbox
          photos={lightboxState.photos}
          index={lightboxState.index}
          onChangeIndex={(nextIdx) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
          }
          onClose={() => setLightboxState(null)}
          lang={lang}
        />
      )}
    </>
  );
}
