import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  FileText,
  Filter,
  Images,
  Lock,
  Megaphone,
  Newspaper,
  Pin,
  RotateCcw,
  Search,
  Video,
} from 'lucide-react';
import {
  formatNewsDate,
  getNewsArticleHash,
  getNewsCategoryMeta,
  NEWS_CATEGORIES,
  type NewsCategoryId,
  type NewsListResponse,
  type NewsPost,
} from '../types/news';
import { fetchPublicNews } from '../utils/newsApi';
import { navigateToHash } from '../utils/routes';

interface NewsPortalPageProps {
  lang: 'en' | 'hi';
  initialCategory?: NewsCategoryId | 'all';
  onOpenAdmin?: () => void;
}

const PAGE_LIMIT = 9;

export function NewsPortalPage({
  lang,
  initialCategory = 'all',
  onOpenAdmin,
}: NewsPortalPageProps) {
  const isHi = lang === 'hi';
  const [category, setCategory] = useState<NewsCategoryId | 'all'>(initialCategory);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sort, setSort] = useState<'latest' | 'oldest' | 'upcoming'>('latest');
  const [page, setPage] = useState(1);

  const [data, setData] = useState<NewsListResponse | null>(null);
  const [items, setItems] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCategory(initialCategory);
    setPage(1);
  }, [initialCategory]);

  // Debounce search input
  useEffect(() => {
    const t = window.setTimeout(() => {
      setSearchQuery(searchInput.trim());
      setPage(1);
    }, 280);
    return () => window.clearTimeout(t);
  }, [searchInput]);

  useEffect(() => {
    let active = true;
    const isLoadMore = page > 1;
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
    }

    fetchPublicNews({
      category,
      q: searchQuery,
      from: fromDate || undefined,
      to: toDate || undefined,
      sort,
      page,
      limit: PAGE_LIMIT,
    })
      .then((res) => {
        if (!active) return;
        setData(res);
        setItems((prev) => (isLoadMore ? [...prev, ...res.items] : res.items));
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setError(
          isHi
            ? 'समाचार एवं सूचनाएँ लोड करने में समस्या आ रही है।'
            : 'Unable to fetch news and notices right now.'
        );
      })
      .finally(() => {
        if (active) {
          setLoading(false);
          setLoadingMore(false);
        }
      });

    return () => {
      active = false;
    };
  }, [category, searchQuery, fromDate, toDate, sort, page, isHi]);

  const hasActiveFilters =
    category !== 'all' || Boolean(searchQuery) || Boolean(fromDate) || Boolean(toDate) || sort !== 'latest';

  const resetFilters = () => {
    setCategory('all');
    setSearchInput('');
    setSearchQuery('');
    setFromDate('');
    setToDate('');
    setSort('latest');
    setPage(1);
  };

  const openArticle = (slug: string) => {
    navigateToHash(getNewsArticleHash(slug));
  };

  return (
    <section id="news" className="min-h-screen bg-[#FAFAFA] pb-16">
      {/* Official Digital News Portal Masthead */}
      <div className="bg-gradient-to-r from-[#111859] via-[#1A237E] to-[#E65100] text-white border-b-4 border-[#FFB300]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFE082] text-xs font-bold">
                <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {isHi
                    ? 'मणिनागेंद्र सिंह फाउंडेशन · आधिकारिक समाचार एवं सूचना पोर्टल'
                    : 'Mani Nagendra Singh Foundation · Official News & Notice Portal'}
                </span>
              </div>
              <h1 className={`text-3xl sm:text-4xl font-extrabold tracking-tight text-white ${isHi ? 'font-devanagari' : ''}`}>
                {isHi ? 'समाचार एवं सूचना केंद्र' : 'News & Notice Center'}
              </h1>
              <p className={`text-sm sm:text-base text-white/90 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {isHi
                  ? 'संस्थान की सभी महत्वपूर्ण सूचनाएँ, ताज़ा समाचार, खेल गतिविधियाँ, सामाजिक कार्यक्रम, सम्मान समारोह, प्रेस विज्ञप्तियाँ, उपलब्धियाँ एवं आगामी आयोजन।'
                  : 'Verified public archive of announcements, news reports, sports updates, social programs, awards, press releases, milestones, and upcoming events.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {data && (
                <div className="px-3.5 py-2 rounded-lg bg-white/10 border border-white/20 text-xs font-bold tabular-nums">
                  {isHi
                    ? `कुल प्रकाशित: ${data.categoryCounts.all ?? data.total}`
                    : `Total Published: ${data.categoryCounts.all ?? data.total}`}
                </div>
              )}
              <button
                type="button"
                onClick={() => (onOpenAdmin ? onOpenAdmin() : navigateToHash('#news-admin'))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-[#FFB300]" aria-hidden="true" />
                <span>{isHi ? 'संपादक / Admin' : 'Editor / Admin'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Pinned Important Notices Ticker / Spotlight */}
        {!hasActiveFilters && data && data.pinnedNotices.length > 0 && (
          <div className="rounded-2xl border-2 border-[#E65100]/40 bg-gradient-to-br from-[#FFF8F0] via-white to-[#FEF2F2] p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#B91C1C]">
              <Megaphone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className={isHi ? 'font-devanagari' : ''}>
                {isHi ? 'प्रमुख एवं पिन की गई सूचनाएँ' : 'Pinned & Important Notices'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {data.pinnedNotices.map((notice) => (
                <button
                  key={notice.id}
                  type="button"
                  onClick={() => openArticle(notice.slug)}
                  className="text-left group flex items-start justify-between gap-3 p-3.5 rounded-xl bg-white border border-amber-200 hover:border-[#E65100] shadow-xs transition-all cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#B91C1C]">
                      <Pin className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{formatNewsDate(notice.publicationDate, lang)}</span>
                    </div>
                    <p className={`text-sm font-extrabold text-[#1A237E] group-hover:text-[#E65100] leading-snug line-clamp-2 ${isHi ? 'font-devanagari' : ''}`}>
                      {isHi ? notice.titleHi : notice.titleEn}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E65100] shrink-0 mt-1" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Advanced Database-Backed Filter Panel */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-xs p-4 sm:p-5 space-y-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setPage(1);
              }}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                category === 'all'
                  ? 'bg-[#1A237E] text-white border-[#1A237E]'
                  : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#1A237E]'
              }`}
            >
              <span>{isHi ? 'सभी अपडेट्स' : 'All Updates'}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono tabular-nums ${category === 'all' ? 'bg-white/20 text-white' : 'bg-white text-stone-600'}`}>
                {data?.categoryCounts?.all ?? 0}
              </span>
            </button>

            {NEWS_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              const count = data?.categoryCounts?.[cat.id] ?? 0;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id);
                    setPage(1);
                  }}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#E65100] text-white border-[#E65100]'
                      : `${cat.badgeBg} ${cat.badgeText} ${cat.badgeBorder} hover:border-[#E65100]`
                  }`}
                >
                  <span className={isHi ? 'font-devanagari' : ''}>
                    {isHi ? cat.labelHi : cat.labelEn}
                  </span>
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono tabular-nums ${active ? 'bg-white/25 text-white' : 'bg-white/80'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search, Date Range & Sort Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 pt-2 border-t border-stone-100">
            <div className="lg:col-span-5 relative">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={
                  isHi
                    ? 'शीर्षक या कीवर्ड से खोजें (जैसे: जूडो, रक्तदान, रीवा)...'
                    : 'Search by title or keywords...'
                }
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A237E]/25 focus:border-[#1A237E]"
              />
            </div>

            <div className="lg:col-span-2">
              <input
                type="date"
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  setPage(1);
                }}
                aria-label={isHi ? 'आरंभ तिथि' : 'From date'}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-xs sm:text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-[#1A237E]/25 focus:border-[#1A237E]"
              />
            </div>

            <div className="lg:col-span-2">
              <input
                type="date"
                value={toDate}
                onChange={(e) => {
                  setToDate(e.target.value);
                  setPage(1);
                }}
                aria-label={isHi ? 'अंतिम तिथि' : 'To date'}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-xs sm:text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-[#1A237E]/25 focus:border-[#1A237E]"
              />
            </div>

            <div className="lg:col-span-2">
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as 'latest' | 'oldest' | 'upcoming');
                  setPage(1);
                }}
                aria-label={isHi ? 'क्रमबद्ध करें' : 'Sort order'}
                className="w-full px-3 py-2.5 rounded-lg border border-stone-300 bg-white text-xs sm:text-sm font-semibold text-stone-700 focus:outline-none focus:ring-2 focus:ring-[#1A237E]/25 focus:border-[#1A237E]"
              >
                <option value="latest">{isHi ? 'नवीनतम पहले' : 'Latest First'}</option>
                <option value="oldest">{isHi ? 'पुरानी पहले' : 'Oldest First'}</option>
                <option value="upcoming">{isHi ? 'आगामी तिथि क्रम' : 'Upcoming Date'}</option>
              </select>
            </div>

            <div className="lg:col-span-1 flex">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                title={isHi ? 'फ़िल्टर रीसेट करें' : 'Reset filters'}
                className="w-full inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-lg border border-stone-300 bg-stone-50 hover:bg-stone-100 disabled:opacity-40 text-xs font-bold text-stone-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content + Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Articles Grid */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex items-center justify-between text-xs sm:text-sm text-stone-600">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Filter className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
                {isHi
                  ? `${data?.total ?? 0} परिणाम उपलब्ध`
                  : `${data?.total ?? 0} results found`}
              </span>
              {category !== 'all' && (
                <span className="font-bold text-[#1A237E]">
                  {isHi
                    ? getNewsCategoryMeta(category).labelHi
                    : getNewsCategoryMeta(category).labelEn}
                </span>
              )}
            </div>

            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-stone-200 bg-white overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[16/10] bg-stone-200" />
                    <div className="p-4 space-y-2.5">
                      <div className="h-4 w-24 bg-stone-200 rounded" />
                      <div className="h-5 w-full bg-stone-200 rounded" />
                      <div className="h-4 w-2/3 bg-stone-100 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {error && !loading && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-[#B91C1C]">
                {error}
              </div>
            )}

            {!loading && !error && items.length === 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center space-y-3">
                <p className="text-base font-bold text-[#1A237E]">
                  {isHi ? 'कोई समाचार या सूचना नहीं मिली' : 'No matching news or notices found'}
                </p>
                <p className="text-sm text-stone-500">
                  {isHi
                    ? 'कृपया खोज शब्द बदलें या फ़िल्टर रीसेट करके सभी अपडेट्स देखें।'
                    : 'Try adjusting your search keywords or reset filters to view all updates.'}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1A237E] text-white text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? 'सभी अपडेट्स दिखाएँ' : 'Show All Updates'}</span>
                </button>
              </div>
            )}

            {!loading && !error && items.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((post) => {
                    const meta = getNewsCategoryMeta(post.category);
                    return (
                      <article
                        key={post.id}
                        onClick={() => openArticle(post.slug)}
                        className="group cursor-pointer rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-[#E65100]/70 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                            <img
                              src={post.featuredImage}
                              alt={isHi ? post.titleHi : post.titleEn}
                              loading="lazy"
                              className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-300"
                            />
                            <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
                              <span
                                className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold shadow-xs ${meta.badgeBg} ${meta.badgeText} ${meta.badgeBorder}`}
                              >
                                {isHi ? meta.shortHi : meta.shortEn}
                              </span>
                              {post.isPinned && (
                                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#E65100] text-white text-[10px] font-bold">
                                  <Pin className="w-2.5 h-2.5" aria-hidden="true" />
                                  {isHi ? 'पिन' : 'Pin'}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="p-4 space-y-2">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-stone-500">
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-[#E65100]" aria-hidden="true" />
                                {formatNewsDate(post.publicationDate, lang)}
                              </span>
                              {post.galleryImages.length > 1 && (
                                <span className="inline-flex items-center gap-0.5 text-[#1A237E]">
                                  <Images className="w-3 h-3" aria-hidden="true" />
                                  {post.galleryImages.length}
                                </span>
                              )}
                              {post.videoUrl && (
                                <span className="inline-flex items-center gap-0.5 text-[#B91C1C]">
                                  <Video className="w-3 h-3" aria-hidden="true" />
                                </span>
                              )}
                              {post.pdfAttachments.length > 0 && (
                                <span className="inline-flex items-center gap-0.5 text-emerald-700 font-bold">
                                  <FileText className="w-3 h-3" aria-hidden="true" />
                                  PDF
                                </span>
                              )}
                            </div>

                            <h3 className={`text-base font-extrabold text-[#1A237E] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors ${isHi ? 'font-devanagari' : ''}`}>
                              {isHi ? post.titleHi : post.titleEn}
                            </h3>
                            <p className={`text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-2 ${isHi ? 'font-devanagari' : ''}`}>
                              {isHi ? post.shortDescriptionHi : post.shortDescriptionEn}
                            </p>
                          </div>
                        </div>

                        <div className="px-4 py-3 border-t border-stone-100 flex items-center justify-between text-xs">
                          <span className={`text-stone-500 truncate max-w-[68%] ${isHi ? 'font-devanagari' : ''}`}>
                            {isHi ? post.authorHi : post.authorEn}
                          </span>
                          <span className="inline-flex items-center gap-1 font-bold text-[#E65100]">
                            {isHi ? 'पढ़ें' : 'Read'}
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* Load More / Pagination */}
                {data && page < data.totalPages && (
                  <div className="text-center pt-2">
                    <button
                      type="button"
                      disabled={loadingMore}
                      onClick={() => setPage((p) => p + 1)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#1A237E] hover:bg-[#111859] text-white text-sm font-bold cursor-pointer disabled:opacity-60 transition-colors"
                    >
                      <span>
                        {loadingMore
                          ? isHi
                            ? 'लोड हो रहा है...'
                            : 'Loading...'
                          : isHi
                            ? `और समाचार लोड करें (${items.length} / ${data.total})`
                            : `Load More (${items.length} / ${data.total})`}
                      </span>
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right Sidebar: Upcoming Events Timeline */}
          <aside className="lg:col-span-3 space-y-5">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#1A237E] border-b border-stone-100 pb-3">
                <Calendar className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {isHi ? 'आगामी कार्यक्रम' : 'Upcoming Events'}
                </span>
              </div>
              {data && data.upcomingEvents.length > 0 ? (
                <div className="space-y-3">
                  {data.upcomingEvents.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => openArticle(ev.slug)}
                      className="w-full text-left group p-3 rounded-xl bg-stone-50 border border-stone-200 hover:border-[#E65100] hover:bg-[#FFF8F0] transition-colors cursor-pointer space-y-1"
                    >
                      <span className="inline-block text-[11px] font-bold text-[#E65100]">
                        {formatNewsDate(ev.eventDate || ev.publicationDate, lang)}
                      </span>
                      <p className={`text-xs font-bold text-[#1A237E] group-hover:text-[#E65100] leading-snug line-clamp-2 ${isHi ? 'font-devanagari' : ''}`}>
                        {isHi ? ev.titleHi : ev.titleEn}
                      </p>
                      {(ev.locationHi || ev.locationEn) && (
                        <p className="text-[11px] text-stone-500 truncate">
                          {isHi ? ev.locationHi : ev.locationEn}
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-500">
                  {isHi
                    ? 'वर्तमान में कोई आगामी कार्यक्रम सूचीबद्ध नहीं है।'
                    : 'No upcoming events scheduled right now.'}
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-[#1A237E] text-white p-5 space-y-3">
              <h3 className={`text-sm font-extrabold text-[#FFE082] ${isHi ? 'font-devanagari' : ''}`}>
                {isHi ? 'प्रेस विज्ञप्ति एवं दस्तावेज़' : 'Press Releases & Docs'}
              </h3>
              <p className={`text-xs text-white/85 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {isHi
                  ? 'आधिकारिक प्रेस नोट्स, घोषणाएँ एवं PDF दस्तावेज़ सीधे यहाँ देखें।'
                  : 'Access official press notes, declarations, and downloadable PDFs.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('press-releases');
                  setPage(1);
                }}
                className="w-full py-2 px-3 rounded-lg bg-[#E65100] hover:bg-[#BF360C] text-white text-xs font-bold cursor-pointer transition-colors"
              >
                {isHi ? 'प्रेस विज्ञप्तियाँ देखें' : 'View Press Releases'}
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
