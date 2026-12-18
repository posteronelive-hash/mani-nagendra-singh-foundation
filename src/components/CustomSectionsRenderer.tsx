import { ExternalLink } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { CmsTargetPage } from '../types/cms';

interface CustomSectionsRendererProps {
  page: CmsTargetPage;
  lang: 'en' | 'hi';
}

export function CustomSectionsRenderer({ page, lang }: CustomSectionsRendererProps) {
  const { getSectionsForPage } = useCms();
  const sections = getSectionsForPage(page);

  if (sections.length === 0) return null;

  return (
    <>
      {sections.map((sec) => {
        const heading = lang === 'hi' ? sec.headingHi || sec.headingEn : sec.headingEn || sec.headingHi;
        const subheading =
          lang === 'hi' ? sec.subheadingHi || sec.subheadingEn : sec.subheadingEn || sec.subheadingHi;
        const body = lang === 'hi' ? sec.bodyHi || sec.bodyEn : sec.bodyEn || sec.bodyHi;
        const btnLabel =
          lang === 'hi'
            ? sec.buttonLabelHi || sec.buttonLabelEn
            : sec.buttonLabelEn || sec.buttonLabelHi;

        const containerTheme =
          sec.style === 'navy'
            ? 'bg-[#1A237E] text-white border-b border-[#111859]'
            : sec.style === 'saffron'
              ? 'bg-gradient-to-br from-[#FFF8F0] via-white to-[#FFFDF5] text-stone-900 border-b border-[#E65100]/25'
              : 'bg-white text-stone-900 border-b border-stone-200';

        const headingColor = sec.style === 'navy' ? 'text-white' : 'text-[#1A237E]';
        const subColor = sec.style === 'navy' ? 'text-[#FFB300]' : 'text-[#E65100]';
        const bodyColor = sec.style === 'navy' ? 'text-white/85' : 'text-stone-600';
        const btnClass =
          sec.style === 'navy'
            ? 'bg-[#FFB300] text-[#111859] hover:bg-[#FFA000]'
            : 'bg-[#E65100] text-white hover:bg-[#BF360C]';

        const isExternal = sec.buttonUrl ? /^https?:\/\//i.test(sec.buttonUrl) : false;

        return (
          <section key={sec.id} className={`py-12 lg:py-16 ${containerTheme}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                className={`grid grid-cols-1 ${
                  sec.imageUrl ? 'lg:grid-cols-12 gap-8 items-center' : ''
                }`}
              >
                <div className={sec.imageUrl ? 'lg:col-span-7' : 'max-w-4xl'}>
                  {subheading && (
                    <p className={`text-xs font-bold tracking-wider uppercase ${subColor}`}>
                      {subheading}
                    </p>
                  )}
                  {heading && (
                    <h2
                      className={`mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight ${headingColor} ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {heading}
                    </h2>
                  )}
                  {body && (
                    <div
                      className={`mt-4 text-sm sm:text-base leading-relaxed whitespace-pre-line ${bodyColor}`}
                    >
                      {body}
                    </div>
                  )}
                  {btnLabel && sec.buttonUrl && (
                    <div className="mt-6">
                      <a
                        href={sec.buttonUrl}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md transition-colors ${btnClass}`}
                      >
                        <span>{btnLabel}</span>
                        {isExternal && <ExternalLink className="w-4 h-4" aria-hidden="true" />}
                      </a>
                    </div>
                  )}
                </div>

                {sec.imageUrl && (
                  <div className="lg:col-span-5">
                    <div className="rounded-xl overflow-hidden border border-black/10 shadow-sm bg-stone-100">
                      <img
                        src={sec.imageUrl}
                        alt={heading || 'Foundation update'}
                        className="w-full max-h-[360px] object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
