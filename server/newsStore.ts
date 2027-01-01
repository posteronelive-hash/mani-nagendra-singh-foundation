import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  NEWS_CATEGORIES,
  slugifyNewsTitle,
  type NewsAdminListResponse,
  type NewsCategoryId,
  type NewsDetailResponse,
  type NewsListResponse,
  type NewsPdfAttachment,
  type NewsPost,
  type NewsPostStatus,
  type NewsSortOption,
  type NewsUploadResult,
} from '../src/types/news.ts';
import { getCmsDataDir, getCmsUploadsDir } from './cmsStore.ts';
import { INITIAL_NEWS_SEED } from './newsSeed.ts';

const VALID_CATEGORIES = new Set<NewsCategoryId>(NEWS_CATEGORIES.map((c) => c.id));
const VALID_STATUSES = new Set<NewsPostStatus>(['draft', 'published', 'scheduled', 'archived']);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_PDF_BYTES = 15 * 1024 * 1024;

function getNewsDbFile(): string {
  return path.join(getCmsDataDir(), 'news-posts.json');
}

function cleanStr(val: unknown, maxLen = 1000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function cleanOptStr(val: unknown, maxLen = 1000): string | undefined {
  const s = cleanStr(val, maxLen);
  return s.length > 0 ? s : undefined;
}

function cleanSafeUrl(val: unknown, maxLen = 800): string | undefined {
  const s = cleanOptStr(val, maxLen);
  if (!s) return undefined;
  if (/^(https?:\/\/|\/)/i.test(s)) return s;
  return undefined;
}

function cleanDateStr(val: unknown, fallback = ''): string {
  const s = cleanStr(val, 20);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  return fallback;
}

function sanitizePdfAttachments(raw: unknown): NewsPdfAttachment[] {
  if (!Array.isArray(raw)) return [];
  const out: NewsPdfAttachment[] = [];
  for (let i = 0; i < Math.min(raw.length, 10); i++) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const url = cleanSafeUrl(obj.url, 800);
    if (!url) continue;
    out.push({
      id: cleanStr(obj.id, 60) || `pdf-${Date.now()}-${i}`,
      name: cleanStr(obj.name, 180) || `document-${i + 1}.pdf`,
      url,
      sizeBytes:
        typeof obj.sizeBytes === 'number' && Number.isFinite(obj.sizeBytes) && obj.sizeBytes > 0
          ? Math.round(obj.sizeBytes)
          : undefined,
    });
  }
  return out;
}

