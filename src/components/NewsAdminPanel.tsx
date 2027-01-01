import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Edit3,
  Eye,
  FileText,
  ImagePlus,
  Lock,
  LogOut,
  Megaphone,
  Newspaper,
  Pin,
  Plus,
  Save,
  Search,
  Send,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  formatFileSize,
  formatNewsDate,
  getNewsArticleHash,
  getNewsCategoryMeta,
  NEWS_CATEGORIES,
  slugifyNewsTitle,
  type NewsAdminListResponse,
  type NewsCategoryId,
  type NewsPdfAttachment,
  type NewsPost,
  type NewsPostStatus,
} from '../types/news';
import {
  createAdminPost,
  deleteAdminPost,
  fetchAdminNews,
  patchAdminPostFlags,
  updateAdminPost,
  uploadNewsAsset,
} from '../utils/newsApi';
import { navigateToHash } from '../utils/routes';

interface NewsAdminPanelProps {
  lang: 'en' | 'hi';
}

interface PostFormState {
  titleHi: string;
  titleEn: string;
  slug: string;
  category: NewsCategoryId;
  shortDescriptionHi: string;
  shortDescriptionEn: string;
  contentHi: string;
  contentEn: string;
  featuredImage: string;
  galleryImages: string[];
  videoUrl: string;
  pdfAttachments: NewsPdfAttachment[];
  authorHi: string;
  authorEn: string;
  locationHi: string;
  locationEn: string;
  publicationDate: string;
  eventDate: string;
  scheduledAt: string;
  status: NewsPostStatus;
  isPinned: boolean;
  isFeatured: boolean;
  isImportant: boolean;
  tagsText: string;
}

function emptyForm(presetCategory: NewsCategoryId = 'latest-news'): PostFormState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    titleHi: '',
    titleEn: '',
    slug: '',
    category: presetCategory,
    shortDescriptionHi: '',
    shortDescriptionEn: '',
    contentHi: '',
    contentEn: '',
    featuredImage: '',
    galleryImages: [],
    videoUrl: '',
    pdfAttachments: [],
    authorHi: 'फाउंडेशन कार्यालय, गोटेगाँव',
    authorEn: 'Foundation Office, Gotegaon',
    locationHi: 'गोटेगाँव, नरसिंहपुर (म.प्र.)',
    locationEn: 'Gotegaon, Narsinghpur (M.P.)',
    publicationDate: today,
    eventDate: '',
    scheduledAt: '',
    status: 'draft',
    isPinned: presetCategory === 'important-notices',
    isFeatured: false,
    isImportant: presetCategory === 'important-notices',
    tagsText: '',
  };
}

function postToForm(post: NewsPost): PostFormState {
  return {
    titleHi: post.titleHi,
    titleEn: post.titleEn,
    slug: post.slug,
    category: post.category,
    shortDescriptionHi: post.shortDescriptionHi,
    shortDescriptionEn: post.shortDescriptionEn,
    contentHi: post.contentHi,
    contentEn: post.contentEn,
    featuredImage: post.featuredImage,
    galleryImages: [...(post.galleryImages || [])],
    videoUrl: post.videoUrl || '',
    pdfAttachments: [...(post.pdfAttachments || [])],
    authorHi: post.authorHi,
    authorEn: post.authorEn,
    locationHi: post.locationHi || '',
    locationEn: post.locationEn || '',
    publicationDate: post.publicationDate,
    eventDate: post.eventDate || '',
    scheduledAt: post.scheduledAt ? post.scheduledAt.slice(0, 16) : '',
    status: post.status,
    isPinned: post.isPinned,
    isFeatured: post.isFeatured,
    isImportant: post.isImportant,
    tagsText: (post.tags || []).join(', '),
  };
}

