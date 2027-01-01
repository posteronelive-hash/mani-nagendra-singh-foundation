import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Images,
  MapPin,
  Megaphone,
  Pin,
  Printer,
  Share2,
  User,
  Video,
} from 'lucide-react';
import {
  formatFileSize,
  formatNewsDate,
  getNewsArticleHash,
  getNewsCategoryMeta,
  resolveVideoEmbed,
  type NewsDetailResponse,
  type NewsPost,
} from '../types/news';
import { fetchNewsArticle } from '../utils/newsApi';
import { navigateToHash } from '../utils/routes';
import { shareEventWithImage } from '../utils/shareWithImage';
import { PhotoLightbox, type LightboxPhoto } from './PhotoLightbox';

interface NewsArticleDetailProps {
  slug: string;
  lang: 'en' | 'hi';
}

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|!![^!]+!!|@@[^@]+@@|==[^=]+==)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-extrabold text-[#1A237E]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('!!') && part.endsWith('!!') && part.length > 4) {
      return (
        <strong key={i} className="font-extrabold text-[#B91C1C]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('@@') && part.endsWith('@@') && part.length > 4) {
      return (
        <strong key={i} className="font-extrabold text-[#E65100]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <mark
          key={i}
          className="inline-block px-2 py-0.5 rounded-md bg-amber-100 border border-amber-300 font-extrabold text-[#1A237E]"
        >
          {part.slice(2, -2)}
        </mark>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function ArticleBody({ content, isHi }: { content: string; isHi: boolean }) {
  const blocks = content.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className={`space-y-4 text-base sm:text-[17px] text-stone-800 leading-8 ${isHi ? 'font-devanagari' : ''}`}>
      {blocks.map((block, idx) => {
        if (block.startsWith('## ')) {
          return (
            <h2
              key={idx}
              className="text-xl sm:text-2xl font-extrabold text-[#1A237E] pt-3 border-b border-stone-200 pb-1.5"
            >
              {block.slice(3).trim()}
            </h2>
          );
        }
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.every((l) => l.startsWith('- ') || l.startsWith('• '))) {
          return (
            <ul key={idx} className="list-disc pl-6 space-y-2 text-stone-800">
              {lines.map((l, li) => (
                <li key={li}>{renderInlineBold(l.replace(/^[-•]\s+/, ''))}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={idx} className="whitespace-pre-line">
            {renderInlineBold(block)}
          </p>
        );
      })}
    </div>
  );
}

export function NewsArticleDetail({ slug, lang }: NewsArticleDetailProps) {
  const isHi = lang === 'hi';
  const [data, setData] = useState<NewsDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    photos: LightboxPhoto[];
    index: number;
  } | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchNewsArticle(slug)
      .then((res) => {
        if (!active) return;
        setData(res);
        // Dynamically update SEO title & description for this article
        document.title = `${isHi ? res.post.titleHi : res.post.titleEn} | Mani Nagendra Singh Foundation`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute(
            'content',
            isHi ? res.post.shortDescriptionHi : res.post.shortDescriptionEn
          );
        }
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Article not found');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug, isHi]);

  const handleShareWhatsApp = async (post: NewsPost) => {
    setSharing(true);
    try {
      const shareText = isHi
        ? `${post.titleHi}\n\n${post.shortDescriptionHi}\n\n— मणिनागेंद्र सिंह फाउंडेशन`
        : `${post.titleEn}\n\n${post.shortDescriptionEn}\n\n— Mani Nagendra Singh Foundation`;
      await shareEventWithImage({
        title: isHi ? post.titleHi : post.titleEn,
        text: shareText,
        imageUrl: post.featuredImage,
        fileName: `${post.slug}.jpg`,
        pageHash: getNewsArticleHash(post.slug),
      });
    } finally {
      setSharing(false);
    }
  };

  const getCanonicalArticleUrl = (post: NewsPost) => {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://maninagendrasinghfoundation.in';
    return `${origin}/news/${encodeURIComponent(post.slug)}`;
  };

  const handleCopyLink = async (post: NewsPost) => {
    const url = `${window.location.origin}/#news/${encodeURIComponent(post.slug)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  if (loading) {
    return (
      <section className="py-12 lg:py-16 bg-[#FAFAFA] min-h-[60vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 animate-pulse">
          <div className="h-6 w-48 bg-stone-200 rounded" />
          <div className="h-10 w-full bg-stone-200 rounded" />
          <div className="aspect-[16/9] w-full bg-stone-200 rounded-2xl" />
          <div className="space-y-3">
            <div className="h-4 w-full bg-stone-200 rounded" />
            <div className="h-4 w-5/6 bg-stone-200 rounded" />
            <div className="h-4 w-4/5 bg-stone-200 rounded" />
          </div>
        </div>
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className="py-16 lg:py-24 bg-[#FAFAFA] min-h-[60vh]">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-4">
          <h1 className="text-2xl font-extrabold text-[#1A237E]">
            {isHi ? 'लेख नहीं मिला' : 'Article Not Found'}
          </h1>
          <p className="text-stone-600 text-sm">
            {isHi
              ? 'यह समाचार या सूचना उपलब्ध नहीं है अथवा हटा दी गई है।'
              : 'This news article or notice is unavailable or may have been removed.'}
          </p>
          <button
            type="button"
            onClick={() => navigateToHash('#news')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1A237E] text-white text-sm font-bold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isHi ? 'समाचार एवं सूचना केंद्र पर लौटें' : 'Back to News & Notice Center'}</span>
          </button>
        </div>
      </section>
    );
  }

  const { post, related } = data;
  const meta = getNewsCategoryMeta(post.category);
  const allPhotos = Array.from(new Set([post.featuredImage, ...(post.galleryImages || [])].filter(Boolean)));
  const videoEmbed = resolveVideoEmbed(post.videoUrl);
  const canonicalUrl = getCanonicalArticleUrl(post);

  const openLightbox = (idx: number) => {
    setLightboxState({
      photos: allPhotos.map((src, i) => ({
        src,
        caption: `${isHi ? post.titleHi : post.titleEn} (${i + 1}/${allPhotos.length})`,
        subCaption: formatNewsDate(post.publicationDate, lang),
        downloadName: `${post.slug}-${String(i + 1).padStart(2, '0')}.jpg`,
      })),
      index: idx,
    });
  };

  return (
    <article className="py-10 lg:py-14 bg-[#FAFAFA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateToHash('#news')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1A237E] hover:text-[#E65100] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className={isHi ? 'font-devanagari' : ''}>
              {isHi ? 'सभी समाचार एवं सूचनाएँ' : 'All News & Notices'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 bg-white hover:border-[#1A237E] text-xs font-semibold text-stone-700 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isHi ? 'प्रिंट / PDF सेव' : 'Print / Save PDF'}</span>
          </button>
        </div>

        {/* Article Card Container */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10 space-y-6">
            {/* Status & Category Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full border text-xs font-bold ${meta.badgeBg} ${meta.badgeText} ${meta.badgeBorder}`}
              >
                {isHi ? meta.labelHi : meta.labelEn}
              </span>
              {post.isPinned && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E65100] text-white text-xs font-bold">
                  <Pin className="w-3 h-3" aria-hidden="true" />
                  {isHi ? 'पिन की गई' : 'Pinned'}
                </span>
              )}
              {post.isImportant && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFB300] text-[#1A237E] text-xs font-bold">
                  <Megaphone className="w-3 h-3" aria-hidden="true" />
                  {isHi ? 'महत्वपूर्ण' : 'Important'}
                </span>
              )}
            </div>

            {/* Title */}
            <h1
              className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] leading-tight tracking-tight ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {isHi ? post.titleHi : post.titleEn}
            </h1>

            {/* Meta Bar */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-3.5 border-y border-stone-200 text-xs sm:text-sm text-stone-600">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Calendar className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
                <span>
                  {isHi ? 'प्रकाशन:' : 'Published:'} {formatNewsDate(post.publicationDate, lang)}
                </span>
              </span>
              {post.eventDate && post.eventDate !== post.publicationDate && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1A237E]">
                  <Calendar className="w-4 h-4 text-[#1A237E]" aria-hidden="true" />
                  <span>
                    {isHi ? 'कार्यक्रम तिथि:' : 'Event Date:'} {formatNewsDate(post.eventDate, lang)}
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-stone-500" aria-hidden="true" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {isHi ? post.authorHi : post.authorEn}
                </span>
              </span>
              {(post.locationHi || post.locationEn) && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
                  <span className={isHi ? 'font-devanagari' : ''}>
                    {isHi ? post.locationHi || post.locationEn : post.locationEn || post.locationHi}
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-stone-500 tabular-nums">
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>
                  {post.viewCount} {isHi ? 'बार देखा गया' : 'views'}
                </span>
              </span>
            </div>

            {/* Lead Summary */}
            {(post.shortDescriptionHi || post.shortDescriptionEn) && (
              <p
                className={`text-base sm:text-lg font-medium text-stone-700 leading-relaxed bg-[#F8F9FC] border-l-4 border-[#E65100] pl-4 pr-3 py-3 rounded-r-lg ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {isHi ? post.shortDescriptionHi : post.shortDescriptionEn}
              </p>
            )}

            {/* Featured Image (opens full-screen zoomable PhotoLightbox) */}
            {post.featuredImage && (
              <button
                type="button"
                onClick={() => openLightbox(0)}
                className="group block w-full relative aspect-[16/10] rounded-xl overflow-hidden border border-stone-200 bg-stone-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
              >
                <img
                  src={post.featuredImage}
                  alt={isHi ? post.titleHi : post.titleEn}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 text-white text-xs font-bold backdrop-blur-xs">
                  <Images className="w-3.5 h-3.5" aria-hidden="true" />
                  {allPhotos.length > 1
                    ? isHi
                      ? `सभी ${allPhotos.length} फ़ोटो देखें`
                      : `View all ${allPhotos.length} photos`
                    : isHi
                      ? 'बड़ा देखें / ज़ूम करें'
                      : 'Enlarge / Zoom'}
                </span>
              </button>
            )}

            {/* Full Article Content */}
            <ArticleBody
              content={isHi ? post.contentHi || post.contentEn : post.contentEn || post.contentHi}
              isHi={isHi}
            />

            {/* Embedded Video */}
            {videoEmbed && (
              <div className="pt-4 border-t border-stone-200 space-y-3">
                <h2 className={`inline-flex items-center gap-2 text-lg font-extrabold text-[#1A237E] ${isHi ? 'font-devanagari' : ''}`}>
                  <Video className="w-5 h-5 text-[#B91C1C]" aria-hidden="true" />
                  {isHi ? 'वीडियो झलक / रिकॉर्डिंग' : 'Video Coverage'}
                </h2>
                {videoEmbed.kind === 'iframe' ? (
                  <div className="aspect-video rounded-xl overflow-hidden border border-stone-200 bg-black">
                    <iframe
                      src={videoEmbed.src}
                      title={isHi ? post.titleHi : post.titleEn}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                  </div>
                ) : videoEmbed.kind === 'video' ? (
                  <video
                    src={videoEmbed.src}
                    controls
                    className="w-full rounded-xl border border-stone-200 bg-black max-h-[520px]"
                  />
                ) : (
                  <a
                    href={videoEmbed.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1877F2] text-white text-sm font-bold hover:bg-[#145DBF]"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>{isHi ? 'वीडियो देखें' : 'Watch Video'}</span>
                  </a>
                )}
              </div>
            )}

            {/* Photo Gallery Grid */}
            {allPhotos.length > 1 && (
              <div className="pt-4 border-t border-stone-200 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className={`inline-flex items-center gap-2 text-lg font-extrabold text-[#1A237E] ${isHi ? 'font-devanagari' : ''}`}>
                    <Images className="w-5 h-5 text-[#E65100]" aria-hidden="true" />
                    {isHi ? `फ़ोटो गैलरी (${allPhotos.length})` : `Photo Gallery (${allPhotos.length})`}
                  </h2>
                  <span className="text-xs text-stone-500">
                    {isHi ? 'ज़ूम व स्वाइप हेतु क्लिक करें' : 'Click to zoom & swipe'}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {allPhotos.map((src, idx) => (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => openLightbox(idx)}
                      className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-stone-200 bg-stone-100 hover:border-[#E65100] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                    >
                      <img
                        src={src}
                        alt={`${isHi ? post.titleHi : post.titleEn} - ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.05] transition-transform duration-200"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PDF Attachments */}
            {post.pdfAttachments && post.pdfAttachments.length > 0 && (
              <div className="pt-4 border-t border-stone-200 space-y-3">
                <h2 className={`inline-flex items-center gap-2 text-lg font-extrabold text-[#1A237E] ${isHi ? 'font-devanagari' : ''}`}>
                  <FileText className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  {isHi ? 'आधिकारिक दस्तावेज़ एवं PDF प्रेस विज्ञप्ति' : 'Official Documents & PDF Press Notes'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {post.pdfAttachments.map((att) => (
                    <a
                      key={att.id}
                      href={att.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-50 hover:border-emerald-400 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileText className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-stone-900 truncate">{att.name}</p>
                          <p className="text-[11px] text-stone-600">
                            PDF {att.sizeBytes ? `· ${formatFileSize(att.sizeBytes)}` : ''}
                          </p>
                        </div>
                      </div>
                      <Download className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-3">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-xs font-semibold text-stone-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Social Sharing Bar */}
            <div className="print:hidden pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <span className={`inline-flex items-center gap-1.5 text-sm font-bold text-[#1A237E] ${isHi ? 'font-devanagari' : ''}`}>
                <Share2 className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
                {isHi ? 'इस समाचार को शेयर करें:' : 'Share this article:'}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={sharing}
                  onClick={() => void handleShareWhatsApp(post)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] hover:bg-[#1FB858] text-white text-xs font-bold cursor-pointer transition-colors disabled:opacity-60"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{sharing ? (isHi ? 'तैयार हो रहा...' : 'Preparing...') : 'WhatsApp'}</span>
                </button>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(canonicalUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1877F2] hover:bg-[#145DBF] text-white text-xs font-bold transition-colors"
                >
                  <span>Facebook</span>
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    isHi ? post.titleHi : post.titleEn
                  )}&url=${encodeURIComponent(canonicalUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-colors"
                >
                  <span>X / Twitter</span>
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyLink(post)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 bg-white hover:border-[#1A237E] text-stone-800 text-xs font-bold cursor-pointer transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? (isHi ? 'कॉपी हो गया' : 'Copied!') : isHi ? 'लिंक कॉपी' : 'Copy Link'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="print:hidden space-y-4">
            <h2 className={`text-xl font-extrabold text-[#1A237E] ${isHi ? 'font-devanagari' : ''}`}>
              {isHi ? 'संबंधित समाचार एवं सूचनाएँ' : 'Related News & Notices'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => {
                const rMeta = getNewsCategoryMeta(item.category);
                return (
                  <article
                    key={item.id}
                    onClick={() => navigateToHash(getNewsArticleHash(item.slug))}
                    className="group cursor-pointer rounded-xl border border-stone-200 bg-white overflow-hidden hover:border-[#E65100] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-stone-100 overflow-hidden">
                        <img
                          src={item.featuredImage}
                          alt={isHi ? item.titleHi : item.titleEn}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-200"
                        />
                      </div>
                      <div className="p-3.5 space-y-1.5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-bold ${rMeta.badgeBg} ${rMeta.badgeText} ${rMeta.badgeBorder}`}
                        >
                          {isHi ? rMeta.shortHi : rMeta.shortEn}
                        </span>
                        <h3 className={`text-sm font-bold text-[#1A237E] line-clamp-2 group-hover:text-[#E65100] ${isHi ? 'font-devanagari' : ''}`}>
                          {isHi ? item.titleHi : item.titleEn}
                        </h3>
                      </div>
                    </div>
                    <div className="px-3.5 pb-3 flex items-center justify-between text-[11px] text-stone-500">
                      <span>{formatNewsDate(item.publicationDate, lang)}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E65100]" aria-hidden="true" />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {lightboxState && (
        <PhotoLightbox
          photos={lightboxState.photos}
          index={lightboxState.index}
          lang={lang}
          onChangeIndex={(nextIdx) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
          }
          onClose={() => setLightboxState(null)}
        />
      )}
    </article>
  );
}
