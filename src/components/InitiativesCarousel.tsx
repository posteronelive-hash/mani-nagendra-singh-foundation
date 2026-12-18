import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { FOUNDATION_IMAGES } from '../data/foundationData';
import { useCms } from '../context/CmsContext';

interface InitiativesCarouselProps {
  lang: 'en' | 'hi';
}

interface CarouselSlide {
  id: string;
  image: string;
  titleEn: string;
  subtitleEn: string;
  fullCaptionEn: string;
  titleHi: string;
  subtitleHi: string;
  fullCaptionHi: string;
}

const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'vishal-dangal',
    image: FOUNDATION_IMAGES.dangal,
    titleEn: 'Vishal Inami Dangal — Shivaji Ground',
    subtitleEn: '87 thrilling wrestler bouts honoring traditional Indian akhada heritage.',
    fullCaptionEn:
      'Vishal Inami Dangal — 87 wrestler bouts at Shivaji Ground (Church Ground), Narsinghpur.',
    titleHi: 'विशाल ईनामी दंगल — शिवाजी मैदान',
    subtitleHi: '87 जोड़े पहलवानों के रोमांचक मुकाबले और पारंपरिक कुश्ती का भव्य सम्मान।',
    fullCaptionHi:
      'विशाल ईनामी दंगल — शिवाजी मैदान, नरसिंहपुर में 87 जोड़े पहलवानों के रोमांचक मुकाबले।',
  },
  {
    id: 'medical-camps',
    image: FOUNDATION_IMAGES.healthcare,
    titleEn: 'Free Mega Medical Camps',
    subtitleEn: 'Bringing specialist healthcare to rural doorsteps.',
    fullCaptionEn: 'Free Mega Medical Camps — Bringing specialist healthcare to rural doorsteps.',
    titleHi: 'निःशुल्क विशाल स्वास्थ्य शिविर',
    subtitleHi: 'ग्रामीण अंचलों तक विशेषज्ञ चिकित्सा सेवाएँ।',
    fullCaptionHi: 'निःशुल्क विशाल स्वास्थ्य शिविर — ग्रामीण अंचलों तक विशेषज्ञ चिकित्सा सेवाएँ।',
  },
  {
    id: 'singri-river',
    image: FOUNDATION_IMAGES.environment,
    titleEn: 'Singri River Rejuvenation',
    subtitleEn: 'Restoring our lifeline through community-led conservation.',
    fullCaptionEn:
      'Singri River Rejuvenation — Restoring our lifeline through community-led conservation.',
    titleHi: 'सिंगरी नदी जीर्णोद्धार',
    subtitleHi: 'जनसहभागिता से जीवनदायिनी नदी का संरक्षण व पुनर्जीवन।',
    fullCaptionHi: 'सिंगरी नदी जीर्णोद्धार — जनसहभागिता से जीवनदायिनी नदी का संरक्षण व पुनर्जीवन।',
  },
  {
    id: 'rural-sports',
    image: FOUNDATION_IMAGES.sports,
    titleEn: 'Rural Sports Promotion',
    subtitleEn: 'Nurturing athletic talent through year-round tournaments.',
    fullCaptionEn:
      'Rural Sports Promotion — Nurturing athletic talent through year-round tournaments.',
    titleHi: 'ग्रामीण खेल प्रोत्साहन',
    subtitleHi: 'वर्ष भर चलने वाली प्रतियोगिताओं से खेल प्रतिभाओं को मंच।',
    fullCaptionHi: 'ग्रामीण खेल प्रोत्साहन — वर्ष भर चलने वाली प्रतियोगिताओं से खेल प्रतिभाओं को मंच।',
  },
  {
    id: 'education-youth',
    image: FOUNDATION_IMAGES.education,
    titleEn: 'Education & Youth Empowerment',
    subtitleEn: 'Supporting scholarships, guidance, and modern learning.',
    fullCaptionEn:
      'Education & Youth Empowerment — Supporting scholarships, guidance, and modern learning.',
    titleHi: 'शिक्षा एवं युवा सशक्तिकरण',
    subtitleHi: 'छात्रवृत्ति, मार्गदर्शन और आधुनिक शिक्षा को बढ़ावा।',
    fullCaptionHi: 'शिक्षा एवं युवा सशक्तिकरण — छात्रवृत्ति, मार्गदर्शन और आधुनिक शिक्षा को बढ़ावा।',
  },
  {
    id: 'green-gotegaon',
    image: FOUNDATION_IMAGES.plantation,
    titleEn: 'Green Gotegaon Plantation Drive',
    subtitleEn: 'Building a cleaner, greener tomorrow.',
    fullCaptionEn: 'Green Gotegaon Plantation Drive — Building a cleaner, greener tomorrow.',
    titleHi: 'हरित गोटेगांव वृक्षारोपण अभियान',
    subtitleHi: 'स्वच्छ और हरे-भरे कल की ओर सार्थक कदम।',
    fullCaptionHi: 'हरित गोटेगांव वृक्षारोपण अभियान — स्वच्छ और हरे-भरे कल की ओर सार्थक कदम।',
  },
  {
    id: 'social-welfare',
    image: FOUNDATION_IMAGES.social,
    titleEn: 'Social Welfare & Community Support',
    subtitleEn: 'Standing beside families in every hour of need.',
    fullCaptionEn:
      'Social Welfare & Community Support — Standing beside families in every hour of need.',
    titleHi: 'जनसेवा एवं सामाजिक सहयोग',
    subtitleHi: 'हर ज़रूरत के समय समाज के साथ निरंतर सहभागिता।',
    fullCaptionHi: 'जनसेवा एवं सामाजिक सहयोग — हर ज़रूरत के समय समाज के साथ निरंतर सहभागिता।',
  },
];