const STATUS_BADGE: Record<NewsPostStatus, { hi: string; en: string; cls: string }> = {
  published: { hi: 'प्रकाशित', en: 'Published', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  draft: { hi: 'ड्राफ्ट', en: 'Draft', cls: 'bg-stone-100 text-stone-700 border-stone-300' },
  scheduled: { hi: 'निर्धारित', en: 'Scheduled', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  archived: { hi: 'संग्रहीत', en: 'Archived', cls: 'bg-slate-100 text-slate-600 border-slate-300' },
};

export function NewsAdminPanel({ lang }: NewsAdminPanelProps) {
  const isHi = lang === 'hi';
  const [authChecked, setAuthChecked] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginBusy, setLoginBusy] = useState(false);

  const [listData, setListData] = useState<NewsAdminListResponse | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCat, setFilterCat] = useState('all');
  const [filterQ, setFilterQ] = useState('');
  const [loadingList, setLoadingList] = useState(false);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PostFormState>(emptyForm('latest-news'));
  const [saveBusy, setSaveBusy] = useState(false);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [toast, setToast] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  const showToast = (kind: 'ok' | 'err', text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    fetch('/api/cms/session', { cache: 'no-store', credentials: 'same-origin' })
      .then((r) => r.json())
      .then((data: { configured?: boolean; authenticated?: boolean }) => {
        setConfigured(data.configured !== false);
        setAuthenticated(Boolean(data.authenticated));
      })
      .catch(() => {})
      .finally(() => setAuthChecked(true));
  }, []);

  const loadPosts = async () => {
    setLoadingList(true);
    try {
      const res = await fetchAdminNews({
        status: filterStatus,
        category: filterCat,
        q: filterQ,
      });
      setListData(res);
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Failed to load posts');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      void loadPosts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated, filterStatus, filterCat, filterQ]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginBusy(true);
    setLoginError(null);
    try {
      const res = await fetch('/api/cms/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { authenticated?: boolean; error?: string };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error || 'Incorrect password');
        return;
      }
      setAuthenticated(true);
      setPassword('');
      window.dispatchEvent(new CustomEvent('mnsf-cms-auth-changed', { detail: { authenticated: true } }));
    } catch {
      setLoginError('Network error while logging in.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/cms/logout', { method: 'POST', credentials: 'same-origin' });
    setAuthenticated(false);
    setListData(null);
    window.dispatchEvent(new CustomEvent('mnsf-cms-auth-changed', { detail: { authenticated: false } }));
  };

  const startCreate = (cat: NewsCategoryId) => {
    setEditingId(null);
    setForm(emptyForm(cat));
    setPreviewMode(false);
    setEditorOpen(true);
  };

  const startEdit = (post: NewsPost) => {
    setEditingId(post.id);
    setForm(postToForm(post));
    setPreviewMode(false);
    setEditorOpen(true);
  };

  const handleUploadFeatured = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadBusy(true);
    try {
      const uploaded = await uploadNewsAsset(file);
      if (uploaded.kind !== 'image') {
        throw new Error('Please choose an image file for the featured thumbnail.');
      }
      setForm((prev) => ({ ...prev, featuredImage: uploaded.url }));
      showToast('ok', isHi ? 'फ़ीचर्ड इमेज अपलोड हो गई।' : 'Featured image uploaded.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadBusy(false);
      e.target.value = '';
    }
  };

  const handleUploadGallery = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadBusy(true);
    try {
      const urls: string[] = [];
      for (const file of files) {
        const uploaded = await uploadNewsAsset(file);
        if (uploaded.kind === 'image') urls.push(uploaded.url);
      }
      setForm((prev) => ({
        ...prev,
        featuredImage: prev.featuredImage || urls[0] || '',
        galleryImages: [...prev.galleryImages, ...urls],
      }));
      showToast('ok', isHi ? `${urls.length} फ़ोटो गैलरी में जोड़ी गईं।` : `${urls.length} photo(s) added.`);
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploadBusy(false);
      e.target.value = '';
    }
  };

  const handleUploadPdf = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadBusy(true);
    try {
      const uploaded = await uploadNewsAsset(file);
      if (uploaded.kind !== 'pdf') {
        throw new Error('Please choose a PDF file.');
      }
      setForm((prev) => ({
        ...prev,
        pdfAttachments: [
          ...prev.pdfAttachments,
          {
            id: `pdf-${Date.now()}`,
            name: file.name,
            url: uploaded.url,
            sizeBytes: uploaded.sizeBytes,
          },
        ],
      }));
      showToast('ok', isHi ? 'PDF दस्तावेज़ संलग्न हो गया।' : 'PDF attached.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'PDF upload failed');
    } finally {
      setUploadBusy(false);
      e.target.value = '';
    }
  };

  const savePost = async (overrideStatus?: NewsPostStatus) => {
    const targetStatus = overrideStatus || form.status;
    if (!form.titleHi.trim() && !form.titleEn.trim()) {
      showToast('err', isHi ? 'कृपया पोस्ट का शीर्षक लिखें।' : 'Please enter a post title.');
      return;
    }
    if (targetStatus === 'scheduled' && !form.scheduledAt) {
      showToast(
        'err',
        isHi ? 'शेड्यूल प्रकाशन हेतु तिथि और समय चुनें।' : 'Please choose a scheduled date and time.'
      );
      return;
    }

    setSaveBusy(true);
    try {
      const payload: Partial<NewsPost> = {
        titleHi: form.titleHi.trim(),
        titleEn: form.titleEn.trim(),
        slug: form.slug.trim() || slugifyNewsTitle(form.titleEn || form.titleHi),
        category: form.category,
        shortDescriptionHi: form.shortDescriptionHi.trim(),
        shortDescriptionEn: form.shortDescriptionEn.trim(),
        contentHi: form.contentHi.trim(),
        contentEn: form.contentEn.trim(),
        featuredImage: form.featuredImage.trim(),
        galleryImages: form.galleryImages,
        videoUrl: form.videoUrl.trim() || undefined,
        pdfAttachments: form.pdfAttachments,
        authorHi: form.authorHi.trim(),
        authorEn: form.authorEn.trim(),
        locationHi: form.locationHi.trim(),
        locationEn: form.locationEn.trim(),
        publicationDate: form.publicationDate,
        eventDate: form.eventDate || '',
        scheduledAt: targetStatus === 'scheduled' ? form.scheduledAt : undefined,
        status: targetStatus,
        isPinned: form.isPinned,
        isFeatured: form.isFeatured,
        isImportant: form.isImportant,
        tags: form.tagsText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await updateAdminPost(editingId, payload);
        showToast('ok', isHi ? 'पोस्ट सफलतापूर्वक अपडेट हो गई!' : 'Post updated successfully!');
      } else {
        await createAdminPost(payload);
        showToast('ok', isHi ? 'नई पोस्ट सफलतापूर्वक सेव हो गई!' : 'New post saved successfully!');
      }
      setEditorOpen(false);
      await loadPosts();
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaveBusy(false);
    }
  };

  const quickToggle = async (
    post: NewsPost,
    patch: Partial<{ status: NewsPostStatus; isPinned: boolean; isFeatured: boolean }>
  ) => {
    try {
      await patchAdminPostFlags(post.id, patch);
      await loadPosts();
      showToast('ok', isHi ? 'स्थिती अपडेट की गई।' : 'Post updated.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Update failed');
    }
  };

  const handleDelete = async (post: NewsPost) => {
    const ok = window.confirm(
      isHi
        ? `क्या आप वाकई "${post.titleHi}" को स्थायी रूप से हटाना चाहते हैं?`
        : `Delete "${post.titleEn}" permanently?`
    );
    if (!ok) return;
    try {
      await deleteAdminPost(post.id);
      await loadPosts();
      showToast('ok', isHi ? 'पोस्ट हटा दी गई।' : 'Post deleted.');
    } catch (err) {
      showToast('err', err instanceof Error ? err.message : 'Delete failed');
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-stone-600 text-sm">
        {isHi ? 'जाँच की जा रही है...' : 'Checking session...'}
      </div>
    );
  }

  if (!authenticated) {
    return (
      <section className="min-h-[75vh] bg-[#FAFAFA] flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-md rounded-2xl bg-white border border-stone-200 shadow-lg overflow-hidden">
          <div className="bg-[#1A237E] text-white px-6 py-5 space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FFE082]">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? 'सुरक्षित संपादक लॉगिन' : 'Secure Admin Login'}</span>
            </div>
            <h1 className="text-xl font-extrabold">
              {isHi ? 'समाचार एवं सूचना CMS पैनल' : 'News & Notice CMS Panel'}
            </h1>
          </div>

          <form onSubmit={handleLogin} className="p-6 space-y-4">
            {!configured && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                {isHi
                  ? 'सर्वर पर ADMIN_EDITOR_PASSWORD सेट नहीं है। कृपया Environment Variables में पासवर्ड जोड़ें।'
                  : 'ADMIN_EDITOR_PASSWORD is not configured on the server yet.'}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-700">
                {isHi ? 'आधिकारिक संपादक पासवर्ड' : 'Official Editor Password'}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1A237E]/30 focus:border-[#1A237E]"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-[#B91C1C] font-semibold">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginBusy || !configured}
              className="w-full py-2.5 rounded-lg bg-[#E65100] hover:bg-[#BF360C] text-white text-sm font-bold cursor-pointer disabled:opacity-50 transition-colors"
            >
              {loginBusy ? (isHi ? 'लॉगिन हो रहा...' : 'Signing in...') : isHi ? 'लॉगिन करें' : 'Sign In'}
            </button>

            <button
              type="button"
              onClick={() => navigateToHash('#news')}
              className="w-full py-2 text-xs font-semibold text-stone-600 hover:text-[#1A237E] cursor-pointer"
            >
              ← {isHi ? 'समाचार केंद्र पर वापस जाएँ' : 'Back to News Center'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F5F6FA] pb-16">
      {/* Admin Top Bar */}
      <div className="bg-[#1A237E] text-white border-b-4 border-[#FFB300]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => navigateToHash('#news')}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#FFE082] hover:text-white mb-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              {isHi ? 'लाइव समाचार केंद्र देखें' : 'View Live News Center'}
            </button>
            <h1 className="text-xl sm:text-2xl font-extrabold">
              {isHi ? 'समाचार एवं सूचना CMS (Admin Panel)' : 'News & Notice Publishing CMS'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => startCreate('latest-news')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E65100] hover:bg-[#BF360C] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? 'नया समाचार' : 'New News'}</span>
            </button>
            <button
              type="button"
              onClick={() => startCreate('important-notices')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFB300] hover:bg-[#FFA000] text-[#1A237E] text-xs font-extrabold cursor-pointer"
            >
              <Megaphone className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? 'नई सूचना' : 'New Notice'}</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isHi ? 'लॉगआउट' : 'Logout'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Toast */}
        {toast && (
          <div
            className={`px-4 py-3 rounded-xl text-sm font-bold border shadow-sm flex items-center justify-between ${
              toast.kind === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-[#B91C1C]'
            }`}
          >
            <span>{toast.text}</span>
            <button type="button" onClick={() => setToast(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* KPI Cards */}
        {listData && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: isHi ? 'कुल पोस्ट' : 'Total', val: listData.counts.all, cls: 'text-[#1A237E]' },
              { label: isHi ? 'प्रकाशित' : 'Published', val: listData.counts.published, cls: 'text-emerald-700' },
              { label: isHi ? 'ड्राफ्ट' : 'Drafts', val: listData.counts.draft, cls: 'text-stone-700' },
              { label: isHi ? 'निर्धारित' : 'Scheduled', val: listData.counts.scheduled, cls: 'text-amber-700' },
              { label: isHi ? 'संग्रहीत' : 'Archived', val: listData.counts.archived, cls: 'text-slate-600' },
              { label: isHi ? 'पिन की गई' : 'Pinned', val: listData.counts.pinned, cls: 'text-[#E65100]' },
            ].map((k) => (
              <div key={k.label} className="rounded-xl bg-white border border-stone-200 p-3.5 text-center shadow-xs">
                <p className={`text-2xl font-extrabold tabular-nums ${k.cls}`}>{k.val}</p>
                <p className="text-[11px] font-semibold text-stone-500 mt-0.5">{k.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-xl border border-stone-200 p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={filterQ}
              onChange={(e) => setFilterQ(e.target.value)}
              placeholder={isHi ? 'शीर्षक से खोजें...' : 'Search posts...'}
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-stone-300 text-sm"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm font-semibold"
          >
            <option value="all">{isHi ? 'सभी स्थितियाँ' : 'All Statuses'}</option>
            <option value="published">{isHi ? 'प्रकाशित' : 'Published'}</option>
            <option value="draft">{isHi ? 'ड्राफ्ट' : 'Draft'}</option>
            <option value="scheduled">{isHi ? 'निर्धारित (Scheduled)' : 'Scheduled'}</option>
            <option value="archived">{isHi ? 'संग्रहीत (Archived)' : 'Archived'}</option>
          </select>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm font-semibold"
          >
            <option value="all">{isHi ? 'सभी कैटेगरी' : 'All Categories'}</option>
            {NEWS_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {isHi ? c.labelHi : c.labelEn}
              </option>
            ))}
          </select>
        </div>

        {/* Posts Table */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 font-bold">
                <tr>
                  <th className="px-4 py-3">{isHi ? 'पोस्ट' : 'Post'}</th>
                  <th className="px-3 py-3">{isHi ? 'कैटेगरी' : 'Category'}</th>
                  <th className="px-3 py-3">{isHi ? 'स्थिति' : 'Status'}</th>
                  <th className="px-3 py-3">{isHi ? 'तिथि' : 'Date'}</th>
                  <th className="px-3 py-3 text-right">{isHi ? 'कार्यवाही' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {loadingList && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-stone-500">
                      {isHi ? 'लोड हो रहा है...' : 'Loading posts...'}
                    </td>
                  </tr>
                )}
                {!loadingList && listData && listData.items.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-stone-500">
                      {isHi ? 'कोई पोस्ट नहीं मिली।' : 'No posts found.'}
                    </td>
                  </tr>
                )}
                {!loadingList &&
                  listData?.items.map((post) => {
                    const cMeta = getNewsCategoryMeta(post.category);
                    const sMeta = STATUS_BADGE[post.status];
                    return (
                      <tr key={post.id} className="hover:bg-stone-50/70">
                        <td className="px-4 py-3 max-w-xs">
                          <div className="flex items-center gap-3">
                            <img
                              src={post.featuredImage}
                              alt=""
                              className="w-14 h-10 rounded object-cover bg-stone-100 shrink-0 border border-stone-200"
                            />
                            <div className="min-w-0">
                              <p className="font-bold text-[#1A237E] line-clamp-1">
                                {isHi ? post.titleHi : post.titleEn}
                              </p>
                              <p className="text-[11px] text-stone-500 truncate">
                                /{post.slug} · {post.viewCount} {isHi ? 'व्यूज' : 'views'}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${cMeta.badgeBg} ${cMeta.badgeText} ${cMeta.badgeBorder}`}>
                            {isHi ? cMeta.shortHi : cMeta.shortEn}
                          </span>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${sMeta.cls}`}>
                            {isHi ? sMeta.hi : sMeta.en}
                          </span>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-xs text-stone-600 tabular-nums">
                          {formatNewsDate(post.publicationDate, lang)}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              title={post.isPinned ? 'Unpin' : 'Pin'}
                              onClick={() => void quickToggle(post, { isPinned: !post.isPinned })}
                              className={`p-1.5 rounded cursor-pointer border ${
                                post.isPinned
                                  ? 'bg-[#E65100] text-white border-[#E65100]'
                                  : 'bg-white text-stone-500 border-stone-200 hover:border-[#E65100]'
                              }`}
                            >
                              <Pin className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              title={post.isFeatured ? 'Unfeature' : 'Feature'}
                              onClick={() => void quickToggle(post, { isFeatured: !post.isFeatured })}
                              className={`p-1.5 rounded cursor-pointer border ${
                                post.isFeatured
                                  ? 'bg-[#FFB300] text-[#1A237E] border-[#FFB300]'
                                  : 'bg-white text-stone-500 border-stone-200 hover:border-[#FFB300]'
                              }`}
                            >
                              <Star className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              title={post.status === 'published' ? 'Unpublish' : 'Publish'}
                              onClick={() =>
                                void quickToggle(post, {
                                  status: post.status === 'published' ? 'draft' : 'published',
                                })
                              }
                              className="p-1.5 rounded cursor-pointer border bg-white text-emerald-700 border-stone-200 hover:border-emerald-500"
                            >
                              {post.status === 'published' ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                <Send className="w-3.5 h-3.5" />
                              )}
                            </button>
                            {post.status === 'published' && (
                              <button
                                type="button"
                                title="View Live"
                                onClick={() => navigateToHash(getNewsArticleHash(post.slug))}
                                className="p-1.5 rounded cursor-pointer border bg-white text-[#1A237E] border-stone-200 hover:border-[#1A237E]"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              title="Edit"
                              onClick={() => startEdit(post)}
                              className="p-1.5 rounded cursor-pointer border bg-white text-[#1A237E] border-stone-200 hover:border-[#1A237E]"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              title="Delete"
                              onClick={() => void handleDelete(post)}
                              className="p-1.5 rounded cursor-pointer border bg-white text-[#B91C1C] border-stone-200 hover:border-[#B91C1C]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create / Edit Post Modal */}
      {editorOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-xs flex items-start justify-center overflow-y-auto p-3 sm:p-6"
          onClick={() => setEditorOpen(false)}
        >
          <div
            className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1A237E] text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-[#FFB300]" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-extrabold">
                  {editingId
                    ? isHi
                      ? 'पोस्ट संपादित करें'
                      : 'Edit Post'
                    : isHi
                      ? 'नई समाचार / सूचना प्रकाशित करें'
                      : 'Create New News / Notice'}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewMode((p) => !p)}
                  className="px-3 py-1 rounded bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
                >
                  {previewMode ? (isHi ? 'एडिटर' : 'Editor') : isHi ? 'प्रीव्यू' : 'Preview'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="w-8 h-8 rounded bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {previewMode ? (
              <div className="p-6 space-y-4">
                {form.featuredImage && (
                  <img
                    src={form.featuredImage}
                    alt=""
                    className="w-full max-h-72 object-cover rounded-xl border border-stone-200"
                  />
                )}
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-[#1A237E] border border-indigo-200 text-xs font-bold">
                  {isHi ? getNewsCategoryMeta(form.category).labelHi : getNewsCategoryMeta(form.category).labelEn}
                </span>
                <h3 className="text-2xl font-extrabold text-[#1A237E]">{form.titleHi || form.titleEn}</h3>
                <p className="text-sm font-semibold text-stone-600">{form.shortDescriptionHi || form.shortDescriptionEn}</p>
                <div className="text-sm text-stone-800 whitespace-pre-line leading-relaxed border-t border-stone-200 pt-4">
                  {form.contentHi || form.contentEn}
                </div>
              </div>
            ) : (
              <div className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'शीर्षक (हिंदी) *' : 'Title (Hindi) *'}
                    </label>
                    <input
                      type="text"
                      value={form.titleHi}
                      onChange={(e) => setForm((prev) => ({ ...prev, titleHi: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'शीर्षक (English)' : 'Title (English)'}
                    </label>
                    <input
                      type="text"
                      value={form.titleEn}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          titleEn: e.target.value,
                          slug: editingId ? prev.slug : slugifyNewsTitle(e.target.value),
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'कैटेगरी' : 'Category'}
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, category: e.target.value as NewsCategoryId }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-sm font-semibold"
                    >
                      {NEWS_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {isHi ? c.labelHi : c.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'SEO URL स्लग' : 'SEO URL Slug'}
                    </label>
                    <input
                      type="text"
                      value={form.slug}
                      onChange={(e) => setForm((prev) => ({ ...prev, slug: slugifyNewsTitle(e.target.value) }))}
                      placeholder="auto-generated-from-title"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'प्रकाशन तिथि' : 'Publication Date'}
                    </label>
                    <input
                      type="date"
                      value={form.publicationDate}
                      onChange={(e) => setForm((prev) => ({ ...prev, publicationDate: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'कार्यक्रम तिथि (वैकल्पिक)' : 'Event Date (optional)'}
                    </label>
                    <input
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => setForm((prev) => ({ ...prev, eventDate: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'लेखक / कार्यालय (हिंदी)' : 'Author / Office (Hindi)'}
                    </label>
                    <input
                      type="text"
                      value={form.authorHi}
                      onChange={(e) => setForm((prev) => ({ ...prev, authorHi: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'स्थान (हिंदी)' : 'Location (Hindi)'}
                    </label>
                    <input
                      type="text"
                      value={form.locationHi}
                      onChange={(e) => setForm((prev) => ({ ...prev, locationHi: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'संक्षिप्त विवरण (हिंदी)' : 'Short Description (Hindi)'}
                    </label>
                    <textarea
                      rows={2}
                      value={form.shortDescriptionHi}
                      onChange={(e) => setForm((prev) => ({ ...prev, shortDescriptionHi: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'संक्षिप्त विवरण (English)' : 'Short Description (English)'}
                    </label>
                    <textarea
                      rows={2}
                      value={form.shortDescriptionEn}
                      onChange={(e) => setForm((prev) => ({ ...prev, shortDescriptionEn: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'पूर्ण लेख (हिंदी — **बोल्ड**, ## हेडिंग, - सूची समर्थित)' : 'Full Article (Hindi)'}
                    </label>
                    <textarea
                      rows={7}
                      value={form.contentHi}
                      onChange={(e) => setForm((prev) => ({ ...prev, contentHi: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm leading-relaxed"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'पूर्ण लेख (English)' : 'Full Article (English)'}
                    </label>
                    <textarea
                      rows={7}
                      value={form.contentEn}
                      onChange={(e) => setForm((prev) => ({ ...prev, contentEn: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm leading-relaxed"
                    />
                  </div>
                </div>

                {/* Featured Image & Gallery Upload */}
                <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-[#1A237E]">
                        {isHi ? 'फ़ीचर्ड इमेज / थंबनेल' : 'Featured Image / Thumbnail'}
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={form.featuredImage}
                          onChange={(e) => setForm((prev) => ({ ...prev, featuredImage: e.target.value }))}
                          placeholder="/assets/... or upload"
                          className="flex-1 px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                        />
                        <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#1A237E] text-white text-xs font-bold cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{isHi ? 'अपलोड' : 'Upload'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleUploadFeatured}
                            disabled={uploadBusy}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-[#1A237E]">
                        {isHi ? 'वीडियो लिंक (YouTube / MP4 / FB Video)' : 'Video URL (YouTube / MP4 / FB Video)'}
                      </label>
                      <input
                        type="url"
                        value={form.videoUrl}
                        onChange={(e) => setForm((prev) => ({ ...prev, videoUrl: e.target.value }))}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="w-full px-3 py-2 rounded-lg border border-stone-300 bg-white text-xs"
                      />
                    </div>
                  </div>

                  {/* Multiple Gallery Images */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#1A237E]">
                        {isHi ? `फ़ोटो गैलरी (${form.galleryImages.length})` : `Gallery Images (${form.galleryImages.length})`}
                      </label>
                      <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-stone-300 hover:border-[#E65100] text-xs font-bold text-[#1A237E] cursor-pointer">
                        <ImagePlus className="w-3.5 h-3.5 text-[#E65100]" />
                        <span>{isHi ? 'कई फ़ोटो जोड़ें' : 'Add Multiple Images'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleUploadGallery}
                          disabled={uploadBusy}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {form.galleryImages.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {form.galleryImages.map((img, i) => (
                          <div key={`${img}-${i}`} className="relative group">
                            <img src={img} alt="" className="w-16 h-12 rounded object-cover border border-stone-300" />
                            <button
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({
                                  ...prev,
                                  galleryImages: prev.galleryImages.filter((_, idx) => idx !== i),
                                }))
                              }
                              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#B91C1C] text-white inline-flex items-center justify-center cursor-pointer"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* PDF Attachments */}
                  <div className="space-y-2 pt-2 border-t border-stone-200">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-emerald-800">
                        {isHi ? 'PDF प्रेस विज्ञप्ति / दस्तावेज़' : 'PDF Press Release / Documents'}
                      </label>
                      <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-800 cursor-pointer">
                        <FileText className="w-3.5 h-3.5" />
                        <span>{isHi ? 'PDF अपलोड करें' : 'Attach PDF'}</span>
                        <input
                          type="file"
                          accept="application/pdf,.pdf"
                          onChange={handleUploadPdf}
                          disabled={uploadBusy}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {form.pdfAttachments.length > 0 && (
                      <div className="space-y-1.5">
                        {form.pdfAttachments.map((att) => (
                          <div
                            key={att.id}
                            className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white border border-emerald-200 text-xs"
                          >
                            <span className="truncate font-semibold text-stone-800">
                              {att.name} {att.sizeBytes ? `(${formatFileSize(att.sizeBytes)})` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({
                                  ...prev,
                                  pdfAttachments: prev.pdfAttachments.filter((p) => p.id !== att.id),
                                }))
                              }
                              className="text-[#B91C1C] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Tags, Flags & Scheduling */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'टैग्स (कॉमा से अलग करें)' : 'Tags (comma separated)'}
                    </label>
                    <input
                      type="text"
                      value={form.tagsText}
                      onChange={(e) => setForm((prev) => ({ ...prev, tagsText: e.target.value }))}
                      placeholder="खेल महोत्सव, रक्तदान, गोटेगाँव"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-bold text-stone-700">
                      {isHi ? 'शेड्यूल प्रकाशन समय (वैकल्पिक)' : 'Schedule Publication Date & Time'}
                    </label>
                    <input
                      type="datetime-local"
                      value={form.scheduledAt}
                      onChange={(e) => setForm((prev) => ({ ...prev, scheduledAt: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-1">
                  {[
                    { key: 'isPinned' as const, label: isHi ? 'शीर्ष पर पिन करें (Pin)' : 'Pin Important Notice' },
                    { key: 'isFeatured' as const, label: isHi ? 'फ़ीचर्ड पोस्ट बनाएँ (Featured)' : 'Mark as Featured' },
                    { key: 'isImportant' as const, label: isHi ? 'महत्वपूर्ण टैग (Important)' : 'Mark as Important' },
                  ].map((opt) => (
                    <label key={opt.key} className="inline-flex items-center gap-2 text-xs font-bold text-stone-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form[opt.key]}
                        onChange={(e) => setForm((prev) => ({ ...prev, [opt.key]: e.target.checked }))}
                        className="w-4 h-4 accent-[#E65100]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Action Footer */}
            <div className="px-5 sm:px-6 py-4 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-4 py-2 rounded-lg border border-stone-300 bg-white text-xs font-bold text-stone-700 cursor-pointer"
              >
                {isHi ? 'रद्द करें' : 'Cancel'}
              </button>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={saveBusy}
                  onClick={() => void savePost('draft')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-stone-400 bg-white hover:bg-stone-100 text-xs font-bold text-stone-800 cursor-pointer disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isHi ? 'ड्राफ्ट सेव करें' : 'Save Draft'}</span>
                </button>
                <button
                  type="button"
                  disabled={saveBusy}
                  onClick={() => void savePost('scheduled')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  <CalendarClock className="w-3.5 h-3.5" />
                  <span>{isHi ? 'शेड्यूल करें' : 'Schedule'}</span>
                </button>
                <button
                  type="button"
                  disabled={saveBusy}
                  onClick={() => void savePost('published')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E65100] hover:bg-[#BF360C] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isHi ? 'अभी प्रकाशित करें' : 'Publish Now'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
