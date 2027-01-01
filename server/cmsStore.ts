import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { Request, Response } from 'express';
import {
  EMPTY_CMS_CONTENT,
  type CmsContentData,
  type CmsCustomSection,
  type CmsGallerySlide,
  type CmsNoticeItem,
  type CmsTargetPage,
  type CmsUploadedFile,
  type CmsVisualSection,
  type CmsWidget,
  type CmsWidgetType,
} from '../src/types/cms.ts';

const COOKIE_NAME = 'mnsf_editor_session';
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const VALID_PAGES = new Set<CmsTargetPage>([
  'home',
  'about',
  'news',
  'khel-mahotsav',
  'projects',
  'facebook-feed',
  'donate',
  'contact',
]);
const VALID_STYLES = new Set(['white', 'saffron', 'navy']);
const VALID_WIDGET_TYPES = new Set<CmsWidgetType>([
  'heading',
  'text',
  'image',
  'video',
  'button',
  'card',
  'spacer',
]);

function cleanSafeUrl(val: unknown, maxLen = 600): string | undefined {
  const s = cleanOptStr(val, maxLen);
  if (!s) return undefined;
  if (/^(https?:\/\/|\/|#)/i.test(s)) return s;
  return undefined;
}

function cleanColor(val: unknown, fallback: string): string {
  const s = cleanStr(val, 40);
  if (/^#[0-9a-fA-F]{3,8}$/.test(s) || s === 'transparent') return s;
  return fallback;
}

function sanitizeWidget(raw: unknown, idx: number): CmsWidget | null {
  if (!raw || typeof raw !== 'object') return null;
  const w = raw as Record<string, unknown>;
  const type = VALID_WIDGET_TYPES.has(w.type as CmsWidgetType)
    ? (w.type as CmsWidgetType)
    : 'text';
  const rawStyle =
    w.style && typeof w.style === 'object' ? (w.style as Record<string, unknown>) : {};
  const colSpan = w.colSpan === 2 || w.colSpan === 3 ? w.colSpan : 1;

  return {
    id: cleanStr(w.id, 80) || `widget-${Date.now()}-${idx}`,
    type,
    colSpan,
    textHi: cleanOptStr(w.textHi, 6000),
    textEn: cleanOptStr(w.textEn, 6000),
    headingLevel: w.headingLevel === 'h3' ? 'h3' : 'h2',
    kickerHi: cleanOptStr(w.kickerHi, 160),
    kickerEn: cleanOptStr(w.kickerEn, 160),
    imageUrl: cleanSafeUrl(w.imageUrl, 600),
    altHi: cleanOptStr(w.altHi, 200),
    altEn: cleanOptStr(w.altEn, 200),
    imageAspect:
      w.imageAspect === '16/9' || w.imageAspect === '4/3' || w.imageAspect === 'square'
        ? w.imageAspect
        : 'auto',
    videoUrl: cleanSafeUrl(w.videoUrl, 600),
    buttonLabelHi: cleanOptStr(w.buttonLabelHi, 120),
    buttonLabelEn: cleanOptStr(w.buttonLabelEn, 120),
    buttonUrl: cleanSafeUrl(w.buttonUrl, 600),
    buttonVariant:
      w.buttonVariant === 'navy' || w.buttonVariant === 'outline' ? w.buttonVariant : 'saffron',
    badgeHi: cleanOptStr(w.badgeHi, 80),
    badgeEn: cleanOptStr(w.badgeEn, 80),
    titleHi: cleanOptStr(w.titleHi, 240),
    titleEn: cleanOptStr(w.titleEn, 240),
    bodyHi: cleanOptStr(w.bodyHi, 4000),
    bodyEn: cleanOptStr(w.bodyEn, 4000),
    heightPx:
      typeof w.heightPx === 'number' && Number.isFinite(w.heightPx)
        ? Math.min(200, Math.max(8, Math.round(w.heightPx)))
        : 32,
    showDivider: Boolean(w.showDivider),
    style: {
      textColor: cleanOptStr(rawStyle.textColor, 40),
      backgroundColor: cleanOptStr(rawStyle.backgroundColor, 40),
      fontSize:
        rawStyle.fontSize === 'sm' ||
        rawStyle.fontSize === 'lg' ||
        rawStyle.fontSize === 'xl'
          ? rawStyle.fontSize
          : 'md',
      align:
        rawStyle.align === 'center' || rawStyle.align === 'right' ? rawStyle.align : 'left',
      borderRadius:
        rawStyle.borderRadius === 'none' || rawStyle.borderRadius === 'xl'
          ? rawStyle.borderRadius
          : 'md',
      padding:
        rawStyle.padding === 'sm' || rawStyle.padding === 'md' ? rawStyle.padding : 'none',
    },
  };
}

interface LoginRateRecord {
  count: number;
  resetAt: number;
}

const loginAttempts = new Map<string, LoginRateRecord>();

function isDirWritable(candidate: string): boolean {
  try {
    fs.mkdirSync(candidate, { recursive: true });
    const probe = path.join(candidate, `.write-probe-${process.pid}`);
    fs.writeFileSync(probe, 'ok');
    fs.unlinkSync(probe);
    return true;
  } catch {
    return false;
  }
}

function resolveCmsDataDir(): string {
  const candidates: string[] = [];
  if (process.env.CMS_DATA_DIR?.trim()) {
    candidates.push(path.resolve(process.env.CMS_DATA_DIR.trim()));
  }

  // On Hostinger Node.js Web App, code lives under .../domains/<domain>/hbuilds/versions/<id>
  // or .../public_html. Store CMS JSON/uploads at .../domains/<domain>/cms-data so redeploys preserve edits.
  const baseDir = path.resolve(import.meta.dirname, '..');
  const normalized = baseDir.replace(/\\/g, '/');
  const hbuildsIdx = normalized.indexOf('/hbuilds/');
  if (hbuildsIdx > 0) {
    candidates.push(path.join(baseDir.slice(0, hbuildsIdx), 'cms-data'));
  }
  if (path.basename(baseDir) === 'public_html') {
    candidates.push(path.resolve(baseDir, '..', 'cms-data'));
  }
  candidates.push(path.join(baseDir, 'cms-data'));

  for (const dir of candidates) {
    if (isDirWritable(dir)) {
      fs.mkdirSync(path.join(dir, 'uploads'), { recursive: true });
      return dir;
    }
  }

  const fallback = path.join(baseDir, 'cms-data');
  fs.mkdirSync(path.join(fallback, 'uploads'), { recursive: true });
  return fallback;
}

const CMS_DATA_DIR = resolveCmsDataDir();
const CMS_CONTENT_FILE = path.join(CMS_DATA_DIR, 'cms-content.json');
const CMS_UPLOADS_DIR = path.join(CMS_DATA_DIR, 'uploads');

export function getCmsDataDir(): string {
  return CMS_DATA_DIR;
}

export function getCmsUploadsDir(): string {
  return CMS_UPLOADS_DIR;
}

function cleanStr(val: unknown, maxLen = 5000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function cleanOptStr(val: unknown, maxLen = 5000): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim().slice(0, maxLen);
  return trimmed.length > 0 ? trimmed : undefined;
}

function sanitizeCmsContent(raw: unknown): CmsContentData {
  if (!raw || typeof raw !== 'object') {
    return { ...EMPTY_CMS_CONTENT };
  }
  const obj = raw as Record<string, unknown>;

  const rawOrg =
    obj.orgOverrides && typeof obj.orgOverrides === 'object'
      ? (obj.orgOverrides as Record<string, unknown>)
      : {};
  const orgOverrides: CmsContentData['orgOverrides'] = {
    taglineHi: cleanOptStr(rawOrg.taglineHi, 300),
    taglineEn: cleanOptStr(rawOrg.taglineEn, 300),
    heroBadgeHi: cleanOptStr(rawOrg.heroBadgeHi, 300),
    heroBadgeEn: cleanOptStr(rawOrg.heroBadgeEn, 300),
    heroSubtitleHi: cleanOptStr(rawOrg.heroSubtitleHi, 400),
    heroSubtitleEn: cleanOptStr(rawOrg.heroSubtitleEn, 400),
    heroDescriptionHi: cleanOptStr(rawOrg.heroDescriptionHi, 1500),
    heroDescriptionEn: cleanOptStr(rawOrg.heroDescriptionEn, 1500),
    addressHi: cleanOptStr(rawOrg.addressHi, 500),
    address: cleanOptStr(rawOrg.address, 500),
    email: cleanOptStr(rawOrg.email, 200),
    whatsappNumber: cleanOptStr(rawOrg.whatsappNumber, 40),
    whatsappDisplay: cleanOptStr(rawOrg.whatsappDisplay, 40),
    phones: Array.isArray(rawOrg.phones)
      ? rawOrg.phones
          .map((p) => cleanStr(p, 40))
          .filter(Boolean)
          .slice(0, 6)
      : undefined,
    facebookUrl: cleanOptStr(rawOrg.facebookUrl, 400),
    instagramUrl: cleanOptStr(rawOrg.instagramUrl, 400),
    xUrl: cleanOptStr(rawOrg.xUrl, 400),
  };

  const impactMetrics = Array.isArray(obj.impactMetrics)
    ? obj.impactMetrics
        .filter((m): m is Record<string, unknown> => Boolean(m) && typeof m === 'object')
        .slice(0, 8)
        .map((m, idx) => {
          const accent: 'saffron' | 'emerald' | 'navy' =
            m.accent === 'saffron' || m.accent === 'emerald' || m.accent === 'navy'
              ? m.accent
              : 'navy';
          return {
            id: cleanStr(m.id, 60) || `metric-${idx + 1}`,
            value: Number.isFinite(Number(m.value)) ? Number(m.value) : 0,
            suffix: cleanStr(m.suffix, 20),
            labelEn: cleanStr(m.labelEn, 200),
            labelHi: cleanStr(m.labelHi, 200),
            contextEn: cleanStr(m.contextEn, 500),
            contextHi: cleanStr(m.contextHi, 500),
            accent,
          };
        })
    : null;

  const bankAccounts = Array.isArray(obj.bankAccounts)
    ? obj.bankAccounts
        .filter((b): b is Record<string, unknown> => Boolean(b) && typeof b === 'object')
        .slice(0, 8)
        .map((b, idx) => ({
          id: cleanStr(b.id, 60) || `bank-${idx + 1}`,
          purposeEn: cleanStr(b.purposeEn, 200),
          purposeHi: cleanStr(b.purposeHi, 200),
          accountName: cleanStr(b.accountName, 200),
          bankName: cleanStr(b.bankName, 200),
          bankNameHi: cleanStr(b.bankNameHi, 200),
          branch: cleanStr(b.branch, 200),
          branchHi: cleanStr(b.branchHi, 200),
          accountNumber: cleanStr(b.accountNumber, 80),
          ifsc: cleanStr(b.ifsc, 40),
          noteEn: cleanStr(b.noteEn, 400),
          noteHi: cleanStr(b.noteHi, 400),
        }))
    : null;

  const notices: CmsNoticeItem[] = Array.isArray(obj.notices)
    ? obj.notices
        .filter((n): n is Record<string, unknown> => Boolean(n) && typeof n === 'object')
        .slice(0, 50)
        .map((n, idx) => ({
          id: cleanStr(n.id, 80) || `notice-${Date.now()}-${idx}`,
          titleHi: cleanStr(n.titleHi, 240),
          titleEn: cleanStr(n.titleEn, 240),
          badgeHi: cleanStr(n.badgeHi, 80),
          badgeEn: cleanStr(n.badgeEn, 80),
          dateHi: cleanStr(n.dateHi, 100),
          dateEn: cleanStr(n.dateEn, 100),
          locationHi: cleanStr(n.locationHi, 200),
          locationEn: cleanStr(n.locationEn, 200),
          descriptionHi: cleanStr(n.descriptionHi, 2000),
          descriptionEn: cleanStr(n.descriptionEn, 2000),
          imageUrl: cleanOptStr(n.imageUrl, 500),
          ctaLabelHi: cleanOptStr(n.ctaLabelHi, 100),
          ctaLabelEn: cleanOptStr(n.ctaLabelEn, 100),
          ctaLink: cleanOptStr(n.ctaLink, 500),
          active: n.active !== false,
        }))
    : [];

  const customSections: CmsCustomSection[] = Array.isArray(obj.customSections)
    ? obj.customSections
        .filter((s): s is Record<string, unknown> => Boolean(s) && typeof s === 'object')
        .slice(0, 50)
        .map((s, idx) => {
          const page = VALID_PAGES.has(s.page as CmsTargetPage)
            ? (s.page as CmsTargetPage)
            : 'home';
          const style = VALID_STYLES.has(String(s.style))
            ? (s.style as CmsCustomSection['style'])
            : 'white';
          return {
            id: cleanStr(s.id, 80) || `section-${Date.now()}-${idx}`,
            page,
            headingHi: cleanStr(s.headingHi, 240),
            headingEn: cleanStr(s.headingEn, 240),
            subheadingHi: cleanStr(s.subheadingHi, 240),
            subheadingEn: cleanStr(s.subheadingEn, 240),
            bodyHi: cleanStr(s.bodyHi, 6000),
            bodyEn: cleanStr(s.bodyEn, 6000),
            imageUrl: cleanOptStr(s.imageUrl, 500),
            buttonLabelHi: cleanOptStr(s.buttonLabelHi, 100),
            buttonLabelEn: cleanOptStr(s.buttonLabelEn, 100),
            buttonUrl: cleanOptStr(s.buttonUrl, 500),
            style,
            active: s.active !== false,
          };
        })
    : [];

  const customSlides: CmsGallerySlide[] = Array.isArray(obj.customSlides)
    ? obj.customSlides
        .filter((sl): sl is Record<string, unknown> => Boolean(sl) && typeof sl === 'object')
        .slice(0, 80)
        .map((sl, idx) => ({
          id: cleanStr(sl.id, 80) || `slide-${Date.now()}-${idx}`,
          imageUrl: cleanStr(sl.imageUrl, 500),
          titleHi: cleanStr(sl.titleHi, 200),
          titleEn: cleanStr(sl.titleEn, 200),
          subtitleHi: cleanStr(sl.subtitleHi, 400),
          subtitleEn: cleanStr(sl.subtitleEn, 400),
          active: sl.active !== false,
        }))
        .filter((sl) => Boolean(sl.imageUrl))
    : [];

  const visualSections: CmsVisualSection[] = Array.isArray(obj.visualSections)
    ? obj.visualSections
        .filter((vs): vs is Record<string, unknown> => Boolean(vs) && typeof vs === 'object')
        .slice(0, 40)
        .map((vs, idx) => {
          const page = VALID_PAGES.has(vs.page as CmsTargetPage)
            ? (vs.page as CmsTargetPage)
            : 'home';
          const columns: 1 | 2 | 3 = vs.columns === 2 || vs.columns === 3 ? vs.columns : 1;
          const paddingY =
            vs.paddingY === 'sm' || vs.paddingY === 'lg' ? vs.paddingY : 'md';
          const widgets = Array.isArray(vs.widgets)
            ? vs.widgets
                .slice(0, 30)
                .map((w, wIdx) => sanitizeWidget(w, wIdx))
                .filter((w): w is CmsWidget => w !== null)
            : [];
          return {
            id: cleanStr(vs.id, 80) || `vsec-${Date.now()}-${idx}`,
            page,
            name: cleanStr(vs.name, 120) || `Section ${idx + 1}`,
            active: vs.active !== false,
            columns,
            paddingY,
            maxWidth: vs.maxWidth === 'full' ? 'full' : 'boxed',
            backgroundColor: cleanColor(vs.backgroundColor, '#FFFFFF'),
            textColor: cleanColor(vs.textColor, '#18181B'),
            widgets,
          };
        })
    : [];

  return {
    version: 1,
    updatedAt: cleanStr(obj.updatedAt, 60),
    orgOverrides,
    impactMetrics: impactMetrics && impactMetrics.length > 0 ? impactMetrics : null,
    bankAccounts: bankAccounts && bankAccounts.length > 0 ? bankAccounts : null,
    notices,
    customSections,
    visualSections,
    customSlides,
    ramjiCustomKnowledge: cleanStr(obj.ramjiCustomKnowledge, 16000),
  };
}

export function readCmsContent(): CmsContentData {
  try {
    if (!fs.existsSync(CMS_CONTENT_FILE)) {
      return { ...EMPTY_CMS_CONTENT };
    }
    const raw = fs.readFileSync(CMS_CONTENT_FILE, 'utf8');
    return sanitizeCmsContent(JSON.parse(raw));
  } catch (err) {
    console.error('Failed to read CMS content:', err);
    return { ...EMPTY_CMS_CONTENT };
  }
}

export function writeCmsContent(input: unknown): CmsContentData {
  const sanitized = sanitizeCmsContent(input);
  sanitized.updatedAt = new Date().toISOString();
  const tmpFile = `${CMS_CONTENT_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(sanitized, null, 2), 'utf8');
  fs.renameSync(tmpFile, CMS_CONTENT_FILE);
  return sanitized;
}

function getEditorPassword(): string {
  return process.env.ADMIN_EDITOR_PASSWORD?.trim() || '';
}

function getSessionSecret(): string {
  const explicit = process.env.CMS_SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const seed = `${getEditorPassword()}:${process.env.GEMINI_API_KEY || ''}:mnsf-cms-v1`;
  return crypto.createHash('sha256').update(seed).digest('hex');
}

function parseCookies(req: Request): Record<string, string> {
  const header = req.headers.cookie;
  if (!header) return {};
  const result: Record<string, string> = {};
  for (const part of header.split(';')) {
    const eq = part.indexOf('=');
    if (eq <= 0) continue;
    const key = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    try {
      result[key] = decodeURIComponent(val);
    } catch {
      result[key] = val;
    }
  }
  return result;
}

function signSessionToken(exp: number): string {
  const payload = Buffer.from(JSON.stringify({ exp, role: 'editor' })).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined): boolean {
  if (!token || !getEditorPassword()) return false;
  const dot = token.indexOf('.');
  if (dot <= 0) return false;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      exp?: number;
      role?: string;
    };
    return decoded.role === 'editor' && typeof decoded.exp === 'number' && Date.now() < decoded.exp;
  } catch {
    return false;
  }
}

export function isEditorAuthenticated(req: Request): boolean {
  const cookies = parseCookies(req);
  return verifySessionToken(cookies[COOKIE_NAME]);
}

function setSessionCookie(req: Request, res: Response, token: string, maxAgeSec: number) {
  const isHttps =
    req.secure || req.headers['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production';
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSec}`,
  ];
  if (isHttps && req.hostname !== 'localhost' && req.hostname !== '127.0.0.1') {
    parts.push('Secure');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function handleCmsSessionCheck(req: Request, res: Response) {
  res.json({
    configured: Boolean(getEditorPassword()),
    authenticated: isEditorAuthenticated(req),
  });
}

export function handleCmsLogin(req: Request, res: Response) {
  const expected = getEditorPassword();
  if (!expected) {
    res.status(503).json({
      error:
        'ADMIN_EDITOR_PASSWORD is not configured on the server. Set it in Hostinger Environment Variables.',
    });
    return;
  }

  const clientIp = req.ip || 'unknown';
  const now = Date.now();
  const record = loginAttempts.get(clientIp);
  if (record && now < record.resetAt && record.count >= 10) {
    res.status(429).json({
      error: 'Too many failed login attempts. Please wait 15 minutes and try again.',
    });
    return;
  }

  const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
  const a = Buffer.from(password, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  const valid = a.length === b.length && a.length > 0 && crypto.timingSafeEqual(a, b);

  if (!valid) {
    const nextCount = record && now < record.resetAt ? record.count + 1 : 1;
    loginAttempts.set(clientIp, {
      count: nextCount,
      resetAt: record && now < record.resetAt ? record.resetAt : now + 15 * 60 * 1000,
    });
    res.status(401).json({ error: 'Incorrect editor password.' });
    return;
  }

  loginAttempts.delete(clientIp);
  const exp = now + SESSION_TTL_MS;
  const token = signSessionToken(exp);
  setSessionCookie(req, res, token, Math.floor(SESSION_TTL_MS / 1000));
  res.json({ ok: true, authenticated: true });
}

export function handleCmsLogout(req: Request, res: Response) {
  setSessionCookie(req, res, '', 0);
  res.json({ ok: true });
}

function detectImageExtension(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a
  ) {
    return 'png';
  }
  // GIF: GIF87a / GIF89a
  if (buf.subarray(0, 4).toString('ascii') === 'GIF8') return 'gif';
  // WEBP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'webp';
  }
  return null;
}

export function saveCmsImageUpload(dataUrlOrBase64: string, originalName: string): CmsUploadedFile {
  const base64Part = dataUrlOrBase64.includes(',')
    ? dataUrlOrBase64.slice(dataUrlOrBase64.indexOf(',') + 1)
    : dataUrlOrBase64;
  const buffer = Buffer.from(base64Part, 'base64');

  if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
    throw new Error('Image must be between 1 byte and 8 MB.');
  }

  const ext = detectImageExtension(buffer);
  if (!ext) {
    throw new Error('Only JPG, PNG, WEBP, and GIF images are supported.');
  }

  const base = path
    .basename(originalName || 'photo', path.extname(originalName || ''))
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'photo';

  const filename = `${Date.now()}-${base}.${ext}`;
  const fullPath = path.join(CMS_UPLOADS_DIR, filename);
  fs.writeFileSync(fullPath, buffer);

  return {
    filename,
    url: `/cms-uploads/${filename}`,
    sizeBytes: buffer.length,
    uploadedAt: new Date().toISOString(),
  };
}

export function listCmsUploads(): CmsUploadedFile[] {
  try {
    const entries = fs.readdirSync(CMS_UPLOADS_DIR, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && /^[a-zA-Z0-9._-]+$/.test(e.name))
      .map((e) => {
        const stat = fs.statSync(path.join(CMS_UPLOADS_DIR, e.name));
        return {
          filename: e.name,
          url: `/cms-uploads/${e.name}`,
          sizeBytes: stat.size,
          uploadedAt: stat.mtime.toISOString(),
        };
      })
      .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  } catch {
    return [];
  }
}

export function deleteCmsUpload(filename: string): boolean {
  if (!/^[a-zA-Z0-9._-]+$/.test(filename)) {
    return false;
  }
  const target = path.join(CMS_UPLOADS_DIR, filename);
  if (!fs.existsSync(target)) return false;
  fs.unlinkSync(target);
  return true;
}
