import { MEMORIAL_TRIBUTE } from '../data/foundationData';

interface MemorialTributeFrameProps {
  lang: 'en' | 'hi';
  variant: 'hero' | 'about';
}

const MONU_BHAIYA_PORTRAIT = '/assets/aistudio/MONU_BHAIYA_288543f2.webp';

export function MemorialTributeFrame({ lang, variant }: MemorialTributeFrameProps) {
  const isHero = variant === 'hero';

  if (isHero) {
    return (
      <figure className="h-full bg-gradient-to-b from-[#FBF9F5] to-[#F4EFE6] border border-stone-200 rounded-xl overflow-hidden flex flex-col">
        {/* Full-Width Large Portrait Frame (No Circle) */}
        <div className="relative flex-1 min-h-[250px] sm:min-h-[270px] w-full bg-gradient-to-b from-[#FBF7EE] via-[#F2E9D8] to-[#E6D8BE] overflow-hidden border-b border-[#C89B3C]/35 flex items-end justify-center">
          <img
            src={MONU_BHAIYA_PORTRAIT}
            alt={lang === 'hi' ? MEMORIAL_TRIBUTE.nameHi : MEMORIAL_TRIBUTE.nameEn}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Respectful Memorial Caption Block */}
        <div className="p-4 sm:p-5 text-center bg-white/80">
          <p className="text-[11px] font-semibold tracking-wider text-[#E65100]">
            {lang === 'hi' ? 'प्रेरणास्रोत एवं कीर्ति शेष' : MEMORIAL_TRIBUTE.kickerEn}
          </p>
          <p
            className={`mt-1 text-sm sm:text-base font-bold text-[#1A237E] leading-snug ${
              lang === 'hi' ? 'font-devanagari' : ''
            }`}
          >
            {lang === 'hi' ? MEMORIAL_TRIBUTE.nameHi : MEMORIAL_TRIBUTE.nameEn}
          </p>
          <figcaption
            className={`mt-2 text-xs text-stone-700 leading-relaxed ${
              lang === 'hi' ? 'font-devanagari' : ''
            }`}
          >
            {lang === 'hi' ? MEMORIAL_TRIBUTE.captionHi : MEMORIAL_TRIBUTE.captionEn}
          </figcaption>
        </div>
      </figure>
    );
  }

  return (
    <figure className="bg-gradient-to-b from-[#FBF9F5] to-[#F4EFE6] border border-stone-200 rounded-xl overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
        {/* Full Rectangular Portrait Frame (No Circle) */}
        <div className="sm:col-span-5 min-h-[220px] bg-gradient-to-b from-[#FBF7EE] via-[#F2E9D8] to-[#E6D8BE] border-b sm:border-b-0 sm:border-r border-[#C89B3C]/35 overflow-hidden flex items-end justify-center">
          <img
            src={MONU_BHAIYA_PORTRAIT}
            alt={lang === 'hi' ? MEMORIAL_TRIBUTE.nameHi : MEMORIAL_TRIBUTE.nameEn}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="sm:col-span-7 p-5 sm:p-6 bg-white/80 flex flex-col justify-center text-center sm:text-left">
          <p className="text-xs font-semibold tracking-wider text-[#E65100]">
            {lang === 'hi' ? 'हमारे प्रेरणास्रोत' : MEMORIAL_TRIBUTE.kickerEn}
          </p>
          <h3
            className={`mt-1 text-base sm:text-lg font-bold text-[#1A237E] leading-snug ${
              lang === 'hi' ? 'font-devanagari' : ''
            }`}
          >
            {lang === 'hi' ? MEMORIAL_TRIBUTE.nameHi : MEMORIAL_TRIBUTE.nameEn}
          </h3>
          <div className="my-2.5 w-12 h-px bg-[#C89B3C]/60 mx-auto sm:mx-0" aria-hidden="true" />
          <figcaption
            className={`text-xs sm:text-sm text-stone-700 leading-relaxed ${
              lang === 'hi' ? 'font-devanagari' : ''
            }`}
          >
            {lang === 'hi' ? MEMORIAL_TRIBUTE.captionHi : MEMORIAL_TRIBUTE.captionEn}
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