export function InitiativesCarousel({ lang }: InitiativesCarouselProps) {
  const { activeSlides } = useCms();
  const slides = useMemo<CarouselSlide[]>(() => {
    const customMapped: CarouselSlide[] = activeSlides.map((s) => ({
      id: s.id,
      image: s.imageUrl,
      titleEn: s.titleEn || s.titleHi,
      subtitleEn: s.subtitleEn || s.subtitleHi,
      fullCaptionEn: `${s.titleEn || s.titleHi}${s.subtitleEn ? ` — ${s.subtitleEn}` : ''}`,
      titleHi: s.titleHi || s.titleEn,
      subtitleHi: s.subtitleHi || s.subtitleEn,
      fullCaptionHi: `${s.titleHi || s.titleEn}${s.subtitleHi ? ` — ${s.subtitleHi}` : ''}`,
    }));
    return [...customMapped, ...CAROUSEL_SLIDES];
  }, [activeSlides]);

  const [isDesktop, setIsDesktop] = useState(true);
  const [startIndex, setStartIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const visibleCount = isDesktop ? 3 : 1;
  const maxStartIndex = Math.max(0, slides.length - visibleCount);

  useEffect(() => {
    setStartIndex((prev) => Math.min(prev, maxStartIndex));
  }, [maxStartIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % slides.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + slides.length) % slides.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, slides.length]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStartIndex : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStartIndex ? 0 : prev + 1));
  };

  const visibleSlides = slides.slice(startIndex, startIndex + visibleCount);
  const activeSlide = lightboxIndex !== null ? slides[lightboxIndex] : null;

  return (
    <section
      id="initiatives-gallery"
      className="py-16 lg:py-20 bg-white border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Arrow Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#2E7D32]">
              {lang === 'hi' ? 'प्रमुख सेवा पहलें · फोटो गैलरी' : 'Key Initiatives Gallery'}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#1A237E] tracking-tight text-balance">
              {lang === 'hi'
                ? 'ज़मीनी सेवा और समाज उत्थान की प्रमुख झलकियाँ'
                : 'High-Impact Programs Across Rural Madhya Pradesh'}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs font-semibold text-stone-500 tabular-nums">
              {isDesktop
                ? `${startIndex + 1}–${startIndex + visibleCount} / ${slides.length}`
                : `${startIndex + 1} / ${slides.length}`}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={lang === 'hi' ? 'पिछली स्लाइड' : 'Previous initiatives'}
                className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-stone-300 bg-white text-[#1A237E] hover:border-[#1A237E] hover:bg-[#1A237E]/5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={lang === 'hi' ? 'अगली स्लाइड' : 'Next initiatives'}
                className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-stone-300 bg-white text-[#1A237E] hover:border-[#1A237E] hover:bg-[#1A237E]/5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Cards on Desktop / 1 Card on Mobile */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleSlides.map((slide, idx) => {
            const absoluteIdx = startIndex + idx;
            const imgFailed = failedImages[slide.id];
            return (
              <article
                key={slide.id}
                onClick={() => setLightboxIndex(absoluteIdx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIndex(absoluteIdx);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group bg-[#FAFAFA] border border-stone-200 hover:border-[#1A237E]/45 rounded-xl overflow-hidden flex flex-col transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
              >
                <div className="aspect-[4/3] bg-stone-100 border-b border-stone-200 overflow-hidden relative">
                  {!imgFailed ? (
                    <img
                      src={slide.image}
                      alt={lang === 'hi' ? slide.fullCaptionHi : slide.fullCaptionEn}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                      }
                      className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-[#1A237E] to-[#2E7D32] text-white">
                      <span className="text-sm font-bold">
                        {lang === 'hi' ? slide.titleHi : slide.titleEn}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#E65100] tabular-nums">
                      0{absoluteIdx + 1}
                    </p>
                    <p
                      className={`mt-1.5 text-sm sm:text-base text-stone-700 leading-relaxed ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      <strong className="font-bold text-[#1A237E]">
                        {lang === 'hi' ? slide.titleHi : slide.titleEn}
                      </strong>{' '}
                      — {lang === 'hi' ? slide.subtitleHi : slide.subtitleEn}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Restrained Step Pagination Indicators */}
        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={lang === 'hi' ? 'गैलरी स्लाइड चयन' : 'Gallery slide indicators'}
        >
          {Array.from({ length: maxStartIndex + 1 }).map((_, idx) => {
            const isActive = idx === startIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={
                  lang === 'hi' ? `स्लाइड समूह ${idx + 1}` : `View slide set ${idx + 1}`
                }
                onClick={() => setStartIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-150 cursor-pointer ${
                  isActive ? 'w-8 bg-[#1A237E]' : 'w-3 bg-stone-300 hover:bg-stone-400'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Initiative Photo */}
      {activeSlide && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="carousel-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-white rounded-xl border border-stone-200 max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200">
              <span className="font-mono text-xs font-semibold text-stone-500 tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex - 1 + slides.length) % slides.length)
                  }
                  aria-label={lang === 'hi' ? 'पिछला चित्र' : 'Previous photo'}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % slides.length)}
                  aria-label={lang === 'hi' ? 'अगला चित्र' : 'Next photo'}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label={lang === 'hi' ? 'बंद करें' : 'Close preview'}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="aspect-[16/10] bg-stone-100 overflow-hidden">
              <img
                src={activeSlide.image}
                alt={lang === 'hi' ? activeSlide.fullCaptionHi : activeSlide.fullCaptionEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain bg-stone-950"
              />
            </div>

            <div className="p-5 sm:p-6">
              <h3
                id="carousel-lightbox-title"
                className={`text-lg font-bold text-[#1A237E] ${
                  lang === 'hi' ? 'font-devanagari' : ''
                }`}
              >
                {lang === 'hi' ? activeSlide.titleHi : activeSlide.titleEn}
              </h3>
              <p
                className={`mt-1.5 text-sm text-stone-700 leading-relaxed ${
                  lang === 'hi' ? 'font-devanagari' : ''
                }`}
              >
                {lang === 'hi' ? activeSlide.fullCaptionHi : activeSlide.fullCaptionEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
