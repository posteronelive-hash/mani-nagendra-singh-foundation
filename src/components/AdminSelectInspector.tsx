import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Crosshair,
  Layers,
  LayoutGrid,
  Lock,
  Settings2,
  X,
} from 'lucide-react';
import type { PageId } from '../utils/routes';

interface AdminSelectInspectorProps {
  enabled: boolean;
  currentPage: PageId;
  lang: 'en' | 'hi';
  onOpenVisualBuilder: () => void;
  onOpenClassicCms: () => void;
  onLogout: () => Promise<void>;
}

interface SelectedElementInfo {
  tag: string;
  componentFile: string;
  sectionId: string;
  selector: string;
  textPreview: string;
  imageSrc?: string;
  href?: string;
  rect: { top: number; left: number; width: number; height: number };
}

const SECTION_TO_FILE: Record<string, string> = {
  top: 'src/components/HeroAndStats.tsx',
  highlights: 'src/components/HighlightsAndUpdatesSection.tsx',
  about: 'src/components/AboutSection.tsx',
  'initiatives-gallery': 'src/components/InitiativesCarousel.tsx',
  institutions: 'src/components/FlagshipInstitutionsSection.tsx',
  leadership: 'src/components/LeadershipAndCalendar.tsx',
  calendar: 'src/components/LeadershipAndCalendar.tsx',
  'khel-mahotsav': 'src/components/NarsinghKhelMahotsavSection.tsx',
  pillars: 'src/components/PillarsAndArchive.tsx',
  'initiatives-archive': 'src/components/PillarsAndArchive.tsx',
  'facebook-feed': 'src/components/FacebookFeedPage.tsx',
  news: 'src/components/NewsPortalPage.tsx',
  donate: 'src/components/DonationSection.tsx',
  contact: 'src/components/ContactAndFooter.tsx',
};

function resolveComponentFile(el: HTMLElement): { componentFile: string; sectionId: string } {
  const tagged = el.closest('[data-mnsf-component]') as HTMLElement | null;
  const section = el.closest('section[id]') as HTMLElement | null;
  const sectionId = section?.id || '';

  if (tagged?.dataset.mnsfComponent) {
    return { componentFile: tagged.dataset.mnsfComponent, sectionId };
  }
  if (sectionId && SECTION_TO_FILE[sectionId]) {
    return { componentFile: SECTION_TO_FILE[sectionId], sectionId };
  }
  if (el.closest('header') || el.closest('nav')) {
    return { componentFile: 'src/components/Navbar.tsx', sectionId: 'navbar' };
  }
  if (el.closest('footer')) {
    return { componentFile: 'src/components/ContactAndFooter.tsx', sectionId: 'footer' };
  }
  return { componentFile: 'src/App.tsx', sectionId: sectionId || 'page' };
}

function buildShortSelector(el: HTMLElement): string {
  const parts: string[] = [];
  let cur: HTMLElement | null = el;
  let depth = 0;
  while (cur && depth < 4 && cur.tagName !== 'BODY') {
    const tag = cur.tagName.toLowerCase();
    if (cur.id) {
      parts.unshift(`${tag}#${cur.id}`);
      break;
    }
    const parent: HTMLElement | null = cur.parentElement;
    if (parent) {
      const sameTagSiblings = Array.from(parent.children).filter(
        (c: Element) => c.tagName === cur!.tagName
      );
      if (sameTagSiblings.length > 1) {
        const idx = sameTagSiblings.indexOf(cur) + 1;
        parts.unshift(`${tag}:nth-of-type(${idx})`);
      } else {
        parts.unshift(tag);
      }
    } else {
      parts.unshift(tag);
    }
    cur = parent;
    depth++;
  }
  return parts.join(' > ');
}

