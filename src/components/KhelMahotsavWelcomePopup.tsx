import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  HeartHandshake,
  MapPin,
  Mic,
  Trophy,
  X,
} from 'lucide-react';
import { FOUNDATION_LOGO } from '../data/foundationData';
import {
  getTournamentsWithEffectiveStatus,
  KHEL_TOURNAMENTS,
  KHEL_VENUE_INFO,
} from '../data/khelMahotsavData';
import { navigateToHash } from '../utils/routes';

interface KhelMahotsavWelcomePopupProps {
  lang: 'en' | 'hi';
}

const AUTO_CLOSE_MS = 5000;

export function ComicNewBadge({
  lang,
  size = 'sm',
}: {
  lang: 'en' | 'hi';
  size?: 'sm' | 'md';
}) {
  const isHi = lang === 'hi';
  const dims = size === 'md' ? 'w-14 h-9' : 'w-11 h-7';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center shrink-0 select-none comic-pop-badge ${dims}`}
    >
      <svg
        viewBox="0 0 88 52"
        className="w-full h-full overflow-visible drop-shadow-[1px_2px_0px_rgba(26,35,126,0.95)]"
        role="img"
        aria-hidden="true"
      >
        {/* Red-orange comic offset back-burst */}
        <polygon
          points="44,3 53,12 67,5 68,18 84,18 75,28 85,39 69,39 65,50 52,42 43,51 34,42 20,49 18,37 3,37 13,27 4,16 19,17 22,5 35,12"
          fill="#E65100"
          transform="translate(2.2, 2.2)"
        />
        {/* Bright comic yellow jagged starburst with bold dark ink stroke */}
        <polygon
          points="44,3 53,12 67,5 68,18 84,18 75,28 85,39 69,39 65,50 52,42 43,51 34,42 20,49 18,37 3,37 13,27 4,16 19,17 22,5 35,12"
          fill="#FFE600"
          stroke="#1A237E"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Bold comic lettering */}
        <text
          x="44"
          y={isHi ? '31.5' : '32'}
          textAnchor="middle"
          fill="#B71C1C"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          paintOrder="stroke"
          fontWeight="900"
          fontSize={isHi ? '17.5' : '16.5'}
          letterSpacing={isHi ? '0' : '1'}
          className={isHi ? 'font-devanagari' : 'font-sans'}
        >
          {isHi ? 'नया' : 'NEW'}
        </text>
      </svg>
    </span>
  );
}

export function KhelMahotsavWelcomePopup({ lang }: KhelMahotsavWelcomePopupProps) {
  const isHi = lang === 'hi';
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    const navEntry = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (navEntry?.type === 'reload') return true;
    const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    const pathname = window.location.pathname.toLowerCase();
    // Skip the welcome popup when a visitor arrives directly via a shared event or news deep-link
    if (
      pathname.startsWith('/news/') ||
      hash === 'news' ||
      hash === 'news-admin' ||
      hash.startsWith('news/') ||
      hash === 'monu-bhaiya-jayanti' ||
      hash === 'kavi-sammelan' ||
      hash === 'blood-physio' ||
      hash === 'tennis-cricket' ||
      hash.startsWith('khel-mahotsav/')
    ) {
      return false;
    }
    return true;
  });
  const [remainingMs, setRemainingMs] = useState(AUTO_CLOSE_MS);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isTouchPaused, setIsTouchPaused] = useState(false);

  const isPaused = isHoverPaused || isTouchPaused;
  const allTournaments = getTournamentsWithEffectiveStatus();
  const currentOngoing = allTournaments.filter((t) => t.status === 'ongoing');
  const recentCompleted = [...allTournaments]
    .filter((t) => t.status === 'completed')
    .sort((a, b) => {
      const dateDiff = b.endDate.localeCompare(a.endDate);
      if (dateDiff !== 0) return dateDiff;
      return a.serialNo - b.serialNo;
    })
    .slice(0, 2);
  const upcomingLimit = recentCompleted.length > 0 ? 2 : 3;
  const featuredUpcoming = allTournaments
    .filter((t) => t.status === 'upcoming')
    .slice(0, upcomingLimit);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || isPaused) return;

    let lastTick = Date.now();
    const interval = window.setInterval(() => {
      const now = Date.now();
      const delta = now - lastTick;
      lastTick = now;

      setRemainingMs((prev) => {
        const next = Math.max(0, prev - delta);
        if (next <= 0) {
          setIsOpen(false);
        }
        return next;
      });
    }, 50);

    return () => {
      window.clearInterval(interval);
    };
  }, [isOpen, isPaused]);

  if (!isOpen) return null;

  const remainingSeconds = Math.max(1, Math.ceil(remainingMs / 1000));
  const progressRatio = Math.max(0, Math.min(1, remainingMs / AUTO_CLOSE_MS));

  const handleGoToKhelMahotsav = () => {
    setIsOpen(false);
    navigateToHash('#khel-mahotsav');
  };

  const handleGoToTournament = (tournamentId: string) => {
    setIsOpen(false);
    navigateToHash(`#khel-mahotsav/${tournamentId}`);
  };

  const handleGoToSewaSaptahEvent = (
    eventId: 'monu-bhaiya-jayanti' | 'kavi-sammelan' | 'blood-physio' | 'tennis-cricket'
  ) => {
    setIsOpen(false);
    navigateToHash(`#${eventId}`);
  };

  const sewaSaptahEvents: {
    id: 'monu-bhaiya-jayanti' | 'kavi-sammelan' | 'blood-physio' | 'tennis-cricket';
    titleHi: string;
    titleEn: string;
    dateHi: string;
    dateEn: string;
    tone: 'saffron' | 'crimson' | 'emerald';
  }[] = [
    {
      id: 'monu-bhaiya-jayanti',
      titleHi: 'मोनू भैया जन्म जयंती समारोह — संपूर्ण कार्यक्रम रूपरेखा (मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी)',
      titleEn: 'Monu Bhaiya Birth Anniversary — Full Schedule (Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji)',
      dateHi: '28 दिसंबर 2026 (सोमवार) · प्रातः 9:00 से दोपहर 1:00 बजे तक',
      dateEn: '28 Dec 2026 (Monday) · 9:00 AM – 1:00 PM',
      tone: 'saffron',
    },
    {
      id: 'blood-physio',
      titleHi: 'रक्तदान एवं निःशुल्क फिजियोथेरेपी शिविर (शासकीय अस्पताल, गोटेगांव)',
      titleEn: 'Blood Donation & Free Physiotherapy Camp (Govt. Hospital, Gotegaon)',
      dateHi: '28 दिसंबर 2026 · सुबह 10:00 बजे से (मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी)',
      dateEn: '28 Dec 2026 · 10:00 AM (Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji)',
      tone: 'crimson',
    },
    {
      id: 'tennis-cricket',
      titleHi: 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट (₹2 लाख विजेता · मिनी स्टेडियम, गोटेगांव)',
      titleEn: 'Grand Tennis Ball Cricket Tournament (₹2 Lakh Winner · Gotegaon)',
      dateHi: '28 दिसंबर 2026 · दोपहर 1:00 बजे से शुभारंभ (16 टीमें)',
      dateEn: '28 Dec 2026 · 1:00 PM Inauguration (16 Teams)',
      tone: 'emerald',
    },
  ];

  const completedSewaSaptahEvents: {
    id: 'kavi-sammelan';
    titleHi: string;
    titleEn: string;
    dateHi: string;
    dateEn: string;
  }[] = [
    {
      id: 'kavi-sammelan',
      titleHi: 'अटल जी 102वीं जयंती: विराट कवि सम्मेलन (अटल पथ, नरसिंहपुर)',
      titleEn: 'Atal Jayanti (102nd): Virat Kavi Sammelan (Atal Path, Narsinghpur)',
      dateHi: '25 दिसंबर 2026 (संपन्न · रिकॉर्डिंग व 24 फ़ोटो देखें)',
      dateEn: '25 Dec 2026 (Completed · Watch Replay & 24 Photos)',
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="khel-welcome-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1347]/70 backdrop-blur-[2px] animate-[popupFadeIn_200ms_ease-out]"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border-2 border-[#FFB300]/80 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onTouchStart={() => {
          setIsTouchPaused(true);
          setRemainingMs((prev) => Math.max(prev, AUTO_CLOSE_MS));
        }}
        onTouchEnd={() => setIsTouchPaused(false)}
        onTouchCancel={() => setIsTouchPaused(false)}
      >
        {/* Top Festive Header Band */}
        <div className="bg-gradient-to-r from-[#1A237E] via-[#212D94] to-[#E65100] px-5 sm:px-7 pt-5 pb-5 text-white relative">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={FOUNDATION_LOGO}
                alt={
                  isHi
                    ? 'मणिनागेंद्र सिंह फाउंडेशन प्रतीक चिह्न'
                    : 'Mani Nagendra Singh Foundation Crest'
                }
                className="w-11 h-11 rounded-full object-contain bg-white p-0.5 shrink-0 border border-[#FFB300]"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <ComicNewBadge lang={lang} size="sm" />
                  <span className="text-xs font-extrabold tracking-wide text-[#FFE082]">
                    {isHi ? 'वर्तमान में जारी भव्य आयोजन' : 'LIVE NOW · ONGOING EVENT'}
                  </span>
                </div>
                <h2
                  id="khel-welcome-popup-title"
                  className={`mt-1 text-xl sm:text-2xl font-extrabold text-white leading-tight ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {isHi ? KHEL_VENUE_INFO.titleHi : KHEL_VENUE_INFO.titleEn}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={isHi ? 'पॉपअप बंद करें' : 'Close announcement'}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-xs sm:text-sm text-white/90 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
            <span className={isHi ? 'font-devanagari' : ''}>
              {isHi
                ? 'मुख्य थीम: युवाओं की शक्ति – नशामुक्ति · नरसिंहपुर (म.प्र.) · मणिनागेंद्र सिंह फाउंडेशन'
                : 'Theme: Youth Power – Addiction-Free Youth · Narsinghpur (M.P.) · Mani Nagendra Singh Foundation'}
            </span>
          </p>
        </div>

        {/* Monu Bhaiya Janm Jayanti Sewa Saptah + Khel Mahotsav Preview */}
        <div className="px-5 sm:px-7 py-5 bg-[#FFFDF9] space-y-4">
          {/* NEW YEAR 2027 GREETING BANNER */}
          <div className="rounded-xl bg-gradient-to-r from-[#1A237E] via-[#4A148C] to-[#E65100] p-4 sm:p-5 text-white shadow-lg border-2 border-[#FFB300]/80 text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFB300] text-[#1A237E] text-[11px] font-extrabold tracking-wide">
              <span>🎉 {isHi ? '1 जनवरी 2027 · नव वर्ष विशेष' : '1 January 2027 · New Year Special'} ✨</span>
            </div>
            <h3 className={`text-lg sm:text-xl font-extrabold text-[#FFE082] leading-snug ${isHi ? 'font-devanagari' : ''}`}>
              {isHi
                ? 'नव वर्ष 2027 की हार्दिक शुभकामनाएँ!'
                : 'Warm Wishes for a Happy New Year 2027!'}
            </h3>
            <p className={`text-xs sm:text-sm text-white/95 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
              {isHi
                ? 'मणिनागेंद्र सिंह फाउंडेशन की ओर से आपको और आपके परिवार को नए साल की ढेर सारी बधाई। आइए, इस नव वर्ष में हम सब मिलकर समाज सेवा और सकारात्मक बदलाव की इस यात्रा को आगे बढ़ाएँ।'
                : 'Warmest New Year greetings from Mani Nagendra Singh Foundation to you and your family. Let us come together in this New Year to carry forward the journey of community service and positive change.'}
            </p>
          </div>

          {/* TOP FEATURED: 28 DEC 2026 BIRTH ANNIVERSARY PROGRAMS */}
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              window.history.replaceState(null, '', '#jayanti-2026-programs');
              window.setTimeout(() => {
                document
                  .getElementById('jayanti-2026-programs')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 80);
            }}
            className="w-full text-left rounded-xl bg-gradient-to-r from-[#B91C1C] via-[#C62828] to-[#1A237E] p-3.5 sm:p-4 text-white shadow-md hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FFB300] text-[#1A237E] text-[10px] font-extrabold uppercase tracking-wide">
                    {isHi ? 'नया अपडेट · 28 दिसंबर 2026' : 'NEW UPDATE · 28 DEC 2026'}
                  </span>
                  <span className="text-[11px] font-bold text-amber-100">
                    {isHi ? '8 कार्यक्रम · 69 फ़ोटो' : '8 Programs · 69 Photos'}
                  </span>
                </div>
                <p className={`text-sm sm:text-base font-extrabold leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                  {isHi
                    ? 'मोनू भैया जन्म जयंती कार्यक्रम — 28 दिसंबर 2026'
                    : 'Monu Bhaiya Birth Anniversary Programs — 28 Dec 2026'}
                </p>
                <p className={`text-xs text-white/90 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                  {isHi
                    ? 'स्मृति स्थल • ठाकुर बाबा • वृद्धाश्रम कंबल वितरण • रक्तदान • क्रिकेट • FPO • सैनिक स्कूल • स्नेह भोज'
                    : 'Smriti Sthal • Thakur Baba • Blood Camp • Cricket • FPO • Sainik School • Sneh Bhoj'}
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center px-2.5 py-1.5 rounded-lg bg-white/15 border border-white/30 text-xs font-extrabold whitespace-nowrap">
                {isHi ? 'देखें →' : 'View →'}
              </span>
            </div>
          </button>

          {/* MONU BHAIYA JANM JAYANTI SEWA SAPTAH */}
          <div className="rounded-xl bg-gradient-to-br from-[#FFFBEB] via-white to-[#FEF2F2] border border-[#FFB300]/70 p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#B91C1C]">
              <span className="inline-flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {isHi
                    ? 'मोनू भैया जन्मजयंती सेवा सप्ताह (22–28 दिसंबर 2026)'
                    : 'Monu Bhaiya Janm Jayanti Sewa Saptah (22–28 Dec 2026)'}
                </span>
              </span>
            </div>

            <ul className="mt-2.5 space-y-2">
              {sewaSaptahEvents.map((ev) => (
                <li key={ev.id}>
                  <button
                    type="button"
                    onClick={() => handleGoToSewaSaptahEvent(ev.id)}
                    className={`w-full text-left flex items-center justify-between gap-3 px-3 py-2 rounded-lg border transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 ${
                      ev.tone === 'crimson'
                        ? 'bg-[#FEF2F2] hover:bg-[#FEE2E2] border-[#DC2626]/30 hover:border-[#B91C1C]/60 focus-visible:ring-[#B91C1C]'
                        : ev.tone === 'emerald'
                          ? 'bg-[#F0FDF4] hover:bg-[#DCFCE7] border-[#15803D]/30 hover:border-[#15803D]/60 focus-visible:ring-[#15803D]'
                          : 'bg-[#FFFBEB] hover:bg-[#FEF3C7] border-[#FFB300]/50 hover:border-[#E65100]/70 focus-visible:ring-[#E65100]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-xs sm:text-sm font-bold text-[#1A237E] leading-snug flex items-start gap-1.5 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {ev.tone === 'crimson' ? (
                          <HeartHandshake
                            className="w-3.5 h-3.5 text-[#B91C1C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : ev.tone === 'emerald' ? (
                          <Trophy
                            className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Mic
                            className="w-3.5 h-3.5 text-[#E65100] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span>{isHi ? ev.titleHi : ev.titleEn}</span>
                      </p>
                      <p
                        className={`mt-0.5 pl-5 inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tabular-nums ${
                          ev.tone === 'crimson'
                            ? 'text-[#991B1B]'
                            : ev.tone === 'emerald'
                              ? 'text-[#166534]'
                              : 'text-[#BF360C]'
                        }`}
                      >
                        <CalendarDays className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{isHi ? ev.dateHi : ev.dateEn}</span>
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                        ev.tone === 'crimson'
                          ? 'text-[#B91C1C]'
                          : ev.tone === 'emerald'
                            ? 'text-[#15803D]'
                            : 'text-[#E65100]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {currentOngoing.length > 0 && (
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#B91C1C]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#DC2626] animate-pulse shrink-0" aria-hidden="true" />
                  <span>
                    {isHi
                      ? 'वर्तमान में जारी प्रतियोगिता (क्लिक कर फ़ोटो व विवरण देखें)'
                      : 'Currently Ongoing (Tap for Photos & Details)'}
                  </span>
                </span>
              </div>

              <ul className="mt-2.5 space-y-2">
                {currentOngoing.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleGoToTournament(item.id)}
                      className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#FEF2F2] hover:bg-[#FEE2E2] border-2 border-[#DC2626]/40 hover:border-[#B91C1C] transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]"
                    >
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-extrabold text-[#1A237E] leading-snug ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {isHi ? item.titleHi : item.titleEn}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#991B1B] tabular-nums">
                          <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            {isHi ? `${item.dateHi} · जारी है` : `${item.dateEn} · Ongoing`}
                          </span>
                        </p>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-[#B91C1C] shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(completedSewaSaptahEvents.length > 0 || recentCompleted.length > 0) && (
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#2E7D32]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isHi
                      ? 'हाल ही में संपन्न कार्यक्रम एवं प्रतियोगिताएं (क्लिक कर परिणाम, रिकॉर्डिंग व फ़ोटो देखें)'
                      : 'Recently Completed Events & Tournaments (Tap for Results, Replay & Photos)'}
                  </span>
                </span>
              </div>

              <ul className="mt-2.5 space-y-2">
                {completedSewaSaptahEvents.map((ev) => (
                  <li key={ev.id}>
                    <button
                      type="button"
                      onClick={() => handleGoToSewaSaptahEvent(ev.id)}
                      className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#2E7D32]/30 hover:border-[#2E7D32]/60 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D32]"
                    >
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-bold text-[#1A237E] leading-snug flex items-start gap-1.5 ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          <Mic
                            className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{isHi ? ev.titleHi : ev.titleEn}</span>
                        </p>
                        <p className="mt-0.5 pl-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B5E20] tabular-nums">
                          <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{isHi ? ev.dateHi : ev.dateEn}</span>
                        </p>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-[#2E7D32] shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
                {recentCompleted.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleGoToTournament(item.id)}
                      className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#2E7D32]/30 hover:border-[#2E7D32]/60 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D32]"
                    >
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-bold text-[#1A237E] leading-snug ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {isHi ? item.titleHi : item.titleEn}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B5E20] tabular-nums">
                          <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{isHi ? item.dateHi : item.dateEn}</span>
                        </p>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-[#2E7D32] shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {featuredUpcoming.length > 0 && (
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#E65100]">
                <span className="inline-flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isHi
                      ? 'प्रमुख आगामी प्रतियोगिताएं (दिसंबर 2026 – जनवरी 2027)'
                      : 'Highlighted Upcoming Tournaments (Dec 2026 – Jan 2027)'}
                  </span>
                </span>
              </div>

              <ul className="mt-2.5 space-y-2">
                {featuredUpcoming.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleGoToTournament(item.id)}
                      className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#FFF6EC] hover:bg-[#FFEDD5] border border-[#E65100]/25 hover:border-[#E65100]/60 transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                    >
                      <div className="min-w-0 flex-1">
                        <p
                          className={`text-sm font-bold text-[#1A237E] leading-snug ${
                            isHi ? 'font-devanagari' : ''
                          }`}
                        >
                          {isHi ? item.titleHi : item.titleEn}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#BF360C] tabular-nums">
                          <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{isHi ? item.dateHi : item.dateEn}</span>
                        </p>
                      </div>
                      <ChevronRight
                        className="w-4 h-4 text-[#E65100] shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-xs text-stone-600">
            {isHi
              ? `किसी भी प्रतियोगिता पर क्लिक कर सीधे उसके परिणाम, शेड्यूल व फोटो गैलरी पर पहुँचें — कुल ${KHEL_TOURNAMENTS.length} भव्य प्रतियोगिताएं।`
              : `Tap any tournament to jump straight to its results, schedule & photo gallery — ${KHEL_TOURNAMENTS.length} grand tournaments in total.`}
          </p>

          {/* Footer CTA & Auto-Close Countdown */}
          <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleGoToKhelMahotsav}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E65100]"
            >
              <span>
                {isHi ? 'नरसिंह खेल महोत्सव देखें' : 'Explore Narsingh Khel Mahotsav'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <span className="text-xs font-medium text-stone-500 text-center sm:text-right tabular-nums">
              {isPaused
                ? isHi
                  ? 'पढ़ने के लिए रोका गया'
                  : 'Paused while viewing'
                : isHi
                  ? `${remainingSeconds} सेकंड में स्वतः बंद होगा`
                  : `Auto-closing in ${remainingSeconds}s`}
            </span>
          </div>
        </div>

        {/* 5-Second Auto-Dismiss Progress Bar */}
        <div className="h-1.5 w-full bg-stone-200 overflow-hidden">
          <div
            className="h-full w-full bg-gradient-to-r from-[#E65100] via-[#FFB300] to-[#1A237E] origin-left transition-transform duration-75 ease-linear"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>
      </div>
    </div>
  );
}
