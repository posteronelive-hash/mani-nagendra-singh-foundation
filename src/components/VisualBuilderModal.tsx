import { type ChangeEvent, type DragEvent, type FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  CheckCircle2,
  Columns3,
  Eye,
  Heading,
  Image as ImageIcon,
  LayoutGrid,
  ListTree,
  Lock,
  LogOut,
  Monitor,
  MousePointerClick,
  Plus,
  Redo2,
  RefreshCw,
  Save,
  Settings2,
  SlidersHorizontal,
  Smartphone,
  Space,
  SquareStack,
  Tablet,
  Type,
  Undo2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type {
  CmsContentData,
  CmsTargetPage,
  CmsUploadedFile,
  CmsVisualSection,
  CmsWidget,
  CmsWidgetType,
} from '../types/cms';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactAndFooter';
import { CustomSectionsRenderer } from './CustomSectionsRenderer';
import { DonationSection } from './DonationSection';
import { FacebookFeedPage } from './FacebookFeedPage';
import { FlagshipInstitutionsSection } from './FlagshipInstitutionsSection';
import { HeroAndStats } from './HeroAndStats';
import { HighlightsAndUpdatesSection } from './HighlightsAndUpdatesSection';
import { InitiativesCarousel } from './InitiativesCarousel';
import { LeadershipAndCalendar } from './LeadershipAndCalendar';
import { NarsinghKhelMahotsavSection } from './NarsinghKhelMahotsavSection';
import { PillarsAndArchive } from './PillarsAndArchive';
import { VisualSectionsRenderer } from './VisualSectionsRenderer';

interface VisualBuilderModalProps {
  isOpen: boolean;
  initialPage: CmsTargetPage;
  lang: 'en' | 'hi';
  onToggleLang: (next: 'en' | 'hi') => void;
  onOpenClassicCms: () => void;
  onClose: () => void;
}

type LeftPanelTab = 'elements' | 'navigator' | 'inspector';
type InspectorSubTab = 'content' | 'style';
type ViewportMode = 'desktop' | 'tablet' | 'mobile';

const PAGE_LABELS: { value: CmsTargetPage; label: string }[] = [
  { value: 'home', label: 'Home Page' },
  { value: 'about', label: 'About Us' },
  { value: 'projects', label: 'Projects' },
  { value: 'khel-mahotsav', label: 'Khel Mahotsav' },
  { value: 'donate', label: 'Donate (80G)' },
  { value: 'contact', label: 'Volunteer & Contact' },
  { value: 'facebook-feed', label: 'Facebook Live' },
  { value: 'news', label: 'News & Notices' },
];

const WIDGET_PALETTE: {
  type: CmsWidgetType;
  label: string;
  desc: string;
  icon: typeof Heading;
}[] = [
  { type: 'heading', label: 'Heading', desc: 'Title + kicker tag', icon: Heading },
  { type: 'text', label: 'Text Editor', desc: 'Paragraph content', icon: Type },
  { type: 'image', label: 'Image / Photo', desc: 'Upload or URL', icon: ImageIcon },
  { type: 'card', label: 'Feature Card', desc: 'Photo + text + CTA', icon: SquareStack },
  { type: 'button', label: 'Button', desc: 'Action link CTA', icon: MousePointerClick },
  { type: 'video', label: 'Video Embed', desc: 'YouTube / FB / MP4', icon: Video },
  { type: 'spacer', label: 'Spacer / Line', desc: 'Gap or divider', icon: Space },
];

function createDefaultWidget(type: CmsWidgetType): CmsWidget {
  const id = `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  switch (type) {
    case 'heading':
      return {
        id,
        type,
        headingLevel: 'h2',
        kickerHi: 'मुख्य शीर्षक',
        kickerEn: 'FEATURED',
        textHi: 'नया अनुभाग शीर्षक यहाँ लिखें',
        textEn: 'New Section Heading',
        style: { fontSize: 'lg', align: 'left' },
      };
    case 'text':
      return {
        id,
        type,
        textHi: 'यहाँ अपना विवरण, जानकारी या संदेश लिखें। आप बाएँ पैनल से रंग, फ़ॉन्ट साइज और अलाइनमेंट बदल सकते हैं।',
        textEn: 'Write your detailed text or announcement here. Customize colors, font size, and alignment from the left panel.',
        style: { fontSize: 'md', align: 'left' },
      };
    case 'image':
      return {
        id,
        type,
        imageUrl: '',
        altHi: 'फाउंडेशन चित्र',
        altEn: 'Foundation Photo',
        imageAspect: '16/9',
        style: { borderRadius: 'xl' },
      };
    case 'video':
      return {
        id,
        type,
        videoUrl: '',
        titleHi: 'वीडियो',
        titleEn: 'Video',
        style: { borderRadius: 'xl' },
      };
    case 'button':
      return {
        id,
        type,
        buttonLabelHi: 'अधिक जानें',
        buttonLabelEn: 'Learn More',
        buttonUrl: '#contact',
        buttonVariant: 'saffron',
        style: { align: 'left', borderRadius: 'md' },
      };
    case 'card':
      return {
        id,
        type,
        badgeHi: 'विशेष पहल',
        badgeEn: 'HIGHLIGHT',
        titleHi: 'नया सेवा कार्ड शीर्षक',
        titleEn: 'New Feature Card Title',
        bodyHi: 'इस कार्यक्रम या पहल का संक्षिप्त विवरण यहाँ लिखें।',
        bodyEn: 'Describe this program, announcement, or service highlight here.',
        buttonLabelHi: 'विवरण देखें',
        buttonLabelEn: 'View Details',
        buttonUrl: '#projects',
        style: { borderRadius: 'xl' },
      };
    case 'spacer':
      return {
        id,
        type,
        heightPx: 32,
        showDivider: true,
      };
  }
}

function createTemplateSection(
  template: 'blank' | 'banner' | 'two-col' | 'three-cards',
  page: CmsTargetPage
): CmsVisualSection {
  const secId = `vsec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  if (template === 'banner') {
    return {
      id: secId,
      page,
      name: 'Hero / Callout Banner',
      active: true,
      columns: 1,
      paddingY: 'lg',
      maxWidth: 'boxed',
      backgroundColor: '#1A237E',
      textColor: '#FFFFFF',
      widgets: [
        {
          ...createDefaultWidget('heading'),
          kickerHi: 'विशेष घोषणा',
          kickerEn: 'SPECIAL ANNOUNCEMENT',
          textHi: 'मणिनागेंद्र सिंह फाउंडेशन — जनसेवा अभियान',
          textEn: 'Mani Nagendra Singh Foundation — Community Drive',
          style: { fontSize: 'xl', align: 'center', textColor: '#FFFFFF' },
        },
        {
          ...createDefaultWidget('text'),
          textHi: 'गोटेगांव और नरसिंहपुर के नागरिकों के लिए आगामी नि:शुल्क सेवा कार्यक्रम में सहभागिता करें।',
          textEn: 'Join our upcoming community welfare drive serving families across Gotegaon and Narsinghpur.',
          style: { fontSize: 'md', align: 'center', textColor: '#E5E7EB' },
        },
        {
          ...createDefaultWidget('button'),
          buttonLabelHi: 'स्वयंसेवक बनें',
          buttonLabelEn: 'Join as Volunteer',
          buttonUrl: '#contact',
          buttonVariant: 'saffron',
          style: { align: 'center', borderRadius: 'md' },
        },
      ],
    };
  }
  if (template === 'two-col') {
    return {
      id: secId,
      page,
      name: 'Photo + Text Split',
      active: true,
      columns: 2,
      paddingY: 'md',
      maxWidth: 'boxed',
      backgroundColor: '#FFF8F0',
      textColor: '#18181B',
      widgets: [
        {
          ...createDefaultWidget('heading'),
          textHi: 'नई पहल की झलक',
          textEn: 'New Initiative Spotlight',
        },
        createDefaultWidget('image'),
      ],
    };
  }
  if (template === 'three-cards') {
    return {
      id: secId,
      page,
      name: '3-Card Feature Grid',
      active: true,
      columns: 3,
      paddingY: 'md',
      maxWidth: 'boxed',
      backgroundColor: '#FFFFFF',
      textColor: '#18181B',
      widgets: [
        createDefaultWidget('card'),
        createDefaultWidget('card'),
        createDefaultWidget('card'),
      ],
    };
  }
  return {
    id: secId,
    page,
    name: 'New Blank Section',
    active: true,
    columns: 1,
    paddingY: 'md',
    maxWidth: 'boxed',
    backgroundColor: '#FFFFFF',
    textColor: '#18181B',
    widgets: [],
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

export function VisualBuilderModal({
  isOpen,
  initialPage,
  lang,
  onToggleLang,
  onOpenClassicCms,
  onClose,
}: VisualBuilderModalProps) {
  const { cms, applyCmsContent } = useCms();

  const [checkingSession, setCheckingSession] = useState(true);
  const [serverConfigured, setServerConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [previewPage, setPreviewPage] = useState<CmsTargetPage>(initialPage);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [leftTab, setLeftTab] = useState<LeftPanelTab>('elements');
  const [inspectorTab, setInspectorTab] = useState<InspectorSubTab>('content');

  const [sections, setSections] = useState<CmsVisualSection[]>([]);
  const [historyPast, setHistoryPast] = useState<CmsVisualSection[][]>([]);
  const [historyFuture, setHistoryFuture] = useState<CmsVisualSection[][]>([]);

  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [selectedWidgetId, setSelectedWidgetId] = useState<string | null>(null);

  const [uploads, setUploads] = useState<CmsUploadedFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const loadUploads = useCallback(async () => {
    try {
      const res = await fetch('/api/cms/uploads', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { files?: CmsUploadedFile[] };
      setUploads(Array.isArray(data.files) ? data.files : []);
    } catch {
      // ignore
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
      setLoginError('Unable to reach server session.');
    } finally {
      setCheckingSession(false);
    }
  }, [loadUploads]);

  useEffect(() => {
    if (!isOpen) return;
    setPreviewPage(initialPage);
    setSections(structuredClone(cms.visualSections || []));
    setHistoryPast([]);
    setHistoryFuture([]);
    setSelectedSectionId(null);
    setSelectedWidgetId(null);
    setToast(null);
    void checkSession();
  }, [isOpen, initialPage, cms.visualSections, checkSession]);

  const commitSections = useCallback(
    (updater: (prev: CmsVisualSection[]) => CmsVisualSection[]) => {
      setSections((prev) => {
        const next = updater(prev);
        setHistoryPast((past) => [...past.slice(-24), prev]);
        setHistoryFuture([]);
        return next;
      });
    },
    []
  );

  const handleUndo = () => {
    if (historyPast.length === 0) return;
    const prev = historyPast[historyPast.length - 1];
    setHistoryPast((p) => p.slice(0, -1));
    setHistoryFuture((f) => [sections, ...f]);
    setSections(prev);
  };

  const handleRedo = () => {
    if (historyFuture.length === 0) return;
    const next = historyFuture[0];
    setHistoryFuture((f) => f.slice(1));
    setHistoryPast((p) => [...p, sections]);
    setSections(next);
  };

  const selectedSection = useMemo(
    () => sections.find((s) => s.id === selectedSectionId) || null,
    [sections, selectedSectionId]
  );

  const selectedWidget = useMemo(
    () => selectedSection?.widgets.find((w) => w.id === selectedWidgetId) || null,
    [selectedSection, selectedWidgetId]
  );

  const pageSections = useMemo(
    () => sections.filter((s) => s.page === previewPage),
    [sections, previewPage]
  );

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
      const data = (await res.json()) as { error?: string };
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
    window.dispatchEvent(
      new CustomEvent('mnsf-cms-auth-changed', { detail: { authenticated: false } })
    );
  };

  const handlePublish = async () => {
    setSaving(true);
    setToast(null);
    try {
      const payload: CmsContentData = {
        ...cms,
        visualSections: sections,
      };
      const res = await fetch('/api/cms/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string; content?: CmsContentData };
      if (!res.ok || !data.content) {
        setToast({ type: 'err', text: data.error || 'Publish failed.' });
        return;
      }
      applyCmsContent(data.content);
      setToast({
        type: 'ok',
        text: lang === 'hi' ? 'पेज लाइव अपडेट हो गया!' : 'Published live to website!',
      });
    } catch {
      setToast({ type: 'err', text: 'Network error while publishing.' });
    } finally {
      setSaving(false);
    }
  };

  const handleUploadImage = async (e: ChangeEvent<HTMLInputElement>, onDone: (url: string) => void) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setToast({ type: 'err', text: 'Image must be 8 MB or smaller.' });
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const res = await fetch('/api/cms/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dataUrl, filename: file.name }),
      });
      const data = (await res.json()) as { error?: string; file?: CmsUploadedFile };
      if (!res.ok || !data.file) {
        setToast({ type: 'err', text: data.error || 'Upload failed.' });
        return;
      }
      setUploads((prev) => [data.file!, ...prev]);
      onDone(data.file.url);
      setToast({ type: 'ok', text: `Uploaded ${data.file.filename}` });
    } catch {
      setToast({ type: 'err', text: 'Image upload failed.' });
    } finally {
      setUploading(false);
    }
  };

  const addTemplateSection = (tpl: 'blank' | 'banner' | 'two-col' | 'three-cards') => {
    const created = createTemplateSection(tpl, previewPage);
    commitSections((prev) => [...prev, created]);
    setSelectedSectionId(created.id);
    setSelectedWidgetId(created.widgets[0]?.id || null);
    setLeftTab('inspector');
    setInspectorTab('content');
  };

  const insertWidget = (type: CmsWidgetType, targetSecId?: string, targetIndex?: number) => {
    const newWidget = createDefaultWidget(type);
    const secId = targetSecId || selectedSectionId || pageSections[pageSections.length - 1]?.id;

    if (!secId) {
      const newSec = createTemplateSection('blank', previewPage);
      newSec.name = 'Custom Section';
      newSec.widgets = [newWidget];
      commitSections((prev) => [...prev, newSec]);
      setSelectedSectionId(newSec.id);
      setSelectedWidgetId(newWidget.id);
      setLeftTab('inspector');
      setInspectorTab('content');
      return;
    }

    commitSections((prev) =>
      prev.map((s) => {
        if (s.id !== secId) return s;
        const widgets = [...s.widgets];
        if (typeof targetIndex === 'number') {
          widgets.splice(targetIndex, 0, newWidget);
        } else {
          widgets.push(newWidget);
        }
        return { ...s, widgets };
      })
    );
    setSelectedSectionId(secId);
    setSelectedWidgetId(newWidget.id);
    setLeftTab('inspector');
    setInspectorTab('content');
  };

  const updateSelectedSection = (patch: Partial<CmsVisualSection>) => {
    if (!selectedSectionId) return;
    commitSections((prev) =>
      prev.map((s) => (s.id === selectedSectionId ? { ...s, ...patch } : s))
    );
  };

  const updateSelectedWidget = (patch: Partial<CmsWidget>) => {
    if (!selectedSectionId || !selectedWidgetId) return;
    commitSections((prev) =>
      prev.map((s) =>
        s.id !== selectedSectionId
          ? s
          : {
              ...s,
              widgets: s.widgets.map((w) =>
                w.id === selectedWidgetId ? { ...w, ...patch } : w
              ),
            }
      )
    );
  };

  const updateWidgetStyle = (patch: NonNullable<CmsWidget['style']>) => {
    if (!selectedWidget) return;
    updateSelectedWidget({
      style: { ...(selectedWidget.style || {}), ...patch },
    });
  };

  const moveSection = (sectionId: string, dir: -1 | 1) => {
    commitSections((prev) => {
      const samePageIndices = prev
        .map((s, i) => (s.page === previewPage ? i : -1))
        .filter((i) => i !== -1);
      const pos = samePageIndices.findIndex((i) => prev[i].id === sectionId);
      const swapPos = pos + dir;
      if (pos === -1 || swapPos < 0 || swapPos >= samePageIndices.length) return prev;
      const next = [...prev];
      const idxA = samePageIndices[pos];
      const idxB = samePageIndices[swapPos];
      [next[idxA], next[idxB]] = [next[idxB], next[idxA]];
      return next;
    });
  };

  const duplicateSection = (sectionId: string) => {
    const src = sections.find((s) => s.id === sectionId);
    if (!src) return;
    const copy: CmsVisualSection = {
      ...structuredClone(src),
      id: `vsec-${Date.now()}`,
      name: `${src.name} (Copy)`,
      widgets: src.widgets.map((w, i) => ({ ...structuredClone(w), id: `w-${Date.now()}-${i}` })),
    };
    commitSections((prev) => {
      const idx = prev.findIndex((s) => s.id === sectionId);
      const next = [...prev];
      next.splice(idx + 1, 0, copy);
      return next;
    });
    setSelectedSectionId(copy.id);
    setSelectedWidgetId(null);
  };

  const deleteSection = (sectionId: string) => {
    commitSections((prev) => prev.filter((s) => s.id !== sectionId));
    if (selectedSectionId === sectionId) {
      setSelectedSectionId(null);
      setSelectedWidgetId(null);
    }
  };

  const moveWidget = (sectionId: string, widgetId: string, dir: -1 | 1) => {
    commitSections((prev) =>
      prev.map((s) => {
        if (s.id !== sectionId) return s;
        const idx = s.widgets.findIndex((w) => w.id === widgetId);
        const swap = idx + dir;
        if (idx === -1 || swap < 0 || swap >= s.widgets.length) return s;
        const widgets = [...s.widgets];
        [widgets[idx], widgets[swap]] = [widgets[swap], widgets[idx]];
        return { ...s, widgets };
      })
    );
  };

  const duplicateWidget = (sectionId: string, widgetId: string) => {
    commitSections((prev) =>
      prev.map((s) => {
        if (s.id !== sectionId) return s;
        const idx = s.widgets.findIndex((w) => w.id === widgetId);
        if (idx === -1) return s;
        const copy = { ...structuredClone(s.widgets[idx]), id: `w-${Date.now()}` };
        const widgets = [...s.widgets];
        widgets.splice(idx + 1, 0, copy);
        return { ...s, widgets };
      })
    );
  };

  const deleteWidget = (sectionId: string, widgetId: string) => {
    commitSections((prev) =>
      prev.map((s) =>
        s.id !== sectionId
          ? s
          : { ...s, widgets: s.widgets.filter((w) => w.id !== widgetId) }
      )
    );
    if (selectedWidgetId === widgetId) {
      setSelectedWidgetId(null);
    }
  };

  const moveWidgetAcross = (
    fromSectionId: string,
    widgetId: string,
    toSectionId: string,
    targetIdx?: number
  ) => {
    commitSections((prev) => {
      const fromSec = prev.find((s) => s.id === fromSectionId);
      const moving = fromSec?.widgets.find((w) => w.id === widgetId);
      if (!moving) return prev;
      return prev.map((s) => {
        let widgets = s.widgets.filter((w) => !(s.id === fromSectionId && w.id === widgetId));
        if (s.id === toSectionId) {
          widgets = [...widgets];
          if (typeof targetIdx === 'number') {
            widgets.splice(targetIdx, 0, moving);
          } else {
            widgets.push(moving);
          }
        }
        return { ...s, widgets };
      });
    });
  };

  const frameWidthClass =
    viewport === 'mobile'
      ? 'w-[390px] max-w-full'
      : viewport === 'tablet'
        ? 'w-[768px] max-w-full'
        : 'w-full';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Visual Page Builder"
    >
      {/* Elementor-style Top Studio Bar */}
      <header className="h-14 px-3 sm:px-4 bg-[#111859] border-b border-white/15 text-white flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <LayoutGrid className="w-5 h-5 text-[#FFB300] shrink-0" aria-hidden="true" />
          <div className="hidden sm:block">
            <p className="text-xs font-extrabold tracking-wide uppercase text-white leading-none">
              Visual Page Builder
            </p>
            <p className="text-[10px] text-white/70 mt-0.5">Elementor-Style Live Studio</p>
          </div>

          <select
            value={previewPage}
            onChange={(e) => {
              setPreviewPage(e.target.value as CmsTargetPage);
              setSelectedSectionId(null);
              setSelectedWidgetId(null);
            }}
            className="ml-2 px-2.5 py-1.5 text-xs font-semibold bg-white/10 border border-white/20 rounded text-white focus:outline-none"
          >
            {PAGE_LABELS.map((p) => (
              <option key={p.value} value={p.value} className="text-stone-900">
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {/* Viewport & Lang Controls */}
        {authenticated && (
          <div className="hidden md:flex items-center gap-1 bg-white/10 rounded-md p-1">
            {(
              [
                { id: 'desktop', icon: Monitor, title: 'Desktop' },
                { id: 'tablet', icon: Tablet, title: 'Tablet' },
                { id: 'mobile', icon: Smartphone, title: 'Mobile' },
              ] as const
            ).map((vp) => {
              const Icon = vp.icon;
              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setViewport(vp.id)}
                  title={vp.title}
                  className={`p-1.5 rounded cursor-pointer ${
                    viewport === vp.id ? 'bg-[#FFB300] text-[#111859]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              );
            })}
            <span className="mx-1 text-white/25">|</span>
            <button
              type="button"
              onClick={() => onToggleLang(lang === 'hi' ? 'en' : 'hi')}
              className="px-2 py-1 text-[11px] font-bold text-white/90 hover:bg-white/10 rounded cursor-pointer"
            >
              {lang === 'hi' ? 'हिन्दी' : 'EN'}
            </button>
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyPast.length === 0}
              title="Undo"
              className="p-1.5 text-white/80 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={historyFuture.length === 0}
              title="Redo"
              className="p-1.5 text-white/80 hover:text-white disabled:opacity-30 cursor-pointer"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {authenticated && (
            <>
              <button
                type="button"
                onClick={onOpenClassicCms}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5 text-[#FFB300]" />
                <span className="hidden lg:inline">Site Data & Ramji AI</span>
              </button>

              <button
                type="button"
                onClick={handlePublish}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold bg-[#E65100] hover:bg-[#BF360C] text-white rounded cursor-pointer disabled:opacity-60"
              >
                {saving ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>{lang === 'hi' ? 'अपडेट / लाइव करें' : 'Update Live'}</span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            title="Exit Builder"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 rounded cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exit</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      {checkingSession ? (
        <div className="flex-1 flex items-center justify-center text-white text-sm">
          Checking editor session...
        </div>
      ) : !authenticated ? (
        <div className="flex-1 flex items-center justify-center p-4 bg-stone-100">
          <div className="bg-white rounded-xl border border-stone-200 shadow-xl p-6 sm:p-8 max-w-md w-full">
            <div className="text-center mb-5">
              <div className="w-12 h-12 rounded-full bg-[#1A237E]/10 text-[#1A237E] flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-[#1A237E]">
                {lang === 'hi' ? 'विजुअल पेज बिल्डर लॉगिन' : 'Visual Page Builder Sign In'}
              </h2>
              <p className="mt-1 text-xs text-stone-600">
                {lang === 'hi'
                  ? 'एडिटर खोलने के लिए एडमिन पासवर्ड दर्ज करें।'
                  : 'Enter your Admin Editor Password to start visual editing.'}
              </p>
            </div>
            {!serverConfigured && (
              <div className="mb-3 p-2.5 rounded bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <code>ADMIN_EDITOR_PASSWORD</code> is not set on server.
              </div>
            )}
            {loginError && (
              <div className="mb-3 p-2.5 rounded bg-red-50 border border-red-200 text-xs text-red-700">
                {loginError}
              </div>
            )}
            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin Editor Password"
                className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1A237E]"
              />
              <button
                type="submit"
                disabled={loggingIn || !serverConfigured}
                className="w-full py-2.5 text-sm font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer disabled:opacity-50"
              >
                {loggingIn ? 'Unlocking...' : 'Open Visual Builder'}
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex min-h-0 flex-col md:flex-row">
          {/* LEFT ELEMENTOR PANEL */}
          <aside className="w-full md:w-[355px] bg-white border-r border-stone-300 flex flex-col shrink-0 max-h-[45vh] md:max-h-none">
            <div className="grid grid-cols-3 border-b border-stone-200 bg-stone-50 text-xs font-bold">
              <button
                type="button"
                onClick={() => setLeftTab('elements')}
                className={`py-2.5 flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${
                  leftTab === 'elements'
                    ? 'border-[#E65100] text-[#E65100] bg-white'
                    : 'border-transparent text-stone-600'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Elements</span>
              </button>
              <button
                type="button"
                onClick={() => setLeftTab('inspector')}
                className={`py-2.5 flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${
                  leftTab === 'inspector'
                    ? 'border-[#E65100] text-[#E65100] bg-white'
                    : 'border-transparent text-stone-600'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Inspector</span>
              </button>
              <button
                type="button"
                onClick={() => setLeftTab('navigator')}
                className={`py-2.5 flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${
                  leftTab === 'navigator'
                    ? 'border-[#E65100] text-[#E65100] bg-white'
                    : 'border-transparent text-stone-600'
                }`}
              >
                <ListTree className="w-3.5 h-3.5" />
                <span>Structure</span>
              </button>
            </div>

            {toast && (
              <div
                className={`mx-3 mt-2.5 px-3 py-2 rounded text-xs font-medium flex items-center justify-between gap-2 ${
                  toast.type === 'ok'
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {toast.type === 'ok' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  {toast.text}
                </span>
                <button type="button" onClick={() => setToast(null)} className="cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-3.5 space-y-5">
              {leftTab === 'elements' && (
                <>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
                      Drag or Click to Add Widget
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {WIDGET_PALETTE.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.type}
                            type="button"
                            draggable
                            onDragStart={(e: DragEvent<HTMLButtonElement>) => {
                              e.dataTransfer.setData('application/x-mnsf-new-widget', item.type);
                            }}
                            onClick={() => insertWidget(item.type)}
                            className="p-2.5 rounded-lg border border-stone-200 hover:border-[#1A237E] hover:bg-[#1A237E]/[0.03] text-left transition-all cursor-grab active:cursor-grabbing"
                          >
                            <Icon className="w-4 h-4 text-[#E65100] mb-1" />
                            <p className="text-xs font-bold text-[#1A237E]">{item.label}</p>
                            <p className="text-[10px] text-stone-500 leading-tight">{item.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-200">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
                      Quick Section Templates
                    </p>
                    <div className="space-y-2">
                      {(
                        [
                          { id: 'banner', title: 'Hero / Callout Banner', desc: 'Dark navy full banner + CTA' },
                          { id: 'two-col', title: '2-Column Photo + Heading', desc: 'Warm saffron 2-column split' },
                          { id: 'three-cards', title: '3-Column Cards Grid', desc: 'Three photo cards side-by-side' },
                          { id: 'blank', title: 'Blank Section Container', desc: 'Start with an empty section' },
                        ] as const
                      ).map((tpl) => (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => addTemplateSection(tpl.id)}
                          className="w-full p-2.5 rounded-lg border border-stone-200 hover:border-[#E65100] hover:bg-[#FFF8F0] text-left flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <div>
                            <p className="text-xs font-bold text-[#1A237E]">{tpl.title}</p>
                            <p className="text-[10px] text-stone-500">{tpl.desc}</p>
                          </div>
                          <Plus className="w-4 h-4 text-[#E65100] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-200">
                    <button
                      type="button"
                      onClick={onOpenClassicCms}
                      className="w-full py-2.5 px-3 text-xs font-bold text-[#1A237E] bg-stone-100 hover:bg-stone-200 rounded-md cursor-pointer"
                    >
                      Edit Existing Hero, Stats, Bank & Ramji AI →
                    </button>
                  </div>
                </>
              )}

              {leftTab === 'navigator' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      Page Sections ({pageSections.length})
                    </p>
                    <button
                      type="button"
                      onClick={() => addTemplateSection('blank')}
                      className="text-xs font-bold text-[#E65100] hover:underline cursor-pointer"
                    >
                      + Add Section
                    </button>
                  </div>

                  {pageSections.length === 0 && (
                    <p className="text-xs text-stone-500 py-6 text-center border border-dashed border-stone-300 rounded-lg">
                      No visual sections on this page yet. Add one from Elements!
                    </p>
                  )}

                  {pageSections.map((sec) => (
                    <div key={sec.id} className="border border-stone-200 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedSectionId(sec.id);
                          setSelectedWidgetId(null);
                          setLeftTab('inspector');
                        }}
                        className={`w-full px-3 py-2 text-left text-xs font-bold flex items-center justify-between cursor-pointer ${
                          selectedSectionId === sec.id && !selectedWidgetId
                            ? 'bg-[#1A237E] text-white'
                            : 'bg-stone-50 text-[#1A237E]'
                        }`}
                      >
                        <span className="truncate">{sec.name}</span>
                        <span className="text-[10px] opacity-75">{sec.columns} col</span>
                      </button>
                      {sec.widgets.length > 0 && (
                        <div className="divide-y divide-stone-100 bg-white">
                          {sec.widgets.map((w) => (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => {
                                setSelectedSectionId(sec.id);
                                setSelectedWidgetId(w.id);
                                setLeftTab('inspector');
                              }}
                              className={`w-full pl-6 pr-3 py-1.5 text-left text-[11px] flex items-center justify-between cursor-pointer ${
                                selectedWidgetId === w.id
                                  ? 'bg-[#FFF8F0] text-[#E65100] font-bold'
                                  : 'text-stone-700 hover:bg-stone-50'
                              }`}
                            >
                              <span className="capitalize">{w.type}</span>
                              <span className="text-[10px] text-stone-400 truncate max-w-[130px]">
                                {w.textHi || w.titleHi || w.buttonLabelHi || w.imageUrl || ''}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {leftTab === 'inspector' && (
                <>
                  {!selectedSection ? (
                    <div className="text-center py-10 text-xs text-stone-500">
                      Click any visual section or widget on the right preview canvas to edit its Content & Style.
                    </div>
                  ) : !selectedWidget ? (
                    /* SECTION INSPECTOR */
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1A237E]">
                          Section Settings
                        </h3>
                        <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                          <input
                            type="checkbox"
                            checked={selectedSection.active}
                            onChange={(e) => updateSelectedSection({ active: e.target.checked })}
                          />
                          <span>Visible</span>
                        </label>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                          Section Name
                        </label>
                        <input
                          type="text"
                          value={selectedSection.name}
                          onChange={(e) => updateSelectedSection({ name: e.target.value })}
                          className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                          Columns Layout
                        </label>
                        <div className="grid grid-cols-3 gap-1.5">
                          {([1, 2, 3] as const).map((cols) => (
                            <button
                              key={cols}
                              type="button"
                              onClick={() => updateSelectedSection({ columns: cols })}
                              className={`py-1.5 text-xs font-bold border rounded flex items-center justify-center gap-1 cursor-pointer ${
                                selectedSection.columns === cols
                                  ? 'bg-[#1A237E] text-white border-[#1A237E]'
                                  : 'bg-white text-stone-700 border-stone-300'
                              }`}
                            >
                              <Columns3 className="w-3 h-3" />
                              <span>{cols} Col</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                            Padding
                          </label>
                          <select
                            value={selectedSection.paddingY}
                            onChange={(e) =>
                              updateSelectedSection({
                                paddingY: e.target.value as CmsVisualSection['paddingY'],
                              })
                            }
                            className="w-full px-2 py-1.5 text-xs border border-stone-300 rounded"
                          >
                            <option value="sm">Compact</option>
                            <option value="md">Normal</option>
                            <option value="lg">Spacious</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                            Width
                          </label>
                          <select
                            value={selectedSection.maxWidth}
                            onChange={(e) =>
                              updateSelectedSection({
                                maxWidth: e.target.value as CmsVisualSection['maxWidth'],
                              })
                            }
                            className="w-full px-2 py-1.5 text-xs border border-stone-300 rounded"
                          >
                            <option value="boxed">Boxed</option>
                            <option value="full">Full Width</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                            Background
                          </label>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="color"
                              value={selectedSection.backgroundColor}
                              onChange={(e) =>
                                updateSelectedSection({ backgroundColor: e.target.value })
                              }
                              className="w-8 h-8 rounded border border-stone-300 cursor-pointer"
                            />
                            <input
                              type="text"
                              value={selectedSection.backgroundColor}
                              onChange={(e) =>
                                updateSelectedSection({ backgroundColor: e.target.value })
                              }
                              className="flex-1 min-w-0 px-2 py-1 text-[11px] font-mono border border-stone-300 rounded"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                            Text Color
                          </label>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="color"
                              value={selectedSection.textColor}
                              onChange={(e) => updateSelectedSection({ textColor: e.target.value })}
                              className="w-8 h-8 rounded border border-stone-300 cursor-pointer"
                            />
                            <input
                              type="text"
                              value={selectedSection.textColor}
                              onChange={(e) => updateSelectedSection({ textColor: e.target.value })}
                              className="flex-1 min-w-0 px-2 py-1 text-[11px] font-mono border border-stone-300 rounded"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { label: 'White', bg: '#FFFFFF', fg: '#18181B' },
                          { label: 'Saffron Warm', bg: '#FFF8F0', fg: '#18181B' },
                          { label: 'Navy Dark', bg: '#1A237E', fg: '#FFFFFF' },
                          { label: 'Stone Soft', bg: '#F4F4F5', fg: '#18181B' },
                        ].map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() =>
                              updateSelectedSection({
                                backgroundColor: preset.bg,
                                textColor: preset.fg,
                              })
                            }
                            className="px-2 py-1 text-[10px] font-semibold border border-stone-300 rounded hover:bg-stone-100 cursor-pointer"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    /* WIDGET INSPECTOR */
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setSelectedWidgetId(null)}
                          className="text-[11px] font-semibold text-[#1A237E] hover:underline cursor-pointer"
                        >
                          ← Section Settings
                        </button>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#E65100]/10 text-[#E65100]">
                          {selectedWidget.type}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-md text-xs font-bold">
                        <button
                          type="button"
                          onClick={() => setInspectorTab('content')}
                          className={`py-1.5 rounded cursor-pointer ${
                            inspectorTab === 'content' ? 'bg-white text-[#1A237E] shadow-xs' : 'text-stone-600'
                          }`}
                        >
                          Content
                        </button>
                        <button
                          type="button"
                          onClick={() => setInspectorTab('style')}
                          className={`py-1.5 rounded cursor-pointer ${
                            inspectorTab === 'style' ? 'bg-white text-[#1A237E] shadow-xs' : 'text-stone-600'
                          }`}
                        >
                          Style
                        </button>
                      </div>

                      {inspectorTab === 'content' ? (
                        <div className="space-y-3">
                          {selectedWidget.type === 'heading' && (
                            <>
                              <input
                                type="text"
                                placeholder="Kicker Tag (Hindi)"
                                value={selectedWidget.kickerHi || ''}
                                onChange={(e) => updateSelectedWidget({ kickerHi: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <input
                                type="text"
                                placeholder="Kicker Tag (English)"
                                value={selectedWidget.kickerEn || ''}
                                onChange={(e) => updateSelectedWidget({ kickerEn: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <input
                                type="text"
                                placeholder="Heading (Hindi)"
                                value={selectedWidget.textHi || ''}
                                onChange={(e) => updateSelectedWidget({ textHi: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <input
                                type="text"
                                placeholder="Heading (English)"
                                value={selectedWidget.textEn || ''}
                                onChange={(e) => updateSelectedWidget({ textEn: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                            </>
                          )}

                          {selectedWidget.type === 'text' && (
                            <>
                              <textarea
                                rows={4}
                                placeholder="Paragraph (Hindi)"
                                value={selectedWidget.textHi || ''}
                                onChange={(e) => updateSelectedWidget({ textHi: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <textarea
                                rows={4}
                                placeholder="Paragraph (English)"
                                value={selectedWidget.textEn || ''}
                                onChange={(e) => updateSelectedWidget({ textEn: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                            </>
                          )}

                          {(selectedWidget.type === 'image' || selectedWidget.type === 'card') && (
                            <>
                              <div className="space-y-1.5">
                                <label className="block text-[11px] font-semibold text-stone-600">
                                  Photo URL or Upload
                                </label>
                                <div className="flex items-center gap-1.5">
                                  <input
                                    type="text"
                                    value={selectedWidget.imageUrl || ''}
                                    onChange={(e) =>
                                      updateSelectedWidget({ imageUrl: e.target.value })
                                    }
                                    placeholder="/cms-uploads/... or https://..."
                                    className="flex-1 min-w-0 px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                                  />
                                  <label className="px-2.5 py-1.5 text-xs font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded cursor-pointer inline-flex items-center gap-1">
                                    <Upload className="w-3 h-3" />
                                    <span>{uploading ? '...' : 'Upload'}</span>
                                    <input
                                      type="file"
                                      accept="image/png,image/jpeg,image/webp,image/gif"
                                      onChange={(e) =>
                                        handleUploadImage(e, (url) =>
                                          updateSelectedWidget({ imageUrl: url })
                                        )
                                      }
                                      className="hidden"
                                    />
                                  </label>
                                </div>
                                {uploads.length > 0 && (
                                  <div className="flex gap-1.5 overflow-x-auto pt-1">
                                    {uploads.slice(0, 6).map((u) => (
                                      <button
                                        key={u.filename}
                                        type="button"
                                        onClick={() => updateSelectedWidget({ imageUrl: u.url })}
                                        className="w-10 h-10 rounded overflow-hidden border border-stone-300 shrink-0 cursor-pointer hover:ring-2 hover:ring-[#E65100]"
                                      >
                                        <img
                                          src={u.url}
                                          alt={u.filename}
                                          className="w-full h-full object-cover"
                                        />
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </>
                          )}

                          {selectedWidget.type === 'image' && (
                            <select
                              value={selectedWidget.imageAspect || 'auto'}
                              onChange={(e) =>
                                updateSelectedWidget({
                                  imageAspect: e.target.value as CmsWidget['imageAspect'],
                                })
                              }
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                            >
                              <option value="auto">Aspect: Natural</option>
                              <option value="16/9">Aspect: 16:9 Wide</option>
                              <option value="4/3">Aspect: 4:3 Standard</option>
                              <option value="square">Aspect: 1:1 Square</option>
                            </select>
                          )}

                          {selectedWidget.type === 'video' && (
                            <input
                              type="url"
                              placeholder="YouTube, Facebook Reel, or MP4 URL"
                              value={selectedWidget.videoUrl || ''}
                              onChange={(e) => updateSelectedWidget({ videoUrl: e.target.value })}
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                            />
                          )}

                          {selectedWidget.type === 'card' && (
                            <>
                              <input
                                type="text"
                                placeholder="Badge (Hindi)"
                                value={selectedWidget.badgeHi || ''}
                                onChange={(e) => updateSelectedWidget({ badgeHi: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <input
                                type="text"
                                placeholder="Card Title (Hindi)"
                                value={selectedWidget.titleHi || ''}
                                onChange={(e) => updateSelectedWidget({ titleHi: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <input
                                type="text"
                                placeholder="Card Title (English)"
                                value={selectedWidget.titleEn || ''}
                                onChange={(e) => updateSelectedWidget({ titleEn: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <textarea
                                rows={3}
                                placeholder="Card Description (Hindi)"
                                value={selectedWidget.bodyHi || ''}
                                onChange={(e) => updateSelectedWidget({ bodyHi: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <textarea
                                rows={3}
                                placeholder="Card Description (English)"
                                value={selectedWidget.bodyEn || ''}
                                onChange={(e) => updateSelectedWidget({ bodyEn: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                            </>
                          )}

                          {(selectedWidget.type === 'button' || selectedWidget.type === 'card') && (
                            <>
                              <input
                                type="text"
                                placeholder="Button Text (Hindi)"
                                value={selectedWidget.buttonLabelHi || ''}
                                onChange={(e) =>
                                  updateSelectedWidget({ buttonLabelHi: e.target.value })
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <input
                                type="text"
                                placeholder="Button Text (English)"
                                value={selectedWidget.buttonLabelEn || ''}
                                onChange={(e) =>
                                  updateSelectedWidget({ buttonLabelEn: e.target.value })
                                }
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                              <input
                                type="text"
                                placeholder="Link URL (#contact, #donate, https://...)"
                                value={selectedWidget.buttonUrl || ''}
                                onChange={(e) => updateSelectedWidget({ buttonUrl: e.target.value })}
                                className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                              />
                            </>
                          )}

                          {selectedWidget.type === 'button' && (
                            <select
                              value={selectedWidget.buttonVariant || 'saffron'}
                              onChange={(e) =>
                                updateSelectedWidget({
                                  buttonVariant: e.target.value as CmsWidget['buttonVariant'],
                                })
                              }
                              className="w-full px-2.5 py-1.5 text-xs border border-stone-300 rounded"
                            >
                              <option value="saffron">Style: Saffron Primary</option>
                              <option value="navy">Style: Navy Primary</option>
                              <option value="outline">Style: Outline</option>
                            </select>
                          )}

                          {selectedWidget.type === 'spacer' && (
                            <>
                              <div>
                                <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                                  Height: {selectedWidget.heightPx || 32}px
                                </label>
                                <input
                                  type="range"
                                  min={12}
                                  max={140}
                                  value={selectedWidget.heightPx || 32}
                                  onChange={(e) =>
                                    updateSelectedWidget({ heightPx: Number(e.target.value) })
                                  }
                                  className="w-full"
                                />
                              </div>
                              <label className="inline-flex items-center gap-2 text-xs">
                                <input
                                  type="checkbox"
                                  checked={Boolean(selectedWidget.showDivider)}
                                  onChange={(e) =>
                                    updateSelectedWidget({ showDivider: e.target.checked })
                                  }
                                />
                                <span>Show Divider Line</span>
                              </label>
                            </>
                          )}
                        </div>
                      ) : (
                        /* STYLE TAB */
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                              Alignment
                            </label>
                            <div className="grid grid-cols-3 gap-1.5">
                              {(
                                [
                                  { id: 'left', icon: AlignLeft },
                                  { id: 'center', icon: AlignCenter },
                                  { id: 'right', icon: AlignRight },
                                ] as const
                              ).map((al) => {
                                const Icon = al.icon;
                                return (
                                  <button
                                    key={al.id}
                                    type="button"
                                    onClick={() => updateWidgetStyle({ align: al.id })}
                                    className={`py-1.5 border rounded flex items-center justify-center cursor-pointer ${
                                      (selectedWidget.style?.align || 'left') === al.id
                                        ? 'bg-[#1A237E] text-white border-[#1A237E]'
                                        : 'bg-white text-stone-700 border-stone-300'
                                    }`}
                                  >
                                    <Icon className="w-3.5 h-3.5" />
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                                Column Span
                              </label>
                              <select
                                value={selectedWidget.colSpan || 1}
                                onChange={(e) =>
                                  updateSelectedWidget({
                                    colSpan: Number(e.target.value) as 1 | 2 | 3,
                                  })
                                }
                                className="w-full px-2 py-1.5 text-xs border border-stone-300 rounded"
                              >
                                <option value={1}>1 Column</option>
                                <option value={2}>2 Columns</option>
                                <option value={3}>3 Columns</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                                Font Size
                              </label>
                              <select
                                value={selectedWidget.style?.fontSize || 'md'}
                                onChange={(e) =>
                                  updateWidgetStyle({
                                    fontSize: e.target.value as 'sm' | 'md' | 'lg' | 'xl',
                                  })
                                }
                                className="w-full px-2 py-1.5 text-xs border border-stone-300 rounded"
                              >
                                <option value="sm">Small</option>
                                <option value="md">Medium</option>
                                <option value="lg">Large</option>
                                <option value="xl">Extra Large</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                                Text Color
                              </label>
                              <input
                                type="color"
                                value={selectedWidget.style?.textColor || '#1A237E'}
                                onChange={(e) => updateWidgetStyle({ textColor: e.target.value })}
                                className="w-full h-8 rounded border border-stone-300 cursor-pointer"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                                Box Background
                              </label>
                              <div className="flex items-center gap-1">
                                <input
                                  type="color"
                                  value={
                                    selectedWidget.style?.backgroundColor &&
                                    selectedWidget.style.backgroundColor !== 'transparent'
                                      ? selectedWidget.style.backgroundColor
                                      : '#FFFFFF'
                                  }
                                  onChange={(e) =>
                                    updateWidgetStyle({ backgroundColor: e.target.value })
                                  }
                                  className="flex-1 h-8 rounded border border-stone-300 cursor-pointer"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateWidgetStyle({ backgroundColor: 'transparent' })
                                  }
                                  className="px-2 py-1.5 text-[10px] border border-stone-300 rounded cursor-pointer"
                                >
                                  Clear
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                                Box Padding
                              </label>
                              <select
                                value={selectedWidget.style?.padding || 'none'}
                                onChange={(e) =>
                                  updateWidgetStyle({
                                    padding: e.target.value as 'none' | 'sm' | 'md',
                                  })
                                }
                                className="w-full px-2 py-1.5 text-xs border border-stone-300 rounded"
                              >
                                <option value="none">None</option>
                                <option value="sm">Small</option>
                                <option value="md">Medium</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                                Rounded Corners
                              </label>
                              <select
                                value={selectedWidget.style?.borderRadius || 'md'}
                                onChange={(e) =>
                                  updateWidgetStyle({
                                    borderRadius: e.target.value as 'none' | 'md' | 'xl',
                                  })
                                }
                                className="w-full px-2 py-1.5 text-xs border border-stone-300 rounded"
                              >
                                <option value="none">Square</option>
                                <option value="md">Rounded</option>
                                <option value="xl">Extra Round</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </aside>

          {/* RIGHT LIVE CANVAS */}
          <main className="flex-1 overflow-y-auto bg-stone-200 p-3 sm:p-6 flex justify-center">
            <div
              className={`${frameWidthClass} bg-[#FAFAFA] shadow-2xl rounded-lg overflow-hidden border border-stone-300 transition-all duration-200 h-fit`}
            >
              {/* Live Existing Page Content Preview */}
              {previewPage === 'home' && (
                <>
                  <HeroAndStats lang={lang} onOpenDonateModal={() => {}} />
                  <HighlightsAndUpdatesSection
                    lang={lang}
                    onVolunteerForEvent={() => {}}
                    onExploreSports={() => {}}
                  />
                </>
              )}
              {previewPage === 'about' && (
                <>
                  <AboutSection lang={lang} />
                  <InitiativesCarousel lang={lang} />
                  <FlagshipInstitutionsSection lang={lang} onExploreSports={() => {}} />
                  <LeadershipAndCalendar
                    lang={lang}
                    onVolunteerForEvent={() => {}}
                    showLeadership={true}
                    showCalendar={false}
                  />
                </>
              )}
              {previewPage === 'khel-mahotsav' && (
                <NarsinghKhelMahotsavSection lang={lang} onVolunteerForEvent={() => {}} />
              )}
              {previewPage === 'projects' && (
                <>
                  <PillarsAndArchive lang={lang} externalCategoryRequest={null} />
                  <LeadershipAndCalendar
                    lang={lang}
                    onVolunteerForEvent={() => {}}
                    showLeadership={false}
                    showCalendar={true}
                  />
                </>
              )}
              {previewPage === 'facebook-feed' && <FacebookFeedPage lang={lang} />}
              {previewPage === 'donate' && (
                <DonationSection lang={lang} onOpenReceiptModal={() => {}} />
              )}
              {previewPage === 'contact' && (
                <ContactSection lang={lang} prefilledEventNote="" />
              )}

              <CustomSectionsRenderer page={previewPage} lang={lang} />

              {/* INTERACTIVE ELEMENTOR VISUAL SECTIONS */}
              <VisualSectionsRenderer
                page={previewPage}
                lang={lang}
                builderControls={{
                  sections,
                  selectedSectionId,
                  selectedWidgetId,
                  onSelectSection: (sid) => {
                    setSelectedSectionId(sid);
                    setSelectedWidgetId(null);
                    setLeftTab('inspector');
                  },
                  onSelectWidget: (sid, wid) => {
                    setSelectedSectionId(sid);
                    setSelectedWidgetId(wid);
                    setLeftTab('inspector');
                  },
                  onMoveSection: moveSection,
                  onDuplicateSection: duplicateSection,
                  onDeleteSection: deleteSection,
                  onMoveWidget: moveWidget,
                  onDuplicateWidget: duplicateWidget,
                  onDeleteWidget: deleteWidget,
                  onDropNewWidget: (sid, wType, targetIdx) => insertWidget(wType, sid, targetIdx),
                  onMoveWidgetAcross: moveWidgetAcross,
                }}
              />

              {/* Elementor "+ Add Section" Canvas Dropzone */}
              <div className="p-8 bg-stone-50 border-t border-dashed border-stone-300 text-center">
                <p className="text-xs font-semibold text-stone-600 mb-3">
                  {lang === 'hi'
                    ? 'यहाँ नया विजुअल सेक्शन जोड़ें (या बाएँ पैनल से Widgets ड्रैग करें)'
                    : 'Add a new Elementor-style section here or drag widgets from the left panel'}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => addTemplateSection('banner')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Banner Section</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => addTemplateSection('two-col')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>2-Col Photo + Text</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => addTemplateSection('three-cards')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#1A237E] bg-white border border-[#1A237E] hover:bg-[#1A237E]/5 rounded-md cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>3-Card Grid</span>
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
