import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { buildRamjiSystemInstruction } from './server/ramjiKnowledge.ts';
import {
  deleteCmsUpload,
  getCmsUploadsDir,
  handleCmsLogin,
  handleCmsLogout,
  handleCmsSessionCheck,
  isEditorAuthenticated,
  listCmsUploads,
  readCmsContent,
  saveCmsImageUpload,
  writeCmsContent,
} from './server/cmsStore.ts';
import {
  buildNewsKnowledgeSnippet,
  createAdminNewsPost,
  deleteAdminNewsPost,
  getPublicNewsBySlugOrId,
  listAdminNews,
  patchAdminNewsFlags,
  queryPublicNews,
  readAllNewsPosts,
  saveNewsAssetUpload,
  updateAdminNewsPost,
} from './server/newsStore.ts';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
    timeout: 15000,
  },
});

function sanitizeHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(-8)
    .filter(
      (item): item is ChatTurn =>
        Boolean(item) &&
        typeof item === 'object' &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0
    )
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 1200),
    }));
}

const HERO_REEL_PAGE_URL =
  'https://www.facebook.com/plugins/video.php?href=' +
  encodeURIComponent('https://www.facebook.com/reel/1528587065369740') +
  '&show_text=false';

let cachedReelVideoUrl = '';
let cachedReelExpiresAt = 0;

async function resolveHeroReelVideoUrl(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cachedReelVideoUrl && Date.now() < cachedReelExpiresAt) {
    return cachedReelVideoUrl;
  }

  const pluginRes = await fetch(HERO_REEL_PAGE_URL, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9',
    },
  });

  if (!pluginRes.ok) {
    throw new Error(`Facebook video plugin returned ${pluginRes.status}`);
  }

  const html = await pluginRes.text();
  const sdMatch = html.match(/"sd_src":"([^"]+)"/);
  const hdMatch = html.match(/"hd_src":"([^"]+)"/);
  const rawEscaped = sdMatch?.[1] || hdMatch?.[1];
  if (!rawEscaped) {
    throw new Error('Could not locate playable video URL from Facebook reel');
  }

  const decoded = JSON.parse(`"${rawEscaped}"`) as string;
  const parsed = new URL(decoded);
  if (parsed.protocol !== 'https:' || !parsed.hostname.endsWith('fbcdn.net')) {
    throw new Error('Unexpected video CDN host');
  }

  cachedReelVideoUrl = decoded;
  cachedReelExpiresAt = Date.now() + 20 * 60 * 1000;
  return decoded;
}

