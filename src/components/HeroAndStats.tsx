import { useEffect, useRef, useState } from 'react';
import { ArrowRight, HeartHandshake, Volume2, VolumeX } from 'lucide-react';
import {
  FOUNDATION_IMAGES,
  IMPACT_METRICS,
  ORGANIZATION_INFO,
  type ImpactMetric,
} from '../data/foundationData';
import { MemorialTributeFrame } from './MemorialTributeFrame';

interface HeroAndStatsProps {
  lang: 'en' | 'hi';
  onOpenDonateModal: () => void;
}

function AnimatedStatNumber({ metric, lang }: { metric: ImpactMetric; lang: 'en' | 'hi' }) {
  const [displayValue, setDisplayValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimated) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(metric.value);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          const duration = 1200;
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(metric.value * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [metric.value, hasAnimated]);

  const accentClass =
    metric.accent === 'emerald'
      ? 'text-[#2E7D32]'
      : metric.accent === 'navy'
        ? 'text-[#1A237E]'
        : 'text-[#E65100]';

  const localizedSuffix =
    lang === 'hi' && metric.suffix.trim().toUpperCase() === 'KM' ? ' किमी' : metric.suffix;

  return (
    <div
      ref={ref}
      className={`text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums ${accentClass}`}
    >
      {displayValue.toLocaleString('en-IN')}
      {localizedSuffix}
    </div>
  );
}

const HERO_FACEBOOK_REEL_EMBED_FALLBACK =
  'https://www.facebook.com/plugins/video.php?href=' +
  encodeURIComponent('https://www.facebook.com/reel/1528587065369740') +
  '&show_text=false&autoplay=true&mute=1&t=0';

