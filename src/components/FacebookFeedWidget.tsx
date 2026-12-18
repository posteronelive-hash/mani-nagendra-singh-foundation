import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { ORGANIZATION_INFO } from '../data/foundationData';

interface FacebookFeedWidgetProps {
  lang: 'en' | 'hi';
  compact?: boolean;
}

function FacebookEmblem() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 text-[#1877F2] shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  );
}

export function FacebookFeedWidget({ lang, compact = false }: FacebookFeedWidgetProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [embedWidth, setEmbedWidth] = useState(460);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);

  const embedHeight = compact ? 380 : 520;
  const pageUrl = ORGANIZATION_INFO.facebookUrl;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    let timer: number | undefined;

    const measure = () => {
      const available = Math.floor(node.clientWidth);
      if (available <= 0) return;
      // Facebook Page Plugin supports widths strictly between 180px and 500px
      const clamped = Math.max(260, Math.min(500, available));
      setEmbedWidth((prev) => (Math.abs(prev - clamped) >= 16 ? clamped : prev));
    };

    measure();

    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(measure, 200);
    });
    observer.observe(node);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const pluginSrc = useMemo(() => {
    const params = new URLSearchParams({
      href: pageUrl,
      tabs: 'timeline',
      width: String(embedWidth),
      height: String(embedHeight),
      small_header: 'true',
      adapt_container_width: 'true',
      hide_cover: compact ? 'true' : 'false',
      show_facepile: 'false',
    });
    return `https://www.facebook.com/plugins/page.php?${params.toString()}`;
  }, [pageUrl, embedWidth, embedHeight, compact]);

  return (
    <aside
      aria-label={
        lang === 'hi'
          ? 'मणिनागेंद्र सिंह फाउंडेशन लाइव फेसबुक अपडेट्स'
          : 'Mani Nagendra Singh Foundation Live Facebook Updates'
      }
      className="h-full bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col justify-between"
    >
      {/* Top Feed Header */}
      <div className="px-5 py-4 border-b border-stone-200 bg-white flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <FacebookEmblem />
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-[#1A237E] leading-tight truncate">
              {lang === 'hi'
                ? 'ताज़ा कार्यक्रम · लाइव फेसबुक अपडेट्स'
                : 'Latest Programs · Live Facebook Feed'}
            </h2>
            <p className="mt-0.5 text-xs text-stone-500 truncate">
              MANINAGENDRASINGHFOUNDATION
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setIframeLoaded(false);
              setReloadNonce((n) => n + 1);
            }}
            title={lang === 'hi' ? 'फ़ीड रिफ्रेश करें' : 'Refresh Facebook feed'}
            aria-label={lang === 'hi' ? 'फ़ीड रिफ्रेश करें' : 'Refresh Facebook feed'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-[#1A237E] hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
          </button>
          <a
            href={pageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#1877F2] hover:bg-[#145DBF] rounded-md transition-colors whitespace-nowrap"
          >
            <span>{lang === 'hi' ? 'फेसबुक खोलें' : 'Open Facebook'}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Live Facebook Page Plugin Timeline */}
      <div
        ref={containerRef}
        className={`relative flex-1 bg-[#FAFAFA] flex items-center justify-center px-2 py-2 ${
          compact ? 'min-h-[380px]' : 'min-h-[520px]'
        }`}
      >
        {!iframeLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
            <FacebookEmblem />
            <p className="mt-3 text-sm font-semibold text-[#1A237E]">
              {lang === 'hi'
                ? 'फेसबुक लाइव अपडेट्स लोड हो रहे हैं...'
                : 'Loading live Facebook timeline...'}
            </p>
            <p className="mt-1 text-xs text-stone-500 max-w-xs">
              {lang === 'hi'
                ? 'फाउंडेशन के ताज़ा कार्यक्रम और पोस्ट सीधे हमारे आधिकारिक फेसबुक पेज से यहाँ दिखाई देते हैं।'
                : 'Recent programs and announcements published on our official Facebook page appear automatically here.'}
            </p>
          </div>
        )}

        <iframe
          key={`${embedWidth}-${reloadNonce}`}
          title={
            lang === 'hi'
              ? 'मणिनागेंद्र सिंह फाउंडेशन आधिकारिक फेसबुक फ़ीड'
              : 'Mani Nagendra Singh Foundation Official Facebook Feed'
          }
          src={pluginSrc}
          width={embedWidth}
          height={embedHeight}
          onLoad={() => setIframeLoaded(true)}
          className="border-0 overflow-hidden block mx-auto relative z-10 bg-transparent"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>

      {/* Bottom Direct Fallback / Follow Bar */}
      <div className="px-5 py-3 border-t border-stone-200 bg-[#FAFAFA] flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
        <span>
          {lang === 'hi'
            ? 'फेसबुक पर नया पोस्ट आते ही यहाँ स्वतः अपडेट होता है'
            : 'Updates automatically as new posts are published on Facebook'}
        </span>
        <a
          href={pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1877F2] hover:underline whitespace-nowrap"
        >
          {lang === 'hi' ? 'सभी पोस्ट देखें →' : 'View All Posts →'}
        </a>
      </div>
    </aside>
  );
}
