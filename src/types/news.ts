export type NewsCategoryId =
  | 'important-notices'
  | 'latest-news'
  | 'sports'
  | 'social-events'
  | 'awards'
  | 'press-releases'
  | 'achievements'
  | 'upcoming-events';

export type NewsPostStatus = 'draft' | 'published' | 'scheduled' | 'archived';

export type NewsSortOption = 'latest' | 'oldest' | 'upcoming';

export interface NewsPdfAttachment {
  id: string;
  name: string;
  url: string;
  sizeBytes?: number;
}

export interface NewsPost {
  id: string;
  slug: string;
  titleHi: string;
  titleEn: string;
  category: NewsCategoryId;
  shortDescriptionHi: string;
  shortDescriptionEn: string;
  contentHi: string;
  contentEn: string;
  featuredImage: string;
  galleryImages: string[];
  videoUrl?: string;
  pdfAttachments: NewsPdfAttachment[];
  authorHi: string;
  authorEn: string;
  locationHi?: string;
  locationEn?: string;
  publicationDate: string; // YYYY-MM-DD
  eventDate?: string; // YYYY-MM-DD (used for upcoming events & event archives)
  scheduledAt?: string; // ISO datetime string for scheduled publication
  status: NewsPostStatus;
  isPinned: boolean;
  isFeatured: boolean;
  isImportant: boolean;
  tags: string[];
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface NewsCategoryMeta {
  id: NewsCategoryId;
  labelHi: string;
  labelEn: string;
  shortHi: string;
  shortEn: string;
  descHi: string;
  descEn: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  accentHex: string;
}

export const NEWS_CATEGORIES: NewsCategoryMeta[] = [
  {
    id: 'important-notices',
    labelHi: 'महत्वपूर्ण सूचनाएँ',
    labelEn: 'Important Notices',
    shortHi: 'सूचनाएँ',
    shortEn: 'Notices',
    descHi: 'संस्थान की घोषणाएँ, आमंत्रण एवं आवश्यक सूचनाएँ।',
    descEn: 'Official announcements, invitations, and essential notices.',
    badgeBg: 'bg-red-50',
    badgeText: 'text-[#B91C1C]',
    badgeBorder: 'border-red-200',
    accentHex: '#B91C1C',
  },
  {
    id: 'latest-news',
    labelHi: 'ताज़ा समाचार',
    labelEn: 'Latest News',
    shortHi: 'समाचार',
    shortEn: 'News',
    descHi: 'संस्थान एवं क्षेत्र की गतिविधियों से संबंधित नवीनतम समाचार।',
    descEn: 'Latest news from Foundation activities and the region.',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-[#1A237E]',
    badgeBorder: 'border-indigo-200',
    accentHex: '#1A237E',
  },
  {
    id: 'sports',
    labelHi: 'खेल गतिविधियाँ',
    labelEn: 'Sports Activities',
    shortHi: 'खेल',
    shortEn: 'Sports',
    descHi: 'खेल प्रतियोगिताएँ, विधायक कप, टूर्नामेंट और खिलाड़ियों की उपलब्धियाँ।',
    descEn: 'Competitions, Vidhayak Cup, tournaments, and athlete highlights.',
    badgeBg: 'bg-orange-50',
    badgeText: 'text-[#C2410C]',
    badgeBorder: 'border-orange-200',
    accentHex: '#E65100',
  },
  {
    id: 'social-events',
    labelHi: 'सामाजिक कार्यक्रम',
    labelEn: 'Social Events',
    shortHi: 'सामाजिक',
    shortEn: 'Social',
    descHi: 'सामाजिक सेवा, जनकल्याण, स्वास्थ्य शिविर एवं सामुदायिक आयोजन।',
    descEn: 'Community service, welfare drives, medical camps, and social gatherings.',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-[#166534]',
    badgeBorder: 'border-emerald-200',
    accentHex: '#2E7D32',
  },
  {
    id: 'awards',
    labelHi: 'सम्मान समारोह',
    labelEn: 'Award & Felicitation',
    shortHi: 'सम्मान',
    shortEn: 'Awards',
    descHi: 'प्रतिभाओं, अतिथियों एवं विशिष्ट व्यक्तियों के सम्मान कार्यक्रम।',
    descEn: 'Felicitation of talents, dignitaries, coaches, and achievers.',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-[#92400E]',
    badgeBorder: 'border-amber-200',
    accentHex: '#D97706',
  },
  {
    id: 'press-releases',
    labelHi: 'प्रेस विज्ञप्ति',
    labelEn: 'Press Releases',
    shortHi: 'प्रेस नोट',
    shortEn: 'Press',
    descHi: 'आधिकारिक प्रेस नोट, वक्तव्य और मीडिया अपडेट।',
    descEn: 'Official press notes, statements, and media dispatches.',
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-800',
    badgeBorder: 'border-slate-300',
    accentHex: '#334155',
  },
  {
    id: 'achievements',
    labelHi: 'संस्थान की उपलब्धियाँ',
    labelEn: 'Achievements',
    shortHi: 'उपलब्धियाँ',
    shortEn: 'Achievements',
    descHi: 'फाउंडेशन की प्रमुख सफलताएँ, मील के पत्थर एवं विशेष उपलब्धियाँ।',
    descEn: 'Key milestones, recognitions, and institutional accomplishments.',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-[#1E3A8A]',
    badgeBorder: 'border-blue-200',
    accentHex: '#1D4ED8',
  },
  {
    id: 'upcoming-events',
    labelHi: 'आगामी कार्यक्रम',
    labelEn: 'Upcoming Events',
    shortHi: 'आगामी',
    shortEn: 'Upcoming',
    descHi: 'भविष्य में आयोजित होने वाले कार्यक्रमों, शिविरों व खेलों की जानकारी।',
    descEn: 'Schedules and announcements for upcoming camps, sports, and events.',
    badgeBg: 'bg-purple-50',
    badgeText: 'text-[#6B21A8]',
    badgeBorder: 'border-purple-200',
    accentHex: '#7E22CE',
  },
];

export const NEWS_CATEGORY_MAP: Record<NewsCategoryId, NewsCategoryMeta> = NEWS_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<NewsCategoryId, NewsCategoryMeta>
);

export function getNewsCategoryMeta(category: NewsCategoryId): NewsCategoryMeta {
  return NEWS_CATEGORY_MAP[category] || NEWS_CATEGORIES[1];
}

export interface NewsListResponse {
  items: NewsPost[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categoryCounts: Record<string, number>;
  pinnedNotices: NewsPost[];
  featuredPost: NewsPost | null;
  upcomingEvents: NewsPost[];
}

export interface NewsDetailResponse {
  post: NewsPost;
  related: NewsPost[];
}

export interface NewsAdminListResponse {
  items: NewsPost[];
  counts: {
    all: number;
    published: number;
    draft: number;
    scheduled: number;
    archived: number;
    pinned: number;
  };
}

export interface NewsUploadResult {
  filename: string;
  url: string;
  kind: 'image' | 'pdf';
  mimeType: string;
  sizeBytes: number;
  uploadedAt: string;
}

const HINDI_MONTHS = [
  'जनवरी',
  'फ़रवरी',
  'मार्च',
  'अप्रैल',
  'मई',
  'जून',
  'जुलाई',
  'अगस्त',
  'सितंबर',
  'अक्टूबर',
  'नवंबर',
  'दिसंबर',
];

const ENGLISH_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function formatNewsDate(dateStr: string | undefined, lang: 'hi' | 'en'): string {
  if (!dateStr) return '';
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return dateStr;
  const year = Number(match[1]);
  const monthIdx = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (!year || monthIdx < 0 || monthIdx > 11 || !day) return dateStr;
  return lang === 'hi'
    ? `${day} ${HINDI_MONTHS[monthIdx]} ${year}`
    : `${day} ${ENGLISH_MONTHS[monthIdx]} ${year}`;
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function slugifyNewsTitle(input: string): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]+/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 72);
  return cleaned;
}

/**
 * Resolves a safe embed URL for videos (YouTube, direct MP4, or canonical Facebook video URL).
 * Never embeds raw facebook.com/share/... URLs inside iframes per project guidelines.
 */
export function resolveVideoEmbed(
  rawUrl?: string
): { kind: 'iframe' | 'video' | 'link'; src: string } | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!/^https?:\/\//i.test(trimmed) && !trimmed.startsWith('/')) return null;

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { kind: 'video', src: trimmed };
  }

  try {
    const u = new URL(trimmed);
    const host = u.hostname.toLowerCase();

    // YouTube watch / short / embed
    if (host.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${v}` };
      }
      const embedMatch = u.pathname.match(/\/embed\/([a-zA-Z0-9_-]{6,20})/);
      if (embedMatch) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${embedMatch[1]}` };
      }
      const shortsMatch = u.pathname.match(/\/shorts\/([a-zA-Z0-9_-]{6,20})/);
      if (shortsMatch) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${shortsMatch[1]}` };
      }
    }
    if (host === 'youtu.be') {
      const id = u.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        return { kind: 'iframe', src: `https://www.youtube.com/embed/${id}` };
      }
    }

    // Facebook canonical video URL only (never facebook.com/share/...)
    if (host.includes('facebook.com')) {
      if (/\/share\//i.test(u.pathname)) {
        return { kind: 'link', src: trimmed };
      }
      if (/\/videos\/\d+/i.test(u.pathname) || /\/watch\/?/i.test(u.pathname)) {
        return {
          kind: 'iframe',
          src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(trimmed)}&show_text=false`,
        };
      }
    }

    return { kind: 'link', src: trimmed };
  } catch {
    return null;
  }
}

export function getNewsArticleHash(slug: string): string {
  return `#news/${encodeURIComponent(slug)}`;
}
