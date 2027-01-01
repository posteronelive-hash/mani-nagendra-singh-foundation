import { type ChangeEvent, type FormEvent, useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  Bot,
  CalendarPlus,
  CheckCircle2,
  Download,
  FileText,
  Image as ImageIcon,
  Layers,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  BANK_ACCOUNTS,
  IMPACT_METRICS,
  ORGANIZATION_INFO,
  type BankAccountInfo,
  type ImpactMetric,
} from '../data/foundationData';
import { DEFAULT_HERO_COPY, useCms } from '../context/CmsContext';
import type {
  CmsContentData,
  CmsCustomSection,
  CmsGallerySlide,
  CmsNoticeItem,
  CmsTargetPage,
  CmsUploadedFile,
} from '../types/cms';

interface WebsiteEditorModalProps {
  isOpen: boolean;
  lang: 'en' | 'hi';
  onClose: () => void;
}

type EditorTab = 'general' | 'stats-bank' | 'notices' | 'sections' | 'media' | 'ramji';

const PAGE_OPTIONS: { value: CmsTargetPage; label: string }[] = [
  { value: 'home', label: 'Home (#home)' },
  { value: 'about', label: 'About Us (#about)' },
  { value: 'projects', label: 'Projects (#projects)' },
  { value: 'khel-mahotsav', label: 'Khel Mahotsav (#khel-mahotsav)' },
  { value: 'donate', label: 'Donate (#donate)' },
  { value: 'contact', label: 'Contact (#contact)' },
  { value: 'facebook-feed', label: 'Facebook Live (#facebook-feed)' },
  { value: 'news', label: 'News & Notices (#news)' },
];

function cloneDraft(cms: CmsContentData): CmsContentData {
  return {
    version: cms.version || 1,
    updatedAt: cms.updatedAt || '',
    orgOverrides: { ...(cms.orgOverrides || {}) },
    impactMetrics: (cms.impactMetrics && cms.impactMetrics.length > 0
      ? cms.impactMetrics
      : IMPACT_METRICS
    ).map((m) => ({ ...m })),
    bankAccounts: (cms.bankAccounts && cms.bankAccounts.length > 0
      ? cms.bankAccounts
      : BANK_ACCOUNTS
    ).map((b) => ({ ...b })),
    notices: (cms.notices || []).map((n) => ({ ...n })),
    customSections: (cms.customSections || []).map((s) => ({ ...s })),
    visualSections: structuredClone(cms.visualSections || []),
    customSlides: (cms.customSlides || []).map((sl) => ({ ...sl })),
    ramjiCustomKnowledge: cms.ramjiCustomKnowledge || '',
  };
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

interface ImageFieldProps {
  label: string;
  value?: string;
  onChange: (url: string) => void;
  onUploadFile: (file: File) => Promise<string | null>;
}

function ImageField({ label, value, onChange, onUploadFile }: ImageFieldProps) {
  const [uploading, setUploading] = useState(false);

  const handlePick = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const url = await onUploadFile(file);
      if (url) onChange(url);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="block text-xs font-semibold text-stone-700 mb-1">{label}</label>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/cms-uploads/... or https://..."
          className="flex-1 min-w-[200px] px-3 py-2 text-xs border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1A237E]"
        />
        <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer">
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={handlePick}
            disabled={uploading}
            className="hidden"
          />
        </label>
        {value && (
          <img
            src={value}
            alt="Preview"
            className="w-10 h-10 object-cover rounded border border-stone-200"
          />
        )}
      </div>
    </div>
  );
}