function writeNewsDb(posts: NewsPost[], seededIds?: string[]): void {
  const dbFile = getNewsDbFile();
  fs.mkdirSync(path.dirname(dbFile), { recursive: true });
  const ids = seededIds ?? getExistingSeededIds();
  const tmpFile = `${dbFile}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(
    tmpFile,
    JSON.stringify({ version: 2, updatedAt: new Date().toISOString(), seededIds: ids, posts }, null, 2),
    'utf8'
  );
  fs.renameSync(tmpFile, dbFile);
}

function getExistingSeededIds(): string[] {
  const dbFile = getNewsDbFile();
  try {
    if (!fs.existsSync(dbFile)) return INITIAL_NEWS_SEED.map((p) => p.id);
    const raw = JSON.parse(fs.readFileSync(dbFile, 'utf8')) as {
      seededIds?: unknown;
      posts?: unknown;
    };
    if (Array.isArray(raw?.seededIds)) {
      return raw.seededIds.filter((id): id is string => typeof id === 'string');
    }
    const existingPostIds = Array.isArray(raw?.posts)
      ? (raw.posts as NewsPost[]).map((p) => p.id)
      : [];
    return Array.from(new Set([...existingPostIds]));
  } catch {
    return INITIAL_NEWS_SEED.map((p) => p.id);
  }
}

/**
 * Automatically promotes scheduled posts whose scheduledAt timestamp has passed.
 */
function promoteScheduledPosts(posts: NewsPost[]): { posts: NewsPost[]; changed: boolean } {
  const now = Date.now();
  let changed = false;
  const next = posts.map((post) => {
    if (post.status === 'scheduled' && post.scheduledAt) {
      const target = Date.parse(post.scheduledAt);
      if (Number.isFinite(target) && target <= now) {
        changed = true;
        return {
          ...post,
          status: 'published' as NewsPostStatus,
          publicationDate: post.publicationDate || post.scheduledAt.slice(0, 10),
          updatedAt: new Date().toISOString(),
        };
      }
    }
    return post;
  });
  return { posts: next, changed };
}

export function readAllNewsPosts(): NewsPost[] {
  const dbFile = getNewsDbFile();
  try {
    if (!fs.existsSync(dbFile)) {
      const seeded = INITIAL_NEWS_SEED.map((p) => ({ ...p }));
      writeNewsDb(
        seeded,
        INITIAL_NEWS_SEED.map((p) => p.id)
      );
      return seeded;
    }
    const raw = JSON.parse(fs.readFileSync(dbFile, 'utf8')) as {
      posts?: unknown;
      seededIds?: unknown;
    };
    const arr = Array.isArray(raw?.posts) ? (raw.posts as NewsPost[]) : [];
    const seenSeedIds = new Set<string>(
      Array.isArray(raw?.seededIds)
        ? raw.seededIds.filter((id): id is string => typeof id === 'string')
        : arr.map((p) => p.id)
    );
    const existingIds = new Set(arr.map((p) => p.id));

    let seedMerged = false;
    const toPrepend: NewsPost[] = [];
    for (const seedPost of INITIAL_NEWS_SEED) {
      if (!seenSeedIds.has(seedPost.id) && !existingIds.has(seedPost.id)) {
        toPrepend.push({ ...seedPost });
        seenSeedIds.add(seedPost.id);
        existingIds.add(seedPost.id);
        seedMerged = true;
      } else if (!seenSeedIds.has(seedPost.id)) {
        seenSeedIds.add(seedPost.id);
        seedMerged = true;
      }
    }
    const merged = toPrepend.length > 0 ? [...toPrepend, ...arr] : [...arr];

    const { posts, changed } = promoteScheduledPosts(merged);
    if (changed || seedMerged) {
      writeNewsDb(posts, Array.from(seenSeedIds));
    }
    return posts;
  } catch (err) {
    console.error('Failed to read news database:', err);
    return INITIAL_NEWS_SEED.map((p) => ({ ...p }));
  }
}

function makeUniqueSlug(baseRaw: string, existingPosts: NewsPost[], excludeId?: string): string {
  const base = slugifyNewsTitle(baseRaw) || `post-${Date.now()}`;
  const taken = new Set(
    existingPosts.filter((p) => p.id !== excludeId).map((p) => p.slug.toLowerCase())
  );
  if (!taken.has(base)) return base;
  let counter = 2;
  while (taken.has(`${base}-${counter}`)) {
    counter++;
  }
  return `${base}-${counter}`;
}

function sanitizePostInput(
  raw: Record<string, unknown>,
  existingPosts: NewsPost[],
  existing?: NewsPost
): NewsPost {
  const nowIso = new Date().toISOString();
  const todayStr = nowIso.slice(0, 10);

  const titleHi = cleanStr(raw.titleHi, 260) || existing?.titleHi || '';
  const titleEn = cleanStr(raw.titleEn, 260) || existing?.titleEn || '';
  if (!titleHi && !titleEn) {
    throw new Error('Post title (Hindi or English) is required.');
  }

  const category: NewsCategoryId = VALID_CATEGORIES.has(raw.category as NewsCategoryId)
    ? (raw.category as NewsCategoryId)
    : existing?.category || 'latest-news';

  const status: NewsPostStatus = VALID_STATUSES.has(raw.status as NewsPostStatus)
    ? (raw.status as NewsPostStatus)
    : existing?.status || 'draft';

  const scheduledAtRaw = cleanOptStr(raw.scheduledAt, 40);
  const scheduledAt =
    status === 'scheduled' && scheduledAtRaw && Number.isFinite(Date.parse(scheduledAtRaw))
      ? new Date(scheduledAtRaw).toISOString()
      : undefined;

  if (status === 'scheduled' && !scheduledAt) {
    throw new Error('Please choose a valid scheduled publication date and time.');
  }

  const id = existing?.id || `post-${crypto.randomBytes(6).toString('hex')}`;
  const slugCandidate = cleanStr(raw.slug, 100) || titleEn || titleHi || id;
  const slug = makeUniqueSlug(slugCandidate, existingPosts, existing?.id);

  const galleryImages = Array.isArray(raw.galleryImages)
    ? raw.galleryImages
        .map((u) => cleanSafeUrl(u, 800))
        .filter((u): u is string => Boolean(u))
        .slice(0, 40)
    : existing?.galleryImages || [];

  const featuredImage =
    cleanSafeUrl(raw.featuredImage, 800) ||
    galleryImages[0] ||
    existing?.featuredImage ||
    '/assets/aistudio/WhatsApp_Image_2026-12-10_at_4.23.12_PM_6bf60cf2.jpeg';

  const tags = Array.isArray(raw.tags)
    ? raw.tags
        .map((t) => cleanStr(t, 50))
        .filter(Boolean)
        .slice(0, 12)
    : typeof raw.tags === 'string'
      ? raw.tags
          .split(',')
          .map((t) => t.trim().slice(0, 50))
          .filter(Boolean)
          .slice(0, 12)
      : existing?.tags || [];

  return {
    id,
    slug,
    titleHi: titleHi || titleEn,
    titleEn: titleEn || titleHi,
    category,
    shortDescriptionHi: cleanStr(raw.shortDescriptionHi, 600) || existing?.shortDescriptionHi || '',
    shortDescriptionEn: cleanStr(raw.shortDescriptionEn, 600) || existing?.shortDescriptionEn || '',
    contentHi: cleanStr(raw.contentHi, 40000) || existing?.contentHi || '',
    contentEn: cleanStr(raw.contentEn, 40000) || existing?.contentEn || '',
    featuredImage,
    galleryImages,
    videoUrl: cleanSafeUrl(raw.videoUrl, 800),
    pdfAttachments:
      raw.pdfAttachments !== undefined
        ? sanitizePdfAttachments(raw.pdfAttachments)
        : existing?.pdfAttachments || [],
    authorHi: cleanStr(raw.authorHi, 140) || existing?.authorHi || 'फाउंडेशन कार्यालय, गोटेगाँव',
    authorEn: cleanStr(raw.authorEn, 140) || existing?.authorEn || 'Foundation Office, Gotegaon',
    locationHi: cleanOptStr(raw.locationHi, 180) ?? (raw.locationHi === '' ? undefined : existing?.locationHi),
    locationEn: cleanOptStr(raw.locationEn, 180) ?? (raw.locationEn === '' ? undefined : existing?.locationEn),
    publicationDate: cleanDateStr(raw.publicationDate, existing?.publicationDate || todayStr),
    eventDate: raw.eventDate === '' ? undefined : cleanDateStr(raw.eventDate, existing?.eventDate || '') || undefined,
    scheduledAt,
    status,
    isPinned: raw.isPinned !== undefined ? Boolean(raw.isPinned) : existing?.isPinned || false,
    isFeatured: raw.isFeatured !== undefined ? Boolean(raw.isFeatured) : existing?.isFeatured || false,
    isImportant: raw.isImportant !== undefined ? Boolean(raw.isImportant) : existing?.isImportant || false,
    tags,
    viewCount: existing?.viewCount || 0,
    createdAt: existing?.createdAt || nowIso,
    updatedAt: nowIso,
  };
}

function matchesSearchQuery(post: NewsPost, qLower: string): boolean {
  if (!qLower) return true;
  const hay = [
    post.titleHi,
    post.titleEn,
    post.shortDescriptionHi,
    post.shortDescriptionEn,
    post.contentHi,
    post.contentEn,
    post.locationHi || '',
    post.locationEn || '',
    post.authorHi,
    post.authorEn,
    ...post.tags,
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(qLower);
}

export interface NewsQueryOptions {
  category?: string;
  q?: string;
  from?: string;
  to?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export function queryPublicNews(opts: NewsQueryOptions): NewsListResponse {
  const allPublished = readAllNewsPosts().filter((p) => p.status === 'published');

  // Category counts across all published posts
  const categoryCounts: Record<string, number> = { all: allPublished.length };
  for (const cat of NEWS_CATEGORIES) {
    categoryCounts[cat.id] = 0;
  }
  for (const p of allPublished) {
    categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
  }

  const publishedNewestFirst = [...allPublished].sort((a, b) => {
    const cmp = b.publicationDate.localeCompare(a.publicationDate);
    if (cmp !== 0) return cmp;
    return b.createdAt.localeCompare(a.createdAt);
  });

  const pinnedNotices = publishedNewestFirst
    .filter((p) => p.isPinned || (p.category === 'important-notices' && p.isImportant))
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      const cmp = b.publicationDate.localeCompare(a.publicationDate);
      if (cmp !== 0) return cmp;
      return b.createdAt.localeCompare(a.createdAt);
    })
    .slice(0, 4);

  const featuredPost =
    publishedNewestFirst.find((p) => p.isFeatured && p.isPinned) ||
    publishedNewestFirst.find((p) => p.isFeatured) ||
    pinnedNotices[0] ||
    publishedNewestFirst[0] ||
    null;

  const upcomingEvents = allPublished
    .filter((p) => p.category === 'upcoming-events' || (p.eventDate && p.eventDate >= new Date().toISOString().slice(0, 10)))
    .sort((a, b) => (a.eventDate || a.publicationDate).localeCompare(b.eventDate || b.publicationDate))
    .slice(0, 6);

  const cat = cleanStr(opts.category, 40);
  const qLower = cleanStr(opts.q, 200).toLowerCase();
  const fromDate = cleanDateStr(opts.from);
  const toDate = cleanDateStr(opts.to);
  const sort: NewsSortOption =
    opts.sort === 'oldest' || opts.sort === 'upcoming' ? opts.sort : 'latest';

  let filtered = allPublished.filter((post) => {
    if (cat && cat !== 'all') {
      if (cat === 'notices') {
        if (post.category !== 'important-notices') return false;
      } else if (cat === 'news') {
        if (post.category !== 'latest-news') return false;
      } else if (post.category !== cat) {
        return false;
      }
    }
    if (fromDate && post.publicationDate < fromDate) return false;
    if (toDate && post.publicationDate > toDate) return false;
    if (!matchesSearchQuery(post, qLower)) return false;
    return true;
  });

  filtered = filtered.sort((a, b) => {
    if (sort === 'upcoming') {
      return (a.eventDate || a.publicationDate).localeCompare(b.eventDate || b.publicationDate);
    }
    if (a.isPinned !== b.isPinned && sort === 'latest') {
      return a.isPinned ? -1 : 1;
    }
    const cmp = a.publicationDate.localeCompare(b.publicationDate);
    if (cmp !== 0) return sort === 'oldest' ? cmp : -cmp;
    return sort === 'oldest'
      ? a.createdAt.localeCompare(b.createdAt)
      : b.createdAt.localeCompare(a.createdAt);
  });

  const limit = Math.max(1, Math.min(50, Number(opts.limit) || 9));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.max(1, Math.min(totalPages, Number(opts.page) || 1));
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return {
    items,
    total,
    page,
    limit,
    totalPages,
    categoryCounts,
    pinnedNotices,
    featuredPost,
    upcomingEvents,
  };
}

export function getPublicNewsBySlugOrId(slugOrId: string): NewsDetailResponse | null {
  const posts = readAllNewsPosts();
  const key = decodeURIComponent(slugOrId).trim().toLowerCase();
  const idx = posts.findIndex(
    (p) => p.status === 'published' && (p.slug.toLowerCase() === key || p.id.toLowerCase() === key)
  );
  if (idx === -1) return null;

  const updated = { ...posts[idx], viewCount: (posts[idx].viewCount || 0) + 1 };
  posts[idx] = updated;
  try {
    writeNewsDb(posts);
  } catch {
    // non-fatal if filesystem is read-only
  }

  const related = posts
    .filter((p) => p.status === 'published' && p.id !== updated.id)
    .sort((a, b) => {
      const sameCatA = a.category === updated.category ? 0 : 1;
      const sameCatB = b.category === updated.category ? 0 : 1;
      if (sameCatA !== sameCatB) return sameCatA - sameCatB;
      return b.publicationDate.localeCompare(a.publicationDate);
    })
    .slice(0, 3);

  return { post: updated, related };
}

export function listAdminNews(opts?: {
  status?: string;
  category?: string;
  q?: string;
}): NewsAdminListResponse {
  const posts = readAllNewsPosts();
  const counts = {
    all: posts.length,
    published: posts.filter((p) => p.status === 'published').length,
    draft: posts.filter((p) => p.status === 'draft').length,
    scheduled: posts.filter((p) => p.status === 'scheduled').length,
    archived: posts.filter((p) => p.status === 'archived').length,
    pinned: posts.filter((p) => p.isPinned).length,
  };

  const statusFilter = cleanStr(opts?.status, 30);
  const catFilter = cleanStr(opts?.category, 40);
  const qLower = cleanStr(opts?.q, 200).toLowerCase();

  const items = posts
    .filter((p) => {
      if (statusFilter && statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (catFilter && catFilter !== 'all' && p.category !== catFilter) return false;
      if (!matchesSearchQuery(p, qLower)) return false;
      return true;
    })
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      const cmp = b.publicationDate.localeCompare(a.publicationDate);
      if (cmp !== 0) return cmp;
      return b.updatedAt.localeCompare(a.updatedAt);
    });

  return { items, counts };
}

export function createAdminNewsPost(raw: Record<string, unknown>): NewsPost {
  const posts = readAllNewsPosts();
  const created = sanitizePostInput(raw, posts);
  posts.unshift(created);
  writeNewsDb(posts);
  return created;
}

export function updateAdminNewsPost(id: string, raw: Record<string, unknown>): NewsPost | null {
  const posts = readAllNewsPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated = sanitizePostInput(raw, posts, posts[idx]);
  posts[idx] = updated;
  writeNewsDb(posts);
  return updated;
}

export function patchAdminNewsFlags(
  id: string,
  patch: Partial<Pick<NewsPost, 'status' | 'isPinned' | 'isFeatured' | 'isImportant' | 'scheduledAt'>>
): NewsPost | null {
  const posts = readAllNewsPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const existing = posts[idx];
  const nextStatus =
    patch.status && VALID_STATUSES.has(patch.status) ? patch.status : existing.status;
  const updated: NewsPost = {
    ...existing,
    status: nextStatus,
    isPinned: patch.isPinned !== undefined ? Boolean(patch.isPinned) : existing.isPinned,
    isFeatured: patch.isFeatured !== undefined ? Boolean(patch.isFeatured) : existing.isFeatured,
    isImportant: patch.isImportant !== undefined ? Boolean(patch.isImportant) : existing.isImportant,
    scheduledAt:
      nextStatus === 'scheduled'
        ? patch.scheduledAt || existing.scheduledAt
        : undefined,
    updatedAt: new Date().toISOString(),
  };
  posts[idx] = updated;
  writeNewsDb(posts);
  return updated;
}

export function deleteAdminNewsPost(id: string): boolean {
  const posts = readAllNewsPosts();
  const next = posts.filter((p) => p.id !== id);
  if (next.length === posts.length) return false;
  writeNewsDb(next);
  return true;
}

function detectUploadType(buf: Buffer): { kind: 'image' | 'pdf'; ext: string; mimeType: string } | null {
  if (buf.length < 12) return null;
  // PDF: %PDF-
  if (buf.subarray(0, 5).toString('ascii') === '%PDF-') {
    return { kind: 'pdf', ext: 'pdf', mimeType: 'application/pdf' };
  }
  // JPEG
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { kind: 'image', ext: 'jpg', mimeType: 'image/jpeg' };
  }
  // PNG
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a
  ) {
    return { kind: 'image', ext: 'png', mimeType: 'image/png' };
  }
  // GIF
  if (buf.subarray(0, 4).toString('ascii') === 'GIF8') {
    return { kind: 'image', ext: 'gif', mimeType: 'image/gif' };
  }
  // WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { kind: 'image', ext: 'webp', mimeType: 'image/webp' };
  }
  return null;
}

export function saveNewsAssetUpload(dataUrlOrBase64: string, originalName: string): NewsUploadResult {
  const base64Part = dataUrlOrBase64.includes(',')
    ? dataUrlOrBase64.slice(dataUrlOrBase64.indexOf(',') + 1)
    : dataUrlOrBase64;
  const buffer = Buffer.from(base64Part, 'base64');

  const detected = detectUploadType(buffer);
  if (!detected) {
    throw new Error('Only JPG, PNG, WEBP, GIF images and PDF documents are allowed.');
  }
  const maxBytes = detected.kind === 'pdf' ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
  if (buffer.length === 0 || buffer.length > maxBytes) {
    throw new Error(
      detected.kind === 'pdf'
        ? 'PDF file must be under 15 MB.'
        : 'Image file must be under 8 MB.'
    );
  }

  const base =
    path
      .basename(originalName || 'file', path.extname(originalName || ''))
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || (detected.kind === 'pdf' ? 'document' : 'photo');

  const filename = `news-${Date.now()}-${base}.${detected.ext}`;
  const uploadsDir = getCmsUploadsDir();
  fs.mkdirSync(uploadsDir, { recursive: true });
  fs.writeFileSync(path.join(uploadsDir, filename), buffer);

  return {
    filename,
    url: `/cms-uploads/${filename}`,
    kind: detected.kind,
    mimeType: detected.mimeType,
    sizeBytes: buffer.length,
    uploadedAt: new Date().toISOString(),
  };
}

export function buildNewsKnowledgeSnippet(): string {
  const published = readAllNewsPosts()
    .filter((p) => p.status === 'published')
    .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate))
    .slice(0, 12);
  if (published.length === 0) return '';
  return published
    .map(
      (p) =>
        `- [${p.category}${p.isPinned ? ' | PINNED' : ''}] ${p.publicationDate}: ${p.titleEn} (${p.titleHi}) — ${p.shortDescriptionEn} [Link: #news/${p.slug}]`
    )
    .join('\n');
}
