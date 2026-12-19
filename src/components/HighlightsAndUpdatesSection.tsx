import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  ExternalLink,
  HeartHandshake,
  MapPin,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { FOUNDATION_IMAGES, ORGANIZATION_INFO } from '../data/foundationData';
import { useCms } from '../context/CmsContext';
import { FacebookFeedWidget } from './FacebookFeedWidget';

interface HighlightsAndUpdatesSectionProps {
  lang: 'en' | 'hi';
  onVolunteerForEvent: (eventTitle: string) => void;
  onExploreSports: () => void;
}

type HighlightModalKey = 'kabaddi' | 'hockey' | null;

export function HighlightsAndUpdatesSection({
  lang,
  onVolunteerForEvent,
  onExploreSports,
}: HighlightsAndUpdatesSectionProps) {
  const { activeNotices } = useCms();
  const [activeModal, setActiveModal] = useState<HighlightModalKey>(null);
  const [kabaddiImgFailed, setKabaddiImgFailed] = useState(false);
  const [hockeyImgFailed, setHockeyImgFailed] = useState(false);

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal]);

  const kabaddiSchedule =
    lang === 'hi'
      ? [
          '20 जनवरी: भव्य उद्घाटन समारोह, मार्च पास्ट एवं प्रारंभिक लीग मुकाबले',
          '21 जनवरी: अखिल भारतीय शीर्ष टीमों एवं प्रो कबड्डी स्टार खिलाड़ियों के लीग मैच',
          '22 जनवरी: क्वार्टर फाइनल एवं सेमीफाइनल महामुकाबले (रात्रिकालीन फ्लडलाइट)',
          '23 जनवरी: भव्य फाइनल मुकाबला, पुरस्कार वितरण एवं खिलाड़ी सम्मान समारोह',
        ]
      : [
          '20 January: Grand Opening Ceremony, Teams March Past & League Openers',
          '21 January: All-India League Fixtures featuring Pro Kabaddi Star Players',
          '22 January: Quarter-Finals & Floodlit Semi-Final Clashes',
          '23 January: Grand Championship Final & Prize Distribution Ceremony',
        ];

  const hockeyHighlights =
    lang === 'hi'
      ? [
          'प्रदेश की प्रमुख हॉकी टीमों की उत्साहपूर्ण सहभागिता और उच्चस्तरीय प्रतिस्पर्धा',
          'नरसिंहपुर के खेल मैदान में हज़ारों दर्शकों एवं खेल प्रेमियों की गरिमामयी उपस्थिति',
          'ग्रामीण व क्षेत्रीय युवा खिलाड़ियों को राज्य स्तरीय मंच और प्रोत्साहन',
          'खेल भावना, अनुशासन और सामुदायिक एकता का अविस्मरणीय उत्सव',
        ]
      : [
          'Premier hockey teams from across Madhya Pradesh competing in high-spirit matches',
          'Enthusiastic turnout of spectators, sports mentors, and civic dignitaries in Narsinghpur',
          'Strong state-level platform inspiring rural and regional youth athletes',
          'Celebration of sportsmanship, fair play, and community pride',
        ];

  return (
    <>
      {/* PRIORITY DISPLAY: UPCOMING & RECENT HIGHLIGHTS DUAL-CARD BANNER */}
      <section
        id="highlights"
        className="py-12 lg:py-16 bg-white border-b border-stone-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E65100]">
                {lang === 'hi'
                  ? 'प्रमुख आयोजन एवं ताज़ा झलकियाँ'
                  : 'Upcoming & Recent Highlights'}
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#1A237E] tracking-tight text-balance">
                {lang === 'hi'
                  ? 'आगामी महाआयोजन एवं हालिया सफल कार्यक्रम'
                  : 'Priority Sports & Community Milestones'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-500">
              {lang === 'hi'
                ? 'गोटेगांव · जिला नरसिंहपुर, मध्य प्रदेश'
                : 'Gotegaon · District Narsinghpur, Madhya Pradesh'}
            </p>
          </div>

          {activeNotices.length > 0 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeNotices.map((notice) => {
                const title =
                  lang === 'hi' ? notice.titleHi || notice.titleEn : notice.titleEn || notice.titleHi;
                const desc =
                  lang === 'hi'
                    ? notice.descriptionHi || notice.descriptionEn
                    : notice.descriptionEn || notice.descriptionHi;
                const dateLabel = lang === 'hi' ? notice.dateHi : notice.dateEn;
                const locLabel = lang === 'hi' ? notice.locationHi : notice.locationEn;
                const ctaLabel =
                  lang === 'hi'
                    ? notice.ctaLabelHi || notice.ctaLabelEn
                    : notice.ctaLabelEn || notice.ctaLabelHi;
                const isExt = notice.ctaLink ? /^https?:\/\//i.test(notice.ctaLink) : false;

                return (
                  <article
                    key={notice.id}
                    className="rounded-xl border border-[#E65100]/35 bg-[#FFF9F2] p-5 flex flex-col sm:flex-row gap-4 justify-between shadow-xs"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#E65100]">
                        <span>{lang === 'hi' ? notice.badgeHi || 'ताज़ा सूचना' : notice.badgeEn || 'LIVE NOTICE'}</span>
                        {dateLabel && (
                          <>
                            <span className="text-stone-400">·</span>
                            <span className="text-stone-700">{dateLabel}</span>
                          </>
                        )}
                        {locLabel && (
                          <>
                            <span className="text-stone-400">·</span>
                            <span className="text-stone-600">{locLabel}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-[#1A237E] leading-snug">
                        {title}
                      </h3>
                      {desc && (
                        <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed whitespace-pre-line">
                          {desc}
                        </p>
                      )}
                      {ctaLabel && notice.ctaLink && (
                        <a
                          href={notice.ctaLink}
                          target={isExt ? '_blank' : undefined}
                          rel={isExt ? 'noopener noreferrer' : undefined}
                          className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md"
                        >
                          <span>{ctaLabel}</span>
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    {notice.imageUrl && (
                      <img
                        src={notice.imageUrl}
                        alt={title}
                        className="w-full sm:w-32 h-32 object-cover rounded-lg border border-stone-200 shrink-0"
                      />
                    )}
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* LEFT CARD: UPCOMING MEGA EVENT (HIGHLIGHTED) */}
            <article className="bg-gradient-to-br from-[#FFF8F0] via-white to-[#FFFDF5] border-2 border-[#E65100]/45 ring-1 ring-[#FFB300]/30 shadow-[0_8px_24px_-12px_rgba(230,81,0,0.32)] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-150 hover:border-[#E65100]">
              <div>
                <div className="h-1.5 w-full bg-gradient-to-r from-[#E65100] via-[#FFB300] to-[#E65100]" />
                <div className="aspect-[16/9] bg-[#1A237E] relative overflow-hidden border-b border-[#E65100]/20">
                  {!kabaddiImgFailed ? (
                    <img
                      src={FOUNDATION_IMAGES.proKabaddi}
                      alt={
                        lang === 'hi'
                          ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट गोटेगांव'
                          : 'National Pro Kabaddi Tournament Gotegaon'
                      }
                      referrerPolicy="no-referrer"
                      onError={() => setKabaddiImgFailed(true)}
                      className="w-full h-full object-cover object-top transition-transform duration-200 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-gradient-to-br from-[#1A237E] to-[#E65100]">
                      <Trophy className="w-8 h-8 text-[#FFB300] mb-2" aria-hidden="true" />
                      <p className="text-sm font-bold">
                        {lang === 'hi'
                          ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट'
                          : 'National Pro Kabaddi Tournament'}
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 py-3.5 flex items-center justify-between gap-2 text-xs text-white/95">
                    <span className="font-semibold text-[#FFB300]">
                      {lang === 'hi' ? '20 से 23 जनवरी' : '20th – 23rd January'}
                    </span>
                    <span className="truncate text-white/85">
                      {lang === 'hi'
                        ? 'सहयोग क्रीड़ा मंडल, गोटेगांव'
                        : 'Sahyog Kreeda Mandal, Gotegaon'}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                    <span className="font-bold tracking-wider text-[#E65100]">
                      {lang === 'hi' ? 'आगामी भव्य आयोजन' : 'UPCOMING MEGA EVENT'}
                    </span>
                    <span aria-hidden="true" className="text-stone-400">·</span>
                    <span className="text-stone-500 font-medium">
                      {lang === 'hi' ? 'गोटेगांव, नरसिंहपुर' : 'Gotegaon, Narsinghpur'}
                    </span>
                  </div>

                  <h3
                    className={`mt-2 text-xl sm:text-2xl font-bold text-[#1A237E] leading-snug ${
                      lang === 'hi' ? 'font-devanagari' : ''
                    }`}
                  >
                    {lang === 'hi'
                      ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट (20 से 23 जनवरी)'
                      : 'National Pro Kabaddi Tournament (20th – 23rd January)'}
                  </h3>

                  <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                    {lang === 'hi'
                      ? 'सहयोग क्रीड़ा मंडल, गोटेगांव द्वारा आयोजित। देशभर की शीर्ष टीमों और प्रो कबड्डी के स्टार खिलाड़ियों का रोमांचक महामुकाबला।'
                      : 'Organized by Sahyog Kreeda Mandal, Gotegaon. Witness thrilling action as Pro Kabaddi star players and top teams from across India compete on one grand stage.'}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModal('kabaddi')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E65100]"
                >
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi' ? 'कार्यक्रम व जानकारी देखें' : 'View Schedule / Details'}
                  </span>
                </button>
              </div>
            </article>

            {/* RIGHT CARD: RECENTLY CONCLUDED PROGRAM */}
            <article className="bg-[#FAFAFA] border border-stone-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#1A237E]/45">
              <div>
                <div className="aspect-[16/9] bg-[#1A237E] relative overflow-hidden border-b border-stone-200">
                  {!hockeyImgFailed ? (
                    <img
                      src="/assets/aistudio/928941235_1636054541182953_7488205408113983101_n_3a1da2bb.jpg"
                      alt={
                        lang === 'hi'
                          ? 'विधायक कप राज्य स्तरीय हॉकी प्रतियोगिता नरसिंहपुर'
                          : 'Vidhayak Cup State Level Hockey Tournament Narsinghpur'
                      }
                      referrerPolicy="no-referrer"
                      onError={() => setHockeyImgFailed(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-200 hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white bg-gradient-to-br from-[#1A237E] to-[#2E7D32]">
                      <Trophy className="w-8 h-8 text-[#FFB300] mb-2" aria-hidden="true" />
                      <p className="text-sm font-bold">
                        {lang === 'hi'
                          ? 'विधायक कप राज्य स्तरीय हॉकी प्रतियोगिता'
                          : 'Vidhayak Cup State Level Hockey Tournament'}
                      </p>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 py-3.5 flex items-center justify-between gap-2 text-xs text-white/95">
                    <span className="font-semibold text-[#FFB300]">
                      {lang === 'hi' ? 'राज्य स्तरीय हॉकी महाकुंभ' : 'State Level Championship'}
                    </span>
                    <span className="truncate text-white/85">
                      {lang === 'hi' ? 'नरसिंहपुर, मध्य प्रदेश' : 'Narsinghpur, Madhya Pradesh'}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                    <span className="font-bold tracking-wider text-[#2E7D32]">
                      {lang === 'hi' ? 'हालिया सफल आयोजन' : 'RECENTLY CONCLUDED'}
                    </span>
                    <span aria-hidden="true" className="text-stone-400">·</span>
                    <span className="text-stone-500 font-medium">
                      {lang === 'hi' ? 'जिला मुख्यालय, नरसिंहपुर' : 'District HQ, Narsinghpur'}
                    </span>
                  </div>

                  <h3
                    className={`mt-2 text-xl sm:text-2xl font-bold text-[#1A237E] leading-snug ${
                      lang === 'hi' ? 'font-devanagari' : ''
                    }`}
                  >
                    {lang === 'hi'
                      ? 'विधायक कप राज्य स्तरीय हॉकी प्रतियोगिता'
                      : 'Vidhayak Cup State Level Hockey Tournament'}
                  </h3>

                  <p className="mt-2.5 text-sm text-stone-600 leading-relaxed">
                    {lang === 'hi'
                      ? 'नरसिंहपुर में खेल भावना और क्षेत्रीय प्रतिभा का भव्य उत्सव, जिसमें प्रदेश की प्रमुख हॉकी टीमों और खेल प्रेमियों ने उत्साहपूर्वक भाग लिया।'
                      : 'A grand celebration of sportsmanship and regional talent, bringing together premier hockey teams and enthusiastic spectators in Narsinghpur.'}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModal('hockey')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1A237E] bg-white border border-stone-300 hover:border-[#1A237E] hover:bg-[#1A237E]/5 rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1A237E]"
                >
                  <span>{lang === 'hi' ? 'झलकियाँ देखें' : 'View Highlights'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* LIVE OFFICIAL FACEBOOK FEED SECTION (DIRECTLY BELOW HIGHLIGHTS) */}
      <section className="py-12 lg:py-16 bg-[#FAFAFA] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#1877F2]">
                {lang === 'hi' ? 'आधिकारिक सोशल संवाद' : 'Official Community Dispatches'}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#1A237E] tracking-tight text-balance">
                {lang === 'hi'
                  ? 'फाउंडेशन के ताज़ा कार्यक्रम एवं लाइव अपडेट्स'
                  : 'Live Announcements & Field Updates'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                {lang === 'hi'
                  ? 'स्वास्थ्य शिविर, खेल प्रतियोगिताएं, शैक्षणिक पहल और सामाजिक अभियानों की ताज़ा सूचनाएं सीधे हमारे आधिकारिक फेसबुक पेज से यहाँ प्राप्त करें।'
                  : 'Follow real-time announcements, match fixtures, medical camp schedules, and community milestones published directly on our official Facebook page.'}
              </p>

              <div className="mt-6 divide-y divide-stone-200 border-y border-stone-200 text-sm">
                <a
                  href="#initiatives-gallery"
                  className="py-3.5 flex items-center justify-between text-stone-800 hover:text-[#E65100] font-semibold transition-colors"
                >
                  <span>
                    {lang === 'hi' ? 'प्रमुख सेवा अभियानों की फोटो गैलरी' : 'Key Initiatives Photo Gallery'}
                  </span>
                  <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#institutions"
                  className="py-3.5 flex items-center justify-between text-stone-800 hover:text-[#E65100] font-semibold transition-colors"
                >
                  <span>
                    {lang === 'hi'
                      ? 'प्रमुख संस्थान एवं सहयोगी संस्थाएं'
                      : 'Flagship Institutions & Associate Bodies'}
                  </span>
                  <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#initiatives-archive"
                  className="py-3.5 flex items-center justify-between text-stone-800 hover:text-[#E65100] font-semibold transition-colors"
                >
                  <span>
                    {lang === 'hi'
                      ? '55 क्रमवार कार्यों का आधिकारिक अभिलेख'
                      : '55-Work Official Chronological Register'}
                  </span>
                  <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#leadership"
                  className="py-3.5 flex items-center justify-between text-stone-800 hover:text-[#E65100] font-semibold transition-colors"
                >
                  <span>
                    {lang === 'hi'
                      ? 'संगठन संरचना, 7 समितियाँ एवं नेतृत्व चार्ट'
                      : 'Organizational Hierarchy & 7 Committees'}
                  </span>
                  <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#facebook-feed"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1877F2] hover:bg-[#145DBF] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>
                    {lang === 'hi' ? 'पूरा फेसबुक फ़ीड देखें' : 'Open Facebook Feed Page'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1A237E] bg-white border border-stone-300 hover:border-[#1A237E] hover:bg-[#1A237E]/5 rounded-md transition-colors whitespace-nowrap"
                >
                  <span>{lang === 'hi' ? 'सभी सेवा कार्य देखें' : 'View All Works'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={ORGANIZATION_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#1877F2] hover:underline whitespace-nowrap"
                >
                  <span>{lang === 'hi' ? 'Facebook.com पर खोलें' : 'Open on Facebook.com'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FacebookFeedWidget lang={lang} compact />
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTION CARDS LINKING DIRECTLY TO KHEL MAHOTSAV, DONATE & CONTACT */}
      <section className="py-12 lg:py-16 bg-[#F4F2EE] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#E65100]">
              {lang === 'hi' ? 'त्वरित सेवा एवं सहभागिता' : 'Quick Actions'}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#1A237E] tracking-tight">
              {lang === 'hi'
                ? 'सीधे जुड़ें — खेल महोत्सव, 80G सहयोग एवं स्वयंसेवक पंजीयन'
                : 'Get Involved — Khel Mahotsav, 80G Support & Volunteering'}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="#khel-mahotsav"
              className="group bg-white border border-stone-200 hover:border-[#E65100] rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#E65100]">01</span>
                  <Trophy className="w-5 h-5 text-[#E65100]" aria-hidden="true" />
                </div>
                <h3
                  className={`mt-4 text-lg font-bold text-[#1A237E] group-hover:text-[#E65100] transition-colors ${
                    lang === 'hi' ? 'font-devanagari' : ''
                  }`}
                >
                  {lang === 'hi'
                    ? 'नरसिंह खेल महोत्सव 2026-27'
                    : 'Narsingh Khel Mahotsav 2026-27'}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {lang === 'hi'
                    ? '11 खेल प्रतियोगिताएं, ई-सर्टिफिकेट डाउनलोड, लाइव फैन पोल एवं आयोजन शेड्यूल देखें।'
                    : 'Explore all 11 tournaments, digital e-certificate portal, live fan poll, and match schedules.'}
                </p>
              </div>
              <span className="mt-5 pt-4 border-t border-stone-100 inline-flex items-center justify-between text-sm font-semibold text-[#E65100]">
                <span>{lang === 'hi' ? 'खेल महोत्सव खोलें' : 'Open Khel Mahotsav'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>

            <a
              href="#donate"
              className="group bg-white border border-stone-200 hover:border-[#2E7D32] rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D32]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#2E7D32]">02</span>
                  <HeartHandshake className="w-5 h-5 text-[#2E7D32]" aria-hidden="true" />
                </div>
                <h3
                  className={`mt-4 text-lg font-bold text-[#1A237E] group-hover:text-[#2E7D32] transition-colors ${
                    lang === 'hi' ? 'font-devanagari' : ''
                  }`}
                >
                  {lang === 'hi'
                    ? 'सहयोग एवं दान (धारा 80G कर-मुक्त)'
                    : 'Donate — Section 80G Tax Exempt'}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {lang === 'hi'
                    ? 'HDFC बैंक खाता विवरण, UPI "To Bank Account" मार्गदर्शन एवं आधिकारिक 80G रसीद प्राप्त करें।'
                    : 'Verified HDFC bank accounts, UPI bank transfer instructions, and official 80G tax receipts.'}
                </p>
              </div>
              <span className="mt-5 pt-4 border-t border-stone-100 inline-flex items-center justify-between text-sm font-semibold text-[#2E7D32]">
                <span>{lang === 'hi' ? 'सहयोग पेज पर जाएं' : 'Go to Donations'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>

            <a
              href="#contact"
              className="group bg-white border border-stone-200 hover:border-[#1A237E] rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A237E]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#1A237E]">03</span>
                  <Users className="w-5 h-5 text-[#1A237E]" aria-hidden="true" />
                </div>
                <h3
                  className={`mt-4 text-lg font-bold text-[#1A237E] ${
                    lang === 'hi' ? 'font-devanagari' : ''
                  }`}
                >
                  {lang === 'hi'
                    ? 'स्वयंसेवक पंजीयन एवं संपर्क'
                    : 'Volunteer Registration & Contact'}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {lang === 'hi'
                    ? 'डिजिटल स्वयंसेवक कार्ड बनवाएं, मुख्यालय गोटेगांव का पता, संपर्क नंबर एवं गूगल मैप देखें।'
                    : 'Generate your Digital Volunteer Card, view Gotegaon HQ contact details, and live Google Map.'}
                </p>
              </div>
              <span className="mt-5 pt-4 border-t border-stone-100 inline-flex items-center justify-between text-sm font-semibold text-[#1A237E]">
                <span>{lang === 'hi' ? 'संपर्क व पंजीयन खोलें' : 'Volunteer & Contact'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* MODAL: PRO KABADDI SCHEDULE / HOCKEY HIGHLIGHTS */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="highlight-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white rounded-xl border border-stone-200 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 sticky top-0 bg-white z-10">
              <span
                className={`text-xs font-bold tracking-wider ${
                  activeModal === 'kabaddi' ? 'text-[#E65100]' : 'text-[#2E7D32]'
                }`}
              >
                {activeModal === 'kabaddi'
                  ? lang === 'hi'
                    ? 'आगामी भव्य आयोजन · 20 से 23 जनवरी'
                    : 'UPCOMING MEGA EVENT · 20th – 23rd January'
                  : lang === 'hi'
                    ? 'हालिया सफल आयोजन · नरसिंहपुर'
                    : 'RECENTLY CONCLUDED · Narsinghpur'}
              </span>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label={lang === 'hi' ? 'विवरण बंद करें' : 'Close details'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-stone-200 bg-stone-100 mb-5">
                <img
                  src={
                    activeModal === 'kabaddi'
                      ? FOUNDATION_IMAGES.proKabaddi
                      : '/assets/aistudio/928941235_1636054541182953_7488205408113983101_n_3a1da2bb.jpg'
                  }
                  alt={
                    activeModal === 'kabaddi'
                      ? lang === 'hi'
                        ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट'
                        : 'National Pro Kabaddi Tournament'
                      : lang === 'hi'
                        ? 'विधायक कप राज्य स्तरीय हॉकी प्रतियोगिता'
                        : 'Vidhayak Cup State Level Hockey Tournament'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <h3
                id="highlight-modal-title"
                className={`text-xl font-bold text-[#1A237E] ${
                  lang === 'hi' ? 'font-devanagari' : ''
                }`}
              >
                {activeModal === 'kabaddi'
                  ? lang === 'hi'
                    ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट (20 से 23 जनवरी)'
                    : 'National Pro Kabaddi Tournament (20th – 23rd January)'
                  : lang === 'hi'
                    ? 'विधायक कप राज्य स्तरीय हॉकी प्रतियोगिता'
                    : 'Vidhayak Cup State Level Hockey Tournament'}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E65100]" aria-hidden="true" />
                  <span>
                    {activeModal === 'kabaddi'
                      ? lang === 'hi'
                        ? 'सहयोग क्रीड़ा मंडल, गोटेगांव (जिला नरसिंहपुर)'
                        : 'Sahyog Kreeda Mandal, Gotegaon (Dist. Narsinghpur)'
                      : lang === 'hi'
                        ? 'जिला मुख्यालय, नरसिंहपुर, मध्य प्रदेश'
                        : 'District HQ, Narsinghpur, Madhya Pradesh'}
                  </span>
                </span>
              </div>

              <p className="mt-4 text-sm text-stone-700 leading-relaxed">
                {activeModal === 'kabaddi'
                  ? lang === 'hi'
                    ? 'सहयोग क्रीड़ा मंडल, गोटेगांव द्वारा आयोजित। देशभर की शीर्ष टीमों और प्रो कबड्डी के स्टार खिलाड़ियों का रोमांचक महामुकाबला।'
                    : 'Organized by Sahyog Kreeda Mandal, Gotegaon. Witness thrilling action as Pro Kabaddi star players and top teams from across India compete on one grand stage.'
                  : lang === 'hi'
                    ? 'नरसिंहपुर में खेल भावना और क्षेत्रीय प्रतिभा का भव्य उत्सव, जिसमें प्रदेश की प्रमुख हॉकी टीमों और खेल प्रेमियों ने उत्साहपूर्वक भाग लिया।'
                    : 'A grand celebration of sportsmanship and regional talent, bringing together premier hockey teams and enthusiastic spectators in Narsinghpur.'}
              </p>

              <div className="mt-5 pt-5 border-t border-stone-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {activeModal === 'kabaddi'
                    ? lang === 'hi'
                      ? 'प्रस्तावित कार्यक्रम रूपरेखा'
                      : 'Tournament Schedule Overview'
                    : lang === 'hi'
                      ? 'प्रतियोगिता की प्रमुख झलकियाँ'
                      : 'Key Tournament Highlights'}
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-800">
                  {(activeModal === 'kabaddi' ? kabaddiSchedule : hockeyHighlights).map(
                    (point, idx) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#E65100] mt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-md cursor-pointer"
                >
                  {lang === 'hi' ? 'बंद करें' : 'Close'}
                </button>
                {activeModal === 'kabaddi' ? (
                  <button
                    type="button"
                    onClick={() => {
                      const title =
                        lang === 'hi'
                          ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट (20 से 23 जनवरी)'
                          : 'National Pro Kabaddi Tournament (20th – 23rd January)';
                      setActiveModal(null);
                      onVolunteerForEvent(title);
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md cursor-pointer"
                  >
                    {lang === 'hi'
                      ? 'आयोजन हेतु स्वयंसेवक / संपर्क करें'
                      : 'Volunteer / Event Inquiry'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveModal(null);
                      onExploreSports();
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer"
                  >
                    {lang === 'hi' ? 'सभी खेल आयोजन देखें' : 'Explore All Sports Events'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