export function WebsiteEditorModal({ isOpen, lang, onClose }: WebsiteEditorModalProps) {
  const isHi = lang === 'hi';
  const { cms, applyCmsContent } = useCms();

  const [checkingSession, setCheckingSession] = useState(true);
  const [serverConfigured, setServerConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<EditorTab>('general');
  const [draft, setDraft] = useState<CmsContentData>(() => cloneDraft(cms));
  const [uploads, setUploads] = useState<CmsUploadedFile[]>([]);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const loadUploads = useCallback(async () => {
    try {
      const res = await fetch('/api/cms/uploads', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { files?: CmsUploadedFile[] };
      setUploads(Array.isArray(data.files) ? data.files : []);
    } catch {
      // Ignore fetch errors
    }
  }, []);

  const checkSession = useCallback(async () => {
    setCheckingSession(true);
    try {
      const res = await fetch('/api/cms/session', { cache: 'no-store' });
      const data = (await res.json()) as { configured?: boolean; authenticated?: boolean };
      setServerConfigured(data.configured !== false);
      setAuthenticated(Boolean(data.authenticated));
      if (data.authenticated) {
        void loadUploads();
      }
    } catch {
      setLoginError('Unable to reach server session endpoint.');
    } finally {
      setCheckingSession(false);
    }
  }, [loadUploads]);

  useEffect(() => {
    if (!isOpen) return;
    setDraft(cloneDraft(cms));
    setStatusMessage(null);
    void checkSession();
  }, [isOpen, cms, checkSession]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch('/api/cms/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { error?: string; authenticated?: boolean };
      if (!res.ok) {
        setLoginError(data.error || 'Login failed.');
        return;
      }
      setPassword('');
      setAuthenticated(true);
      window.dispatchEvent(
        new CustomEvent('mnsf-cms-auth-changed', { detail: { authenticated: true } })
      );
      void loadUploads();
    } catch {
      setLoginError('Network error while signing in.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/cms/logout', { method: 'POST' });
    setAuthenticated(false);
    setStatusMessage(null);
    window.dispatchEvent(
      new CustomEvent('mnsf-cms-auth-changed', { detail: { authenticated: false } })
    );
  };

  const handleSaveLive = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch('/api/cms/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as { error?: string; content?: CmsContentData };
      if (!res.ok || !data.content) {
        setStatusMessage({
          type: 'err',
          text: data.error || 'Failed to publish changes.',
        });
        return;
      }
      applyCmsContent(data.content);
      setDraft(cloneDraft(data.content));
      setStatusMessage({
        type: 'ok',
        text: isHi
          ? 'बदलाव सफलतापूर्वक लाइव वेबसाइट पर सेव हो गए!'
          : 'Changes saved & published live!',
      });
    } catch {
      setStatusMessage({ type: 'err', text: 'Network error while saving.' });
    } finally {
      setSaving(false);
    }
  };

  const handleUploadImage = async (file: File): Promise<string | null> => {
    if (file.size > 8 * 1024 * 1024) {
      setStatusMessage({ type: 'err', text: 'Image must be 8 MB or smaller.' });
      return null;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await fetch('/api/cms/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataUrl, filename: file.name }),
      });
      const data = (await res.json()) as { error?: string; file?: CmsUploadedFile };
      if (!res.ok || !data.file) {
        setStatusMessage({ type: 'err', text: data.error || 'Image upload failed.' });
        return null;
      }
      setUploads((prev) => [data.file!, ...prev]);
      setStatusMessage({
        type: 'ok',
        text: `Uploaded ${data.file.filename} (${data.file.url})`,
      });
      return data.file.url;
    } catch {
      setStatusMessage({ type: 'err', text: 'Failed to upload image.' });
      return null;
    }
  };

  const handleDeleteUpload = async (filename: string) => {
    const res = await fetch(`/api/cms/uploads/${encodeURIComponent(filename)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setUploads((prev) => prev.filter((u) => u.filename !== filename));
    }
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mnsf-website-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as CmsContentData;
      setDraft(cloneDraft(parsed));
      setStatusMessage({
        type: 'ok',
        text: 'Backup loaded into editor. Click "Save & Publish Live" to apply it.',
      });
    } catch {
      setStatusMessage({ type: 'err', text: 'Invalid JSON backup file.' });
    }
  };

  const updateOrg = (key: keyof CmsContentData['orgOverrides'], val: string) => {
    setDraft((prev) => ({
      ...prev,
      orgOverrides: {
        ...prev.orgOverrides,
        [key]: val,
      },
    }));
  };

  const updateMetric = (idx: number, key: keyof ImpactMetric, val: string | number) => {
    setDraft((prev) => {
      const list = [...(prev.impactMetrics || IMPACT_METRICS)];
      list[idx] = { ...list[idx], [key]: val };
      return { ...prev, impactMetrics: list };
    });
  };

  const updateBank = (idx: number, key: keyof BankAccountInfo, val: string) => {
    setDraft((prev) => {
      const list = [...(prev.bankAccounts || BANK_ACCOUNTS)];
      list[idx] = { ...list[idx], [key]: val };
      return { ...prev, bankAccounts: list };
    });
  };

  const addNotice = () => {
    const next: CmsNoticeItem = {
      id: `notice-${Date.now()}`,
      titleHi: 'नई सूचना / कार्यक्रम',
      titleEn: 'New Announcement / Event',
      badgeHi: 'ताज़ा सूचना',
      badgeEn: 'NEW UPDATE',
      dateHi: '',
      dateEn: '',
      locationHi: 'गोटेगांव, नरसिंहपुर',
      locationEn: 'Gotegaon, Narsinghpur',
      descriptionHi: '',
      descriptionEn: '',
      active: true,
    };
    setDraft((prev) => ({ ...prev, notices: [next, ...prev.notices] }));
  };

  const addSection = () => {
    const next: CmsCustomSection = {
      id: `section-${Date.now()}`,
      page: 'home',
      headingHi: 'नया अनुभाग शीर्षक',
      headingEn: 'New Section Heading',
      subheadingHi: 'फाउंडेशन अपडेट',
      subheadingEn: 'Foundation Update',
      bodyHi: '',
      bodyEn: '',
      style: 'saffron',
      active: true,
    };
    setDraft((prev) => ({ ...prev, customSections: [...prev.customSections, next] }));
  };

  const addSlide = (imageUrl = '') => {
    const next: CmsGallerySlide = {
      id: `slide-${Date.now()}`,
      imageUrl,
      titleHi: 'फाउंडेशन झलक',
      titleEn: 'Foundation Highlight',
      subtitleHi: '',
      subtitleEn: '',
      active: true,
    };
    setDraft((prev) => ({ ...prev, customSlides: [next, ...prev.customSlides] }));
  };

  const tabs: { id: EditorTab; label: string; icon: typeof FileText }[] = [
    { id: 'general', label: isHi ? 'टेक्स्ट व संपर्क' : 'Text & Contact', icon: FileText },
    { id: 'stats-bank', label: isHi ? 'आंकड़े व बैंक' : 'Stats & Bank', icon: BarChart3 },
    { id: 'notices', label: isHi ? 'इवेंट्स व सूचनाएं' : 'Events & Notices', icon: CalendarPlus },
    { id: 'sections', label: isHi ? 'नया सेक्शन जोड़ें' : 'Custom Sections', icon: Layers },
    { id: 'media', label: isHi ? 'फोटो व स्लाइडर' : 'Photos & Slider', icon: ImageIcon },
    { id: 'ramji', label: isHi ? 'रामजी AI व बैकअप' : 'Ramji AI & Backup', icon: Bot },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="website-editor-title"
    >
      <div className="bg-white rounded-xl border border-stone-200 shadow-2xl w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-[#1A237E] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#FFB300]" aria-hidden="true" />
            <div>
              <h2 id="website-editor-title" className="text-base sm:text-lg font-bold leading-tight">
                {isHi ? 'लाइव वेबसाइट एडिटर (CMS)' : 'Live Website Editor (CMS)'}
              </h2>
              <p className="text-[11px] text-white/75">
                {isHi
                  ? 'टेक्स्ट, फोटो, इवेंट्स, नए सेक्शन और रामजी AI को यहीं से लाइव अपडेट करें'
                  : 'Edit text, photos, events, custom sections & Ramji AI knowledge live'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {authenticated && (
              <>
                <button
                  type="button"
                  onClick={handleSaveLive}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold bg-[#E65100] hover:bg-[#BF360C] text-white rounded-md transition-colors cursor-pointer disabled:opacity-60"
                >
                  {saving ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{isHi ? 'लाइव सेव करें' : 'Save & Publish Live'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  title={isHi ? 'लॉगआउट' : 'Sign out'}
                  className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close editor"
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        {checkingSession ? (
          <div className="p-10 text-center text-sm text-stone-600">
            {isHi ? 'सेशन जांचा जा रहा है...' : 'Checking editor session...'}
          </div>
        ) : !authenticated ? (
          <div className="p-6 sm:p-10 max-w-md mx-auto w-full">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-full bg-[#1A237E]/10 text-[#1A237E] flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#1A237E]">
                {isHi ? 'वेबसाइट एडिटर लॉगिन' : 'Website Editor Sign In'}
              </h3>
              <p className="mt-1 text-xs text-stone-600">
                {isHi
                  ? 'एडिटर खोलने के लिए अपना एडमिन पासवर्ड दर्ज करें।'
                  : 'Enter your server Admin Editor Password to edit live content.'}
              </p>
            </div>

            {!serverConfigured && (
              <div className="mb-4 p-3 rounded-md bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <code>ADMIN_EDITOR_PASSWORD</code> is not set in server environment variables.
              </div>
            )}

            {loginError && (
              <div className="mb-4 p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  {isHi ? 'एडमिन एडिटर पासवर्ड' : 'Admin Editor Password'}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1A237E]"
                />
              </div>
              <button
                type="submit"
                disabled={loggingIn || !serverConfigured}
                className="w-full py-2.5 text-sm font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md transition-colors cursor-pointer disabled:opacity-50"
              >
                {loggingIn
                  ? isHi
                    ? 'लॉगिन हो रहा है...'
                    : 'Signing in...'
                  : isHi
                    ? 'एडिटर खोलें'
                    : 'Unlock Editor'}
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col min-h-0">
            {/* Tabs */}
            <div className="px-4 py-2 bg-stone-50 border-b border-stone-200 flex items-center gap-1.5 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A237E] text-white'
                        : 'text-stone-700 hover:bg-stone-200/70'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {statusMessage && (
              <div
                className={`mx-5 mt-3 px-3.5 py-2.5 rounded-md text-xs font-medium flex items-center justify-between gap-2 ${
                  statusMessage.type === 'ok'
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {statusMessage.type === 'ok' && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  )}
                  {statusMessage.text}
                </span>
                <button
                  type="button"
                  onClick={() => setStatusMessage(null)}
                  className="text-current/70 hover:text-current cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Tab Panels */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-[#1A237E] mb-3">
                      {isHi ? 'मुख्य हीरो सेक्शन (होम पेज)' : 'Main Hero Section (Home)'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Hero Tagline (Hindi)
                        </label>
                        <input
                          type="text"
                          value={draft.orgOverrides.taglineHi ?? ORGANIZATION_INFO.taglineHi}
                          onChange={(e) => updateOrg('taglineHi', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Hero Tagline (English)
                        </label>
                        <input
                          type="text"
                          value={draft.orgOverrides.taglineEn ?? ORGANIZATION_INFO.taglineEn}
                          onChange={(e) => updateOrg('taglineEn', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Top Kicker Badge (Hindi)
                        </label>
                        <input
                          type="text"
                          value={draft.orgOverrides.heroBadgeHi ?? DEFAULT_HERO_COPY.heroBadgeHi}
                          onChange={(e) => updateOrg('heroBadgeHi', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Top Kicker Badge (English)
                        </label>
                        <input
                          type="text"
                          value={draft.orgOverrides.heroBadgeEn ?? DEFAULT_HERO_COPY.heroBadgeEn}
                          onChange={(e) => updateOrg('heroBadgeEn', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Hero Subtitle (Hindi)
                        </label>
                        <input
                          type="text"
                          value={draft.orgOverrides.heroSubtitleHi ?? DEFAULT_HERO_COPY.heroSubtitleHi}
                          onChange={(e) => updateOrg('heroSubtitleHi', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Hero Subtitle (English)
                        </label>
                        <input
                          type="text"
                          value={draft.orgOverrides.heroSubtitleEn ?? DEFAULT_HERO_COPY.heroSubtitleEn}
                          onChange={(e) => updateOrg('heroSubtitleEn', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Hero Description (Hindi)
                        </label>
                        <textarea
                          rows={3}
                          value={
                            draft.orgOverrides.heroDescriptionHi ??
                            DEFAULT_HERO_COPY.heroDescriptionHi
                          }
                          onChange={(e) => updateOrg('heroDescriptionHi', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Hero Description (English)
                        </label>
                        <textarea
                          rows={3}
                          value={
                            draft.orgOverrides.heroDescriptionEn ??
                            DEFAULT_HERO_COPY.heroDescriptionEn
                          }
                          onChange={(e) => updateOrg('heroDescriptionEn', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <h3 className="text-sm font-bold text-[#1A237E] mb-3">
                      {isHi ? 'संपर्क और सोशल मीडिया विवरण' : 'Contact & Social Details'}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Office Address (Hindi)
                        </label>
                        <textarea
                          rows={2}
                          value={draft.orgOverrides.addressHi ?? ORGANIZATION_INFO.addressHi}
                          onChange={(e) => updateOrg('addressHi', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Office Address (English)
                        </label>
                        <textarea
                          rows={2}
                          value={draft.orgOverrides.address ?? ORGANIZATION_INFO.address}
                          onChange={(e) => updateOrg('address', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Official Email
                        </label>
                        <input
                          type="email"
                          value={draft.orgOverrides.email ?? ORGANIZATION_INFO.email}
                          onChange={(e) => updateOrg('email', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Phone Numbers (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={
                            (draft.orgOverrides.phones ?? ORGANIZATION_INFO.phones).join(', ')
                          }
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              orgOverrides: {
                                ...prev.orgOverrides,
                                phones: e.target.value
                                  .split(',')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          WhatsApp Number (digits only, e.g. 919425467999)
                        </label>
                        <input
                          type="text"
                          value={
                            draft.orgOverrides.whatsappNumber ?? ORGANIZATION_INFO.whatsappNumber
                          }
                          onChange={(e) => updateOrg('whatsappNumber', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          WhatsApp Display (e.g. +91 9425467999)
                        </label>
                        <input
                          type="text"
                          value={
                            draft.orgOverrides.whatsappDisplay ?? ORGANIZATION_INFO.whatsappDisplay
                          }
                          onChange={(e) => updateOrg('whatsappDisplay', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Facebook URL
                        </label>
                        <input
                          type="url"
                          value={draft.orgOverrides.facebookUrl ?? ORGANIZATION_INFO.facebookUrl}
                          onChange={(e) => updateOrg('facebookUrl', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-stone-700 mb-1">
                          Instagram URL
                        </label>
                        <input
                          type="url"
                          value={draft.orgOverrides.instagramUrl ?? ORGANIZATION_INFO.instagramUrl}
                          onChange={(e) => updateOrg('instagramUrl', e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'stats-bank' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-[#1A237E] mb-3">
                      {isHi ? 'प्रभाव आंकड़े (4 मुख्य कार्ड)' : 'Impact Metrics (4 Hero Stats)'}
                    </h3>
                    <div className="space-y-4">
                      {(draft.impactMetrics || IMPACT_METRICS).map((m, idx) => (
                        <div
                          key={m.id}
                          className="p-4 rounded-lg border border-stone-200 bg-stone-50/70 grid grid-cols-1 md:grid-cols-3 gap-3"
                        >
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Numeric Value
                            </label>
                            <input
                              type="number"
                              value={m.value}
                              onChange={(e) => updateMetric(idx, 'value', Number(e.target.value))}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Suffix (e.g. +, km)
                            </label>
                            <input
                              type="text"
                              value={m.suffix}
                              onChange={(e) => updateMetric(idx, 'suffix', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Label (Hindi)
                            </label>
                            <input
                              type="text"
                              value={m.labelHi}
                              onChange={(e) => updateMetric(idx, 'labelHi', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Label (English)
                            </label>
                            <input
                              type="text"
                              value={m.labelEn}
                              onChange={(e) => updateMetric(idx, 'labelEn', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Context (Hindi)
                            </label>
                            <input
                              type="text"
                              value={m.contextHi}
                              onChange={(e) => updateMetric(idx, 'contextHi', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <h3 className="text-sm font-bold text-[#1A237E] mb-3">
                      {isHi ? 'दान व बैंक खाते (80G)' : 'Bank & 80G Donation Accounts'}
                    </h3>
                    <div className="space-y-4">
                      {(draft.bankAccounts || BANK_ACCOUNTS).map((acc, idx) => (
                        <div
                          key={acc.id}
                          className="p-4 rounded-lg border border-stone-200 bg-stone-50/70 grid grid-cols-1 md:grid-cols-2 gap-3"
                        >
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Purpose (Hindi)
                            </label>
                            <input
                              type="text"
                              value={acc.purposeHi}
                              onChange={(e) => updateBank(idx, 'purposeHi', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Purpose (English)
                            </label>
                            <input
                              type="text"
                              value={acc.purposeEn}
                              onChange={(e) => updateBank(idx, 'purposeEn', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Account Name
                            </label>
                            <input
                              type="text"
                              value={acc.accountName}
                              onChange={(e) => updateBank(idx, 'accountName', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Account Number
                            </label>
                            <input
                              type="text"
                              value={acc.accountNumber}
                              onChange={(e) => updateBank(idx, 'accountNumber', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              IFSC Code
                            </label>
                            <input
                              type="text"
                              value={acc.ifsc}
                              onChange={(e) => updateBank(idx, 'ifsc', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white font-mono"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Bank & Branch (Hindi)
                            </label>
                            <input
                              type="text"
                              value={`${acc.bankNameHi} - ${acc.branchHi}`}
                              onChange={(e) => {
                                const [bankPart, ...rest] = e.target.value.split('-');
                                updateBank(idx, 'bankNameHi', (bankPart || '').trim());
                                if (rest.length > 0) {
                                  updateBank(idx, 'branchHi', rest.join('-').trim());
                                }
                              }}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded bg-white"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notices' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-stone-600">
                      {isHi
                        ? 'यहाँ जोड़ी गई सूचनाएं होम पेज पर मुख्य हाइलाइट्स में दिखेंगी।'
                        : 'Active notices/events added here appear prominently on the Home page.'}
                    </p>
                    <button
                      type="button"
                      onClick={addNotice}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isHi ? 'नई सूचना / इवेंट जोड़ें' : 'Add Notice / Event'}</span>
                    </button>
                  </div>

                  {draft.notices.length === 0 && (
                    <div className="p-8 text-center text-xs text-stone-500 border border-dashed border-stone-300 rounded-lg">
                      {isHi
                        ? 'अभी कोई कस्टम सूचना नहीं है। ऊपर दिए बटन से जोड़ें।'
                        : 'No custom notices yet. Click "Add Notice / Event" above.'}
                    </div>
                  )}

                  {draft.notices.map((n, idx) => (
                    <div
                      key={n.id}
                      className="p-4 rounded-lg border border-stone-200 bg-stone-50/70 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <label className="inline-flex items-center gap-2 text-xs font-bold text-[#1A237E]">
                          <input
                            type="checkbox"
                            checked={n.active}
                            onChange={(e) => {
                              const next = [...draft.notices];
                              next[idx] = { ...n, active: e.target.checked };
                              setDraft((p) => ({ ...p, notices: next }));
                            }}
                          />
                          <span>{isHi ? 'वेबसाइट पर दिखाएं (Active)' : 'Visible on site'}</span>
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              notices: p.notices.filter((_, i) => i !== idx),
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-800 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{isHi ? 'हटाएं' : 'Delete'}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Title (Hindi)"
                          value={n.titleHi}
                          onChange={(e) => {
                            const next = [...draft.notices];
                            next[idx] = { ...n, titleHi: e.target.value };
                            setDraft((p) => ({ ...p, notices: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Title (English)"
                          value={n.titleEn}
                          onChange={(e) => {
                            const next = [...draft.notices];
                            next[idx] = { ...n, titleEn: e.target.value };
                            setDraft((p) => ({ ...p, notices: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Date (e.g. 25 दिसंबर 2026)"
                          value={n.dateHi}
                          onChange={(e) => {
                            const next = [...draft.notices];
                            next[idx] = { ...n, dateHi: e.target.value, dateEn: e.target.value };
                            setDraft((p) => ({ ...p, notices: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Location (e.g. गोटेगांव, नरसिंहपुर)"
                          value={n.locationHi}
                          onChange={(e) => {
                            const next = [...draft.notices];
                            next[idx] = {
                              ...n,
                              locationHi: e.target.value,
                              locationEn: e.target.value,
                            };
                            setDraft((p) => ({ ...p, notices: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <textarea
                          rows={2}
                          placeholder="Description (Hindi)"
                          value={n.descriptionHi}
                          onChange={(e) => {
                            const next = [...draft.notices];
                            next[idx] = { ...n, descriptionHi: e.target.value };
                            setDraft((p) => ({ ...p, notices: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <textarea
                          rows={2}
                          placeholder="Description (English)"
                          value={n.descriptionEn}
                          onChange={(e) => {
                            const next = [...draft.notices];
                            next[idx] = { ...n, descriptionEn: e.target.value };
                            setDraft((p) => ({ ...p, notices: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Button Label (e.g. जानकारी देखें)"
                          value={n.ctaLabelHi || ''}
                          onChange={(e) => {
                            const next = [...draft.notices];
                            next[idx] = {
                              ...n,
                              ctaLabelHi: e.target.value,
                              ctaLabelEn: e.target.value,
                            };
                            setDraft((p) => ({ ...p, notices: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Button Link (e.g. #contact or https://...)"
                          value={n.ctaLink || ''}
                          onChange={(e) => {
                            const next = [...draft.notices];
                            next[idx] = { ...n, ctaLink: e.target.value };
                            setDraft((p) => ({ ...p, notices: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                      </div>

                      <ImageField
                        label={isHi ? 'सूचना / पोस्टर फोटो (वैकल्पिक)' : 'Notice / Poster Image'}
                        value={n.imageUrl}
                        onChange={(url) => {
                          const next = [...draft.notices];
                          next[idx] = { ...n, imageUrl: url };
                          setDraft((p) => ({ ...p, notices: next }));
                        }}
                        onUploadFile={handleUploadImage}
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'sections' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-stone-600">
                      {isHi
                        ? 'किसी भी पेज (होम, हमारे बारे में, खेल महोत्सव, दान आदि) पर नया सेक्शन जोड़ें।'
                        : 'Add custom content sections to any page of your website.'}
                    </p>
                    <button
                      type="button"
                      onClick={addSection}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isHi ? 'नया सेक्शन जोड़ें' : 'Add Custom Section'}</span>
                    </button>
                  </div>

                  {draft.customSections.length === 0 && (
                    <div className="p-8 text-center text-xs text-stone-500 border border-dashed border-stone-300 rounded-lg">
                      {isHi
                        ? 'अभी कोई कस्टम सेक्शन नहीं है। ऊपर दिए बटन से नया सेक्शन जोड़ें।'
                        : 'No custom sections yet. Click "Add Custom Section" above.'}
                    </div>
                  )}

                  {draft.customSections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className="p-4 rounded-lg border border-stone-200 bg-stone-50/70 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-3">
                          <label className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A237E]">
                            <input
                              type="checkbox"
                              checked={sec.active}
                              onChange={(e) => {
                                const next = [...draft.customSections];
                                next[idx] = { ...sec, active: e.target.checked };
                                setDraft((p) => ({ ...p, customSections: next }));
                              }}
                            />
                            <span>Active</span>
                          </label>
                          <select
                            value={sec.page}
                            onChange={(e) => {
                              const next = [...draft.customSections];
                              next[idx] = { ...sec, page: e.target.value as CmsTargetPage };
                              setDraft((p) => ({ ...p, customSections: next }));
                            }}
                            className="px-2.5 py-1 text-xs border border-stone-300 rounded bg-white"
                          >
                            {PAGE_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <select
                            value={sec.style}
                            onChange={(e) => {
                              const next = [...draft.customSections];
                              next[idx] = {
                                ...sec,
                                style: e.target.value as CmsCustomSection['style'],
                              };
                              setDraft((p) => ({ ...p, customSections: next }));
                            }}
                            className="px-2.5 py-1 text-xs border border-stone-300 rounded bg-white"
                          >
                            <option value="white">Theme: White</option>
                            <option value="saffron">Theme: Saffron Warm</option>
                            <option value="navy">Theme: Navy Dark</option>
                          </select>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              customSections: p.customSections.filter((_, i) => i !== idx),
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs text-red-600 hover:text-red-800 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{isHi ? 'हटाएं' : 'Delete'}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Heading (Hindi)"
                          value={sec.headingHi}
                          onChange={(e) => {
                            const next = [...draft.customSections];
                            next[idx] = { ...sec, headingHi: e.target.value };
                            setDraft((p) => ({ ...p, customSections: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Heading (English)"
                          value={sec.headingEn}
                          onChange={(e) => {
                            const next = [...draft.customSections];
                            next[idx] = { ...sec, headingEn: e.target.value };
                            setDraft((p) => ({ ...p, customSections: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <textarea
                          rows={3}
                          placeholder="Content / Details (Hindi)"
                          value={sec.bodyHi}
                          onChange={(e) => {
                            const next = [...draft.customSections];
                            next[idx] = { ...sec, bodyHi: e.target.value };
                            setDraft((p) => ({ ...p, customSections: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <textarea
                          rows={3}
                          placeholder="Content / Details (English)"
                          value={sec.bodyEn}
                          onChange={(e) => {
                            const next = [...draft.customSections];
                            next[idx] = { ...sec, bodyEn: e.target.value };
                            setDraft((p) => ({ ...p, customSections: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Button Text (optional)"
                          value={sec.buttonLabelHi || ''}
                          onChange={(e) => {
                            const next = [...draft.customSections];
                            next[idx] = {
                              ...sec,
                              buttonLabelHi: e.target.value,
                              buttonLabelEn: e.target.value,
                            };
                            setDraft((p) => ({ ...p, customSections: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Button Link (e.g. #donate or https://...)"
                          value={sec.buttonUrl || ''}
                          onChange={(e) => {
                            const next = [...draft.customSections];
                            next[idx] = { ...sec, buttonUrl: e.target.value };
                            setDraft((p) => ({ ...p, customSections: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                      </div>

                      <ImageField
                        label={isHi ? 'सेक्शन फोटो (वैकल्पिक)' : 'Section Image (optional)'}
                        value={sec.imageUrl}
                        onChange={(url) => {
                          const next = [...draft.customSections];
                          next[idx] = { ...sec, imageUrl: url };
                          setDraft((p) => ({ ...p, customSections: next }));
                        }}
                        onUploadFile={handleUploadImage}
                      />
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'media' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#1A237E]">
                        {isHi ? 'गैलरी व स्लाइडर फोटो जोड़ें' : 'Gallery & Slider Photos'}
                      </h3>
                      <p className="text-xs text-stone-600">
                        {isHi
                          ? 'यहाँ जोड़ी गई फोटो About पेज की Initiatives Gallery स्लाइडर में दिखेगी।'
                          : 'Slides added here appear in the Initiatives Gallery carousel.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addSlide('')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isHi ? 'नई स्लाइड जोड़ें' : 'Add Gallery Slide'}</span>
                    </button>
                  </div>

                  {draft.customSlides.map((sl, idx) => (
                    <div
                      key={sl.id}
                      className="p-4 rounded-lg border border-stone-200 bg-stone-50/70 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <label className="inline-flex items-center gap-2 text-xs font-bold text-[#1A237E]">
                          <input
                            type="checkbox"
                            checked={sl.active}
                            onChange={(e) => {
                              const next = [...draft.customSlides];
                              next[idx] = { ...sl, active: e.target.checked };
                              setDraft((p) => ({ ...p, customSlides: next }));
                            }}
                          />
                          <span>Active</span>
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((p) => ({
                              ...p,
                              customSlides: p.customSlides.filter((_, i) => i !== idx),
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                      <ImageField
                        label="Slide Photo"
                        value={sl.imageUrl}
                        onChange={(url) => {
                          const next = [...draft.customSlides];
                          next[idx] = { ...sl, imageUrl: url };
                          setDraft((p) => ({ ...p, customSlides: next }));
                        }}
                        onUploadFile={handleUploadImage}
                      />
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Title (Hindi)"
                          value={sl.titleHi}
                          onChange={(e) => {
                            const next = [...draft.customSlides];
                            next[idx] = { ...sl, titleHi: e.target.value };
                            setDraft((p) => ({ ...p, customSlides: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Title (English)"
                          value={sl.titleEn}
                          onChange={(e) => {
                            const next = [...draft.customSlides];
                            next[idx] = { ...sl, titleEn: e.target.value };
                            setDraft((p) => ({ ...p, customSlides: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Caption (Hindi)"
                          value={sl.subtitleHi}
                          onChange={(e) => {
                            const next = [...draft.customSlides];
                            next[idx] = { ...sl, subtitleHi: e.target.value };
                            setDraft((p) => ({ ...p, customSlides: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Caption (English)"
                          value={sl.subtitleEn}
                          onChange={(e) => {
                            const next = [...draft.customSlides];
                            next[idx] = { ...sl, subtitleEn: e.target.value };
                            setDraft((p) => ({ ...p, customSlides: next }));
                          }}
                          className="px-3 py-2 text-xs border border-stone-300 rounded bg-white"
                        />
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-stone-200">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                        {isHi ? 'अपलोड की गई मीडिया लाइब्रेरी' : 'Uploaded Media Library'} (
                        {uploads.length})
                      </h4>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A237E] border border-[#1A237E] rounded-md cursor-pointer hover:bg-[#1A237E]/5">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isHi ? 'नई फोटो अपलोड करें' : 'Upload New Photo'}</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            if (file) await handleUploadImage(file);
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {uploads.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {uploads.map((u) => (
                          <div
                            key={u.filename}
                            className="border border-stone-200 rounded-lg overflow-hidden bg-white"
                          >
                            <img
                              src={u.url}
                              alt={u.filename}
                              className="w-full h-24 object-cover"
                            />
                            <div className="p-2 text-[10px] space-y-1">
                              <p className="truncate font-mono text-stone-600">{u.url}</p>
                              <div className="flex items-center justify-between gap-1">
                                <button
                                  type="button"
                                  onClick={() => addSlide(u.url)}
                                  className="text-[#1A237E] font-semibold hover:underline cursor-pointer"
                                >
                                  + Slide
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteUpload(u.filename)}
                                  className="text-red-600 hover:underline cursor-pointer"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'ramji' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-[#1A237E] mb-1">
                      {isHi
                        ? 'रामजी AI चैटबॉट की अतिरिक्त जानकारी / FAQ'
                        : 'Ramji AI Chatbot Live Knowledge / FAQs'}
                    </h3>
                    <p className="text-xs text-stone-600 mb-3">
                      {isHi
                        ? 'यहाँ लिखी गई नई जानकारी, तारीखें, नियम या प्रश्न-उत्तर रामजी AI चैटबॉट तुरंत इस्तेमाल करेगा।'
                        : 'Any new dates, programs, FAQs, or instructions added here are immediately used by Ramji AI on every chat.'}
                    </p>
                    <textarea
                      rows={9}
                      value={draft.ramjiCustomKnowledge}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, ramjiCustomKnowledge: e.target.value }))
                      }
                      placeholder={
                        isHi
                          ? 'उदाहरण: अगला निःशुल्क नेत्र शिविर 28 दिसंबर 2026 को गोटेगांव सामुदायिक भवन में सुबह 10 बजे से होगा...'
                          : 'Example: Next free eye camp is on 28 Dec 2026 at Gotegaon Community Hall from 10 AM...'
                      }
                      className="w-full px-3.5 py-2.5 text-xs border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1A237E]"
                    />
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-[#1A237E]">
                        {isHi ? 'CMS डेटा बैकअप (Export / Import)' : 'CMS Data Backup (Export / Import)'}
                      </h4>
                      <p className="text-xs text-stone-600">
                        {isHi
                          ? 'अपने सभी बदलावों का JSON बैकअप सुरक्षित रखें या रीस्टोर करें।'
                          : 'Download or restore a JSON backup of all your Website Editor changes.'}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleExportBackup}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1A237E] border border-[#1A237E] rounded-md hover:bg-[#1A237E]/5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isHi ? 'बैकअप डाउनलोड करें' : 'Export JSON'}</span>
                      </button>
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-stone-700 border border-stone-300 rounded-md hover:bg-stone-100 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isHi ? 'बैकअप लोड करें' : 'Import JSON'}</span>
                        <input
                          type="file"
                          accept="application/json"
                          onChange={handleImportBackup}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