export function HeroAndStats({ lang, onOpenDonateModal }: HeroAndStatsProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [streamFailed, setStreamFailed] = useState(false);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (videoRef.current.paused) {
        void videoRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <section id="top" className="bg-[#FAFAFA] border-b border-stone-200">
      {/* Operational Institutional Ribbon */}
      <div className="bg-[#1A237E] text-white/90 border-b border-[#111859]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-white/85">
            <span>
              {lang === 'hi'
                ? `स्थापना: ${ORGANIZATION_INFO.establishedHi}`
                : `Est. ${ORGANIZATION_INFO.established}`}
            </span>
            <span aria-hidden="true" className="text-[#FFB300]">·</span>
            <span className="font-mono">
              {lang === 'hi'
                ? `पंजीकरण: ${ORGANIZATION_INFO.registrationNo}`
                : `Reg. ${ORGANIZATION_INFO.registrationNo}`}
            </span>
            <span aria-hidden="true" className="text-[#FFB300]">·</span>
            <span className="font-mono">
              {lang === 'hi'
                ? `नीति आयोग आईडी: ${ORGANIZATION_INFO.nitiAayogId}`
                : `NITI Aayog ID: ${ORGANIZATION_INFO.nitiAayogId}`}
            </span>
            <span aria-hidden="true" className="text-[#FFB300]">·</span>
            <span className="text-[#FFB300] font-medium">
              {lang === 'hi' ? 'धारा 12A एवं 80G कर-मुक्त' : '12A & 80G Exempt'}
            </span>
          </div>
          <span className="text-white/75 hidden md:inline">{ORGANIZATION_INFO.domain}</span>
        </div>
      </div>

      {/* Main Editorial Hero Split: Narrative (Left) + Narmada Ghat & Monu Bhaiya Tribute (Right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#E65100] mb-3">
              {lang === 'hi'
                ? 'गोटेगांव, जिला नरसिंहपुर, मध्य प्रदेश · पंजीकृत सामाजिक सेवा संस्था'
                : 'Gotegaon, District Narsinghpur, Madhya Pradesh · Registered NGO'}
            </p>

            <h1
              className={`${
                lang === 'hi' ? 'font-devanagari' : ''
              } text-3xl sm:text-4xl lg:text-[2.45rem] font-extrabold text-[#1A237E] leading-[1.2] tracking-tight text-balance`}
            >
              {lang === 'hi' ? ORGANIZATION_INFO.taglineHi : ORGANIZATION_INFO.taglineEn}
            </h1>

            <p className="mt-3 text-base sm:text-lg font-bold text-stone-900 leading-snug tracking-tight">
              {lang === 'hi'
                ? 'मणिनागेंद्र सिंह फाउंडेशन — शिक्षा, स्वास्थ्य, खेल, जल संरक्षण और संस्कृति को समर्पित'
                : 'Mani Nagendra Singh Foundation — Dedicated to Education, Healthcare, Sports & Heritage'}
            </p>

            <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
              {lang === 'hi'
                ? 'वर्ष 2023 से नरसिंहपुर जिले एवं मध्य प्रदेश में निःशुल्क चिकित्सा एवं नेत्र शिविर, सैनिक स्कूल व विधायक पाठशाला, युवा खेल प्रशिक्षण, सींगरी व माँ नर्मदा संरक्षण तथा सामाजिक कल्याण के क्षेत्र में निरंतर सेवारत।'
                : 'Serving District Narsinghpur and Madhya Pradesh since May 2023 across Healthcare, Education, Rural Sports, River Conservation, and Social Welfare — built on public trust, transparency, and community participation.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenDonateModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E65100]"
              >
                <HeartHandshake className="w-4 h-4" aria-hidden="true" />
                {lang === 'hi' ? 'सहयोग करें (दान एवं 80G रसीद)' : 'Support Our Cause (Donate)'}
              </button>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-[#1A237E] bg-white border border-stone-300 hover:border-[#1A237E] hover:bg-[#1A237E]/5 rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1A237E]"
              >
                {lang === 'hi' ? 'हमारे प्रमुख प्रकल्प देखें' : 'Explore Our Initiatives'}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Visual Duo: Narmada Ghat Visual Complemented by Dignified Memorial Tribute Frame */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
            {/* Autoplaying Maa Narmada Safai Abhiyaan Video Showcase */}
            <div className="sm:col-span-7 flex flex-col min-h-[340px] sm:min-h-[410px] rounded-xl overflow-hidden border border-stone-200 bg-[#0B1038] shadow-xs">
              <div className="relative flex-1 min-h-[285px] sm:min-h-[345px] w-full flex items-center justify-center bg-[#060922] overflow-hidden">
                {!streamFailed ? (
                  <>
                    <video
                      ref={videoRef}
                      src="/api/hero-video"
                      poster={FOUNDATION_IMAGES.hero}
                      autoPlay
                      muted={isMuted}
                      loop
                      playsInline
                      controls
                      preload="auto"
                      onError={() => setStreamFailed(true)}
                      className="w-full h-full max-h-[390px] object-contain bg-[#060922]"
                    />
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={
                        isMuted
                          ? lang === 'hi'
                            ? 'आवाज़ चालू करें'
                            : 'Unmute video'
                          : lang === 'hi'
                            ? 'आवाज़ बंद करें'
                            : 'Mute video'
                      }
                      className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-black/65 hover:bg-black/85 text-white text-[11px] font-semibold border border-white/20 transition-colors cursor-pointer"
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-[#FFB300]" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'आवाज़ चालू करें' : 'Sound Off'}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-[#FFB300]" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'आवाज़ चालू' : 'Sound On'}</span>
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <div className="relative w-full h-full overflow-hidden">
                    <iframe
                      title={
                        lang === 'hi' ? 'माँ नर्मदा सफाई अभियान वीडियो' : 'Maa Narmada Safai Abhiyaan Video'
                      }
                      src={HERO_FACEBOOK_REEL_EMBED_FALLBACK}
                      className="w-full h-[calc(100%+64px)] -mt-[64px] border-0 overflow-hidden bg-transparent"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                )}
              </div>

              <div className="bg-[#111859] border-t border-white/10 px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p
                    className={`text-sm font-bold text-[#FFB300] truncate ${
                      lang === 'hi' ? 'font-devanagari' : ''
                    }`}
                  >
                    {lang === 'hi' ? 'माँ नर्मदा सफाई अभियान' : 'Maa Narmada Safai Abhiyaan'}
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-white/85 truncate">
                    {lang === 'hi'
                      ? 'मणिनागेंद्र सिंह फाउंडेशन · जिला नरसिंहपुर'
                      : 'Mani Nagendra Singh Foundation · District Narsinghpur'}
                  </p>
                </div>
              </div>
            </div>

            {/* Dignified Memorial Tribute Frame for Late Shri Mani Nagendra Singh Patel ('Monu Bhaiya') */}
            <div className="sm:col-span-5">
              <MemorialTributeFrame lang={lang} variant="hero" />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Impact Stats Strip */}
        <div className="mt-10 lg:mt-12 bg-white border border-stone-200 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.id} className="p-6 flex flex-col justify-between">
                <div>
                  <AnimatedStatNumber metric={metric} lang={lang} />
                  <h2 className="mt-2 text-base font-bold text-stone-900">
                    {lang === 'hi' ? metric.labelHi : metric.labelEn}
                  </h2>
                </div>
                <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                  {lang === 'hi' ? metric.contextHi : metric.contextEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