async function startServer() {
  const app = express();

  // Serve CMS-uploaded images from persistent storage
  app.use(
    '/cms-uploads',
    express.static(getCmsUploadsDir(), {
      maxAge: '7d',
      index: false,
    })
  );

  // Larger JSON limit strictly for base64 image uploads
  app.post('/api/cms/upload', express.json({ limit: '12mb' }), (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Editor login required.' });
      return;
    }
    const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
    const filename = typeof req.body?.filename === 'string' ? req.body.filename : 'photo.jpg';
    if (!dataUrl) {
      res.status(400).json({ error: 'No image data provided.' });
      return;
    }
    try {
      const saved = saveCmsImageUpload(dataUrl, filename);
      res.json({ ok: true, file: saved });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to upload image.';
      res.status(400).json({ error: msg });
    }
  });

  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Live CMS Editor API endpoints
  app.get('/api/cms/content', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(readCmsContent());
  });

  app.get('/api/cms/session', handleCmsSessionCheck);
  app.post('/api/cms/login', handleCmsLogin);
  app.post('/api/cms/logout', handleCmsLogout);

  app.put('/api/cms/content', (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Editor login required.' });
      return;
    }
    try {
      const saved = writeCmsContent(req.body);
      res.json({ ok: true, content: saved });
    } catch (err) {
      console.error('CMS save error:', err);
      res.status(500).json({ error: 'Failed to save website updates.' });
    }
  });

  app.get('/api/cms/uploads', (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Editor login required.' });
      return;
    }
    res.json({ files: listCmsUploads() });
  });

  app.delete('/api/cms/uploads/:filename', (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Editor login required.' });
      return;
    }
    const filename = typeof req.params.filename === 'string' ? req.params.filename : '';
    const deleted = deleteCmsUpload(filename);
    if (!deleted) {
      res.status(404).json({ error: 'File not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Upload endpoint for News & Notice Center (supports images up to 8 MB & PDFs up to 15 MB)
  app.post('/api/admin/news/upload', express.json({ limit: '22mb' }), (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Admin login required.' });
      return;
    }
    const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
    const filename = typeof req.body?.filename === 'string' ? req.body.filename : 'file';
    if (!dataUrl) {
      res.status(400).json({ error: 'No file data provided.' });
      return;
    }
    try {
      const saved = saveNewsAssetUpload(dataUrl, filename);
      res.json({ ok: true, file: saved });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to upload file.';
      res.status(400).json({ error: msg });
    }
  });

  // Public News & Notice Center API (database-backed search, category, date filter, sort & pagination)
  app.get('/api/news', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const result = queryPublicNews({
      category: typeof req.query.category === 'string' ? req.query.category : undefined,
      q: typeof req.query.q === 'string' ? req.query.q : undefined,
      from: typeof req.query.from === 'string' ? req.query.from : undefined,
      to: typeof req.query.to === 'string' ? req.query.to : undefined,
      sort: typeof req.query.sort === 'string' ? req.query.sort : undefined,
      page: typeof req.query.page === 'string' ? Number(req.query.page) : undefined,
      limit: typeof req.query.limit === 'string' ? Number(req.query.limit) : undefined,
    });
    res.json(result);
  });

  app.get('/api/news/:slug', (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    const slug = typeof req.params.slug === 'string' ? req.params.slug : '';
    const detail = getPublicNewsBySlugOrId(slug);
    if (!detail) {
      res.status(404).json({ error: 'Article not found.' });
      return;
    }
    res.json(detail);
  });

  // Protected News & Notice Center Admin CMS API
  app.get('/api/admin/news', (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Admin login required.' });
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    res.json(
      listAdminNews({
        status: typeof req.query.status === 'string' ? req.query.status : undefined,
        category: typeof req.query.category === 'string' ? req.query.category : undefined,
        q: typeof req.query.q === 'string' ? req.query.q : undefined,
      })
    );
  });

  app.get('/api/admin/news/uploads', (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Admin login required.' });
      return;
    }
    res.json({ files: listCmsUploads() });
  });

  app.post('/api/admin/news', express.json({ limit: '512kb' }), (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Admin login required.' });
      return;
    }
    try {
      const created = createAdminNewsPost((req.body || {}) as Record<string, unknown>);
      res.status(201).json({ ok: true, post: created });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to create post.';
      res.status(400).json({ error: msg });
    }
  });

  app.put('/api/admin/news/:id', express.json({ limit: '512kb' }), (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Admin login required.' });
      return;
    }
    try {
      const id = typeof req.params.id === 'string' ? req.params.id : '';
      const updated = updateAdminNewsPost(id, (req.body || {}) as Record<string, unknown>);
      if (!updated) {
        res.status(404).json({ error: 'Post not found.' });
        return;
      }
      res.json({ ok: true, post: updated });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to update post.';
      res.status(400).json({ error: msg });
    }
  });

  app.patch('/api/admin/news/:id/status', (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Admin login required.' });
      return;
    }
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const updated = patchAdminNewsFlags(id, (req.body || {}) as Record<string, unknown>);
    if (!updated) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    res.json({ ok: true, post: updated });
  });

  app.delete('/api/admin/news/:id', (req: Request, res: Response) => {
    if (!isEditorAuthenticated(req)) {
      res.status(401).json({ error: 'Admin login required.' });
      return;
    }
    const id = typeof req.params.id === 'string' ? req.params.id : '';
    const deleted = deleteAdminNewsPost(id);
    if (!deleted) {
      res.status(404).json({ error: 'Post not found.' });
      return;
    }
    res.json({ ok: true });
  });

  // Dynamic sitemap including all published News & Notice articles
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const base = 'https://maninagendrasinghfoundation.in';
    const staticUrls = ['/', '/#about', '/#news', '/#projects', '/#khel-mahotsav', '/#donate', '/#contact'];
    const posts = readAllNewsPosts().filter((p) => p.status === 'published');
    const xmlEntries = [
      ...staticUrls.map(
        (u) => `  <url>\n    <loc>${base}${u}</loc>\n    <changefreq>daily</changefreq>\n    <priority>${u === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
      ),
      ...posts.map(
        (p) =>
          `  <url>\n    <loc>${base}/news/${encodeURIComponent(p.slug)}</loc>\n    <lastmod>${p.publicationDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
      ),
    ];
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlEntries.join('\n')}\n</urlset>\n`);
  });

  app.get('/api/hero-video', async (req: Request, res: Response) => {
    try {
      const rangeHeader = typeof req.headers.range === 'string' ? req.headers.range : undefined;
      let videoUrl = await resolveHeroReelVideoUrl(false);

      const fetchUpstream = (url: string) =>
        fetch(url, {
          headers: rangeHeader ? { Range: rangeHeader } : undefined,
        });

      let upstream = await fetchUpstream(videoUrl);
      if (upstream.status === 403 || upstream.status === 410) {
        videoUrl = await resolveHeroReelVideoUrl(true);
        upstream = await fetchUpstream(videoUrl);
      }

      if (!upstream.ok && upstream.status !== 206) {
        res.status(502).end();
        return;
      }

      res.status(upstream.status);
      const copyHeaders = ['content-type', 'content-length', 'content-range', 'accept-ranges'];
      for (const h of copyHeaders) {
        const val = upstream.headers.get(h);
        if (val) res.setHeader(h, val);
      }
      res.setHeader('Cache-Control', 'public, max-age=900');

      if (!upstream.body) {
        res.end();
        return;
      }

      const nodeStream = Readable.fromWeb(
        upstream.body as Parameters<typeof Readable.fromWeb>[0]
      );
      req.on('close', () => {
        nodeStream.destroy();
      });
      nodeStream.on('error', () => {
        if (!res.headersSent) res.status(502);
        res.end();
      });
      nodeStream.pipe(res);
    } catch (err) {
      console.error('Hero video stream error:', err);
      if (!res.headersSent) {
        res.status(502).json({ error: 'Unable to load video stream right now.' });
      }
    }
  });

  app.post('/api/ramji/chat', async (req: Request, res: Response) => {
    const body = req.body as { message?: unknown; history?: unknown; uiLang?: unknown } | undefined;
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message) {
      res.status(400).json({ error: 'Please enter a question for Ramji.' });
      return;
    }

    if (message.length > 1500) {
      res.status(400).json({ error: 'Message is too long. Please keep it under 1500 characters.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured in Settings > Secrets. Please add your API key to enable Ramji.',
      });
      return;
    }

    const history = sanitizeHistory(body?.history);
    const uiLang = body?.uiLang === 'hi' ? 'hi' : 'en';

    const transcriptParts: string[] = [];
    if (history.length > 0) {
      transcriptParts.push('Previous conversation context:');
      for (const turn of history) {
        transcriptParts.push(`${turn.role === 'user' ? 'Visitor' : 'Ramji'}: ${turn.text}`);
      }
      transcriptParts.push('');
    }
    transcriptParts.push(`Website UI language currently selected by visitor: ${uiLang}`);
    transcriptParts.push(
      'IMPORTANT: Match the language of the visitor’s current message (Hindi/Hinglish -> polite Hindi Devanagari; English -> polite English). Keep answers concise, warm, and fast to read.'
    );
    transcriptParts.push(`Visitor's current question: ${message}`);

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const writeSse = (payload: Record<string, unknown>) => {
      if (!res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    try {
      const liveCms = readCmsContent();
      const newsSnippet = buildNewsKnowledgeSnippet();
      const combinedKnowledge = [
        liveCms.ramjiCustomKnowledge?.trim() || '',
        newsSnippet ? `LATEST OFFICIAL NEWS & NOTICES (#news):\n${newsSnippet}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');
      const systemInstruction = buildRamjiSystemInstruction(combinedKnowledge);
      const stream = await ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: transcriptParts.join('\n'),
        system_instruction: systemInstruction,
        stream: true,
        store: false,
      });

      let emittedAnyText = false;
      for await (const event of stream) {
        if (res.writableEnded) break;
        if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
          emittedAnyText = true;
          writeSse({ delta: event.delta.text });
        }
      }

      if (!emittedAnyText) {
        writeSse({
          error: 'Ramji could not generate a response right now. Please try asking again.',
        });
      } else {
        writeSse({ done: true });
      }
      res.end();
    } catch (error: unknown) {
      const rawMessage = error instanceof Error ? error.message : String(error);
      console.error('Ramji Gemini API error:', rawMessage);

      const lower = rawMessage.toLowerCase();
      let friendlyError = 'Unable to reach Ramji service right now. Please try again shortly.';
      if (lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key')) {
        friendlyError =
          'Gemini API key permission error. Please verify your API key in Settings > Secrets.';
      } else if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
        friendlyError =
          'Gemini API request rate limit is temporarily reached. Please try again in a few seconds.';
      }

      writeSse({ error: friendlyError });
      res.end();
    }
  });

  const distDir = path.resolve(import.meta.dirname, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  const isDev = process.env.NODE_ENV === 'development' || !fs.existsSync(distIndex);

  if (isDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('/news/:slug', (req: Request, res: Response) => {
      const rawSlug = typeof req.params.slug === 'string' ? req.params.slug : '';
      const detail = getPublicNewsBySlugOrId(rawSlug);
      let html = fs.readFileSync(distIndex, 'utf8');
      if (detail) {
        const escapeAttr = (s: string) =>
          s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const p = detail.post;
        const pageTitle = escapeAttr(`${p.titleHi} | Mani Nagendra Singh Foundation`);
        const pageDesc = escapeAttr(p.shortDescriptionHi || p.shortDescriptionEn || p.titleEn);
        const pageUrl = `https://maninagendrasinghfoundation.in/news/${encodeURIComponent(p.slug)}`;
        const imgUrl = p.featuredImage.startsWith('http')
          ? p.featuredImage
          : `https://maninagendrasinghfoundation.in${p.featuredImage.startsWith('/') ? '' : '/'}${p.featuredImage}`;
        html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${pageTitle}</title>`);
        html = html.replace(
          /<meta\s+property="og:title"[^>]*>/,
          `<meta property="og:title" content="${pageTitle}" />`
        );
        html = html.replace(
          /<meta\s+property="og:description"[^>]*>/,
          `<meta property="og:description" content="${pageDesc}" />`
        );
        html = html.replace(
          /<meta\s+property="og:url"[^>]*>/,
          `<meta property="og:url" content="${escapeAttr(pageUrl)}" />`
        );
        html = html.replace(
          /<meta\s+property="og:image"[^>]*>/,
          `<meta property="og:image" content="${escapeAttr(imgUrl)}" />`
        );
        html = html.replace(
          /<link\s+rel="canonical"[^>]*>/,
          `<link rel="canonical" href="${escapeAttr(pageUrl)}" />`
        );
      }
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.send(html);
    });
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