export function AdminSelectInspector({
  enabled,
  currentPage,
  lang,
  onOpenVisualBuilder,
  onOpenClassicCms,
  onLogout,
}: AdminSelectInspectorProps) {
  const [selectMode, setSelectMode] = useState(false);
  const [hoverRect, setHoverRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    label: string;
  } | null>(null);
  const [selected, setSelected] = useState<SelectedElementInfo | null>(null);
  const [instruction, setInstruction] = useState('');
  const [copied, setCopied] = useState(false);

  const isInspectorUi = useCallback((target: EventTarget | null): boolean => {
    if (!(target instanceof Element)) return false;
    return Boolean(target.closest('[data-admin-inspector-ui="true"]'));
  }, []);

  useEffect(() => {
    if (!enabled || !selectMode) {
      setHoverRect(null);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      if (isInspectorUi(e.target)) {
        setHoverRect(null);
        return;
      }
      const el = e.target as HTMLElement | null;
      if (!el || el.tagName === 'HTML' || el.tagName === 'BODY') {
        setHoverRect(null);
        return;
      }
      const r = el.getBoundingClientRect();
      const { componentFile } = resolveComponentFile(el);
      const shortFile = componentFile.split('/').pop() || componentFile;
      setHoverRect({
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
        label: `<${el.tagName.toLowerCase()}> · ${shortFile}`,
      });
    };

    const onClickCapture = (e: MouseEvent) => {
      if (isInspectorUi(e.target)) return;
      const el = e.target as HTMLElement | null;
      if (!el || el.tagName === 'HTML' || el.tagName === 'BODY') return;

      e.preventDefault();
      e.stopPropagation();

      const r = el.getBoundingClientRect();
      const { componentFile, sectionId } = resolveComponentFile(el);
      const rawText = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 240);

      const img = el.tagName === 'IMG' ? (el as HTMLImageElement).getAttribute('src') || undefined : undefined;
      const link = el.closest('a')?.getAttribute('href') || undefined;

      setSelected({
        tag: el.tagName.toLowerCase(),
        componentFile,
        sectionId,
        selector: buildShortSelector(el),
        textPreview: rawText,
        imageSrc: img,
        href: link,
        rect: { top: r.top, left: r.left, width: r.width, height: r.height },
      });
      setSelectMode(false);
      setHoverRect(null);
      setCopied(false);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectMode(false);
        setHoverRect(null);
      }
    };

    document.addEventListener('mousemove', onMouseMove, true);
    document.addEventListener('click', onClickCapture, true);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousemove', onMouseMove, true);
      document.removeEventListener('click', onClickCapture, true);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [enabled, selectMode, isInspectorUi]);

  if (!enabled) return null;

  const buildChatPrompt = () => {
    if (!selected) return '';
    const lines = [
      `Edit @[${selected.componentFile}] (Page: #${currentPage}${selected.sectionId ? ` | Section: #${selected.sectionId}` : ''}):`,
      `Selected element: <${selected.tag}>${selected.textPreview ? ` "${selected.textPreview}"` : ''}`,
      `Selector: ${selected.selector}`,
    ];
    if (selected.imageSrc) lines.push(`Image src: ${selected.imageSrc}`);
    if (selected.href) lines.push(`Link href: ${selected.href}`);
    lines.push('');
    lines.push(
      `Requested change:\n${instruction.trim() || '(yahan likhein ki isme kya badalna hai)'}`
    );
    return lines.join('\n');
  };

  const handleCopyPrompt = async () => {
    const prompt = buildChatPrompt();
    if (!prompt) return;
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = prompt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <>
      {/* Live Hover Highlight Box (AI Studio style) */}
      {selectMode && hoverRect && (
        <div
          data-admin-inspector-ui="true"
          className="fixed pointer-events-none z-[70] border-2 border-[#2563EB] bg-[#2563EB]/10 rounded-xs transition-all duration-75"
          style={{
            top: hoverRect.top,
            left: hoverRect.left,
            width: hoverRect.width,
            height: hoverRect.height,
          }}
        >
          <span className="absolute -top-6 left-0 px-2 py-0.5 rounded bg-[#2563EB] text-white text-[10px] font-mono font-bold whitespace-nowrap shadow">
            {hoverRect.label}
          </span>
        </div>
      )}

      {/* Admin-Only Floating Control Pill (Top-Center / Bottom-Left) */}
      <div
        data-admin-inspector-ui="true"
        className="fixed top-3 left-1/2 -translate-x-1/2 z-[75] flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111859]/95 text-white border border-[#FFB300]/50 shadow-xl backdrop-blur-sm text-xs"
      >
        <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FFB300]/20 text-[#FFB300] font-bold text-[10px]">
          ADMIN
        </span>

        <button
          type="button"
          onClick={() => {
            setSelectMode((prev) => !prev);
            setSelected(null);
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold transition-colors cursor-pointer ${
            selectMode
              ? 'bg-[#2563EB] text-white animate-pulse'
              : 'bg-[#E65100] hover:bg-[#BF360C] text-white'
          }`}
        >
          <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {selectMode
              ? lang === 'hi'
                ? 'किसी हिस्से पर क्लिक करें (Esc)'
                : 'Click any element (Esc)'
              : lang === 'hi'
                ? 'Select to Edit'
                : 'Select to Edit'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenVisualBuilder}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 font-semibold cursor-pointer"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#FFB300]" aria-hidden="true" />
          <span className="hidden md:inline">Visual Builder</span>
        </button>

        <button
          type="button"
          onClick={onOpenClassicCms}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 font-semibold cursor-pointer"
        >
          <Settings2 className="w-3.5 h-3.5 text-[#FFB300]" aria-hidden="true" />
          <span className="hidden md:inline">CMS</span>
        </button>

        <button
          type="button"
          onClick={() => void onLogout()}
          title={lang === 'hi' ? 'Admin Mode बंद करें' : 'Lock / Hide Admin Bar'}
          className="p-1.5 rounded-full text-white/75 hover:text-white hover:bg-white/15 cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Selected Element Prompt / Edit Card */}
      {selected && (
        <div
          data-admin-inspector-ui="true"
          className="fixed bottom-4 right-4 z-[80] w-[calc(100vw-2rem)] max-w-md bg-white rounded-xl border-2 border-[#1A237E] shadow-2xl overflow-hidden"
        >
          <div className="px-4 py-3 bg-[#1A237E] text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Layers className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold truncate">
                {lang === 'hi' ? 'चयनित हिस्सा (Selected Element)' : 'Selected Element'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="p-1 hover:bg-white/15 rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3">
            <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 text-xs space-y-1">
              <p className="font-mono text-[11px] font-bold text-[#1A237E] truncate">
                {selected.componentFile}
              </p>
              <p className="font-mono text-[10px] text-stone-500 truncate">
                &lt;{selected.tag}&gt; · {selected.selector}
              </p>
              {selected.textPreview && (
                <p className="text-xs text-stone-800 line-clamp-2 pt-1 border-t border-stone-200">
                  "{selected.textPreview}"
                </p>
              )}
              {selected.imageSrc && (
                <p className="text-[11px] font-mono text-stone-600 truncate">
                  Image: {selected.imageSrc}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                {lang === 'hi'
                  ? 'इसमें क्या बदलाव करना है? (Chat में भेजने के लिए)'
                  : 'What change do you want here?'}
              </label>
              <textarea
                rows={3}
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'जैसे: इसका टेक्स्ट बदलकर "..." लिखो या रंग केसरिया करो'
                    : 'e.g. Change this heading text to ... or make button green'
                }
                className="w-full px-3 py-2 text-xs border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1A237E]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleCopyPrompt()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'hi' ? 'Copied! Chat में Ctrl+V करें' : 'Copied! Paste (Ctrl+V) in Chat'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {lang === 'hi' ? 'Chat Prompt कॉपी करें' : 'Copy Prompt for Chat'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  setSelectMode(true);
                }}
                className="px-3 py-2.5 text-xs font-semibold text-[#1A237E] border border-[#1A237E] rounded-md hover:bg-[#1A237E]/5 cursor-pointer"
              >
                {lang === 'hi' ? 'दूसरा चुनें' : 'Pick Another'}
              </button>
            </div>

            <p className="text-[11px] text-stone-500 leading-snug">
              {lang === 'hi'
                ? 'टिप: "Chat Prompt कॉपी करें" दबाने के बाद Antigravity चैट में Ctrl+V करके भेजें—मैं तुरंत कोड बदलकर लाइव कर दूंगा।'
                : 'Tip: After copying, press Ctrl+V in Antigravity chat and send—I will edit that exact component and deploy.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
