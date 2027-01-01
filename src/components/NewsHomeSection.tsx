import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  FileText,
  Images,
  Megaphone,
  Newspaper,
  Pin,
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

interface NewsHomeSectionProps {
  lang: 'en' | 'hi';
  onOpenCategory?: (category: NewsCategoryId | 'all') => void;
}

export function NewsHomeSection({ lang, onOpenCategory }: NewsHomeSectionProps) {
  const isHi = lang === 'hi';
  const [data, setData] = useState<NewsListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchPublicNews({ limit: 6, sort: 'latest' })
      .then((res) => {
        if (!active) return;
        setData(res);
        setError(null);
      })
      .catch(() => {
        if (!active) return;
        setError(
          isHi
            ? 'समाचार लोड करने में समस्या आ रही है।'
            : 'Unable to load latest news right now.'
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isHi]);

  const openArticle = (slug: string) => {
    navigateToHash(getNewsArticleHash(slug));
  };

  const openAllNews = (category: NewsCategoryId | 'all' = 'all') => {
    if (onOpenCategory) {
      onOpenCategory(category);
    }
    navigateToHash('#news');
  };

  const featured: NewsPost | null = data?.featuredPost || null;
  const gridPosts: NewsPost[] = (data?.items || [])
    .filter((p) => !featured || p.id !== featured.id)
    .slice(0, 6);

  return (
    <section
      id="news-home"
      className="py-12 lg:py-16 bg-gradient-to-b from-white via-[#F6F7FB] to-[#FAFAFA] border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-[#1A237E]/15">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A237E] text-[#FFE082] text-xs font-bold tracking-wide mb-2.5">
              <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
              <span className={isHi ? 'font-devanagari' : ''}>
                {isHi
                  ? 'आधिकारिक डिजिटल न्यूज़ पोर्टल'
                  : 'Official Digital News & Notice Portal'}
              </span>
            </div>
            <h2
              className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] tracking-tight ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {isHi
                ? 'समाचार एवं सूचना केंद्र'
                : 'News & Notice Center'}
            </h2>
            <p className={`mt-1.5 text-sm sm:text-base text-stone-600 max-w-2xl ${isHi ? 'font-devanagari' : ''}`}>
              {isHi
                ? 'मणिनागेंद्र सिंह फाउंडेशन की महत्वपूर्ण घोषणाएँ, ताज़ा समाचार, खेल गतिविधियाँ, प्रेस विज्ञप्तियाँ एवं आगामी कार्यक्रम — एक ही स्थान पर।'
                : 'Official announcements, latest news, sports updates, press releases, and upcoming programs from Mani Nagendra Singh Foundation.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openAllNews('all')}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E65100] hover:bg-[#BF360C] text-white text-sm font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className={isHi ? 'font-devanagari' : ''}>
              {isHi ? 'सभी समाचार एवं सूचनाएँ देखें' : 'View All News & Notices'}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Category Quick Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {NEWS_CATEGORIES.map((cat) => {
            const count = data?.categoryCounts?.[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => openAllNews(cat.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold transition-colors cursor-pointer hover:border-[#E65100] hover:bg-white ${cat.badgeBg} ${cat.badgeText} ${cat.badgeBorder}`}
              >
                <span className={isHi ? 'font-devanagari' : ''}>
                  {isHi ? cat.labelHi : cat.labelEn}
                </span>
                {count > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-white/80 text-[10px] font-mono tabular-nums">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] bg-stone-200" />
                <div className="p-4 space-y-2.5">
                  <div className="h-4 w-24 bg-stone-200 rounded" />
                  <div className="h-5 w-full bg-stone-200 rounded" />
                  <div className="h-4 w-3/4 bg-stone-100 rounded" />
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

        {!loading && !error && data && (
          <>
            {/* Featured / Pinned Notice Spotlight */}
            {featured && (
              <article
                onClick={() => openArticle(featured.slug)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-[#1A237E] text-white shadow-lg border-2 border-[#FFB300]/70 grid grid-cols-1 lg:grid-cols-12 hover:border-[#E65100] transition-all"
              >
                <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[270px] overflow-hidden bg-stone-900">
                  <img
                    src={featured.featuredImage}
                    alt={isHi ? featured.titleHi : featured.titleEn}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {featured.isPinned && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E65100] text-white text-[11px] font-extrabold shadow">
                        <Pin className="w-3 h-3" aria-hidden="true" />
                        {isHi ? 'पिन की गई सूचना' : 'Pinned'}
                      </span>
                    )}
                    {featured.isImportant && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFB300] text-[#1A237E] text-[11px] font-extrabold shadow">
                        <Megaphone className="w-3 h-3" aria-hidden="true" />
                        {isHi ? 'महत्वपूर्ण' : 'Important'}
                      </span>
                    )}
                  </div>
                </div>
                <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-white/15 border border-white/25 text-[#FFE082] font-bold">
                        {isHi
                          ? getNewsCategoryMeta(featured.category).labelHi
                          : getNewsCategoryMeta(featured.category).labelEn}
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/80 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#FFB300]" aria-hidden="true" />
                        {formatNewsDate(featured.publicationDate, lang)}
                      </span>
                    </div>
                    <h3
                      className={`text-xl sm:text-2xl font-extrabold text-white leading-snug group-hover:text-[#FFE082] transition-colors ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? featured.titleHi : featured.titleEn}
                    </h3>
                    <p
                      className={`text-sm text-white/85 leading-relaxed line-clamp-3 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? featured.shortDescriptionHi : featured.shortDescriptionEn}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/15">
                    <span className={`text-xs text-white/75 ${isHi ? 'font-devanagari' : ''}`}>
                      {isHi ? featured.authorHi : featured.authorEn}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFB300] group-hover:translate-x-0.5 transition-transform">
                      <span>{isHi ? 'पूरी खबर पढ़ें' : 'Read Full Article'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            )}

            {/* Latest 4-6 Posts Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {gridPosts.map((post) => {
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
                            {isHi ? meta.labelHi : meta.labelEn}
                          </span>
                          {post.isPinned && (
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#E65100] text-white text-[10px] font-bold">
                              <Pin className="w-2.5 h-2.5" aria-hidden="true" />
                              {isHi ? 'पिन' : 'Pin'}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-stone-500 font-semibold">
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
                              {isHi ? 'वीडियो' : 'Video'}
                            </span>
                          )}
                          {post.pdfAttachments.length > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-emerald-700">
                              <FileText className="w-3 h-3" aria-hidden="true" />
                              PDF
                            </span>
                          )}
                        </div>

                        <h3
                          className={`text-base font-extrabold text-[#1A237E] leading-snug line-clamp-2 group-hover:text-[#E65100] transition-colors ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {isHi ? post.titleHi : post.titleEn}
                        </h3>
                        <p
                          className={`text-xs sm:text-sm text-stone-600 leading-relaxed line-clamp-2 ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {isHi ? post.shortDescriptionHi : post.shortDescriptionEn}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 py-3 border-t border-stone-100 flex items-center justify-between text-xs">
                      <span className={`text-stone-500 truncate max-w-[65%] ${isHi ? 'font-devanagari' : ''}`}>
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

            {/* Bottom Action CTA */}
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => openAllNews('all')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1A237E] hover:bg-[#111859] text-white text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                <Newspaper className="w-4 h-4 text-[#FFB300]" aria-hidden="true" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {isHi
                    ? `सभी समाचार एवं सूचनाएँ देखें (${data.categoryCounts.all ?? data.total})`
                    : `View All News & Notices (${data.categoryCounts.all ?? data.total})`}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
