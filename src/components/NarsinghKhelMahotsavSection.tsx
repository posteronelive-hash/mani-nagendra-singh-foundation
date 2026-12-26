import { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  CalendarClock,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Image as ImageIcon,
  Link2,
  MapPin,
  PlayCircle,
  Trophy,
  Users,
} from 'lucide-react';
import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore';
import {
  getTournamentsWithEffectiveStatus,
  KHEL_FAN_POLL_OPTIONS,
  KHEL_GALLERY_PHOTOS,
  KHEL_VENUE_INFO,
  type KhelTournament,
  type TournamentAction,
} from '../data/khelMahotsavData';
import { db } from '../firebase';
import { KhelMahotsavModals, type ActiveKhelModal } from './KhelMahotsavModals';
import { ComicNewBadge } from './KhelMahotsavWelcomePopup';
import { PhotoLightbox } from './PhotoLightbox';

interface NarsinghKhelMahotsavSectionProps {
  lang: 'en' | 'hi';
  onVolunteerForEvent: (eventTitle: string) => void;
  externalTournamentRequest?: { id: string; nonce: number } | null;
}

type FilterTab = 'ongoing' | 'upcoming' | 'all' | 'completed';

const POLL_STORAGE_KEY = 'mnsf_khel_mahotsav_poll_v1';

export function NarsinghKhelMahotsavSection({
  lang,
  onVolunteerForEvent,
  externalTournamentRequest,
}: NarsinghKhelMahotsavSectionProps) {
  const isHi = lang === 'hi';

  const [nowTick, setNowTick] = useState(() => Date.now());

  useEffect(() => {
    const syncClock = () => setNowTick(Date.now());
    const timer = window.setInterval(syncClock, 60_000);
    window.addEventListener('focus', syncClock);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', syncClock);
    };
  }, []);

  const effectiveTournaments = useMemo(
    () => getTournamentsWithEffectiveStatus(new Date(nowTick)),
    [nowTick]
  );

  // Default to Ongoing if any tournament is currently running, otherwise Upcoming, else Completed
  const [activeTab, setActiveTab] = useState<FilterTab>(() => {
    const list = getTournamentsWithEffectiveStatus();
    if (list.some((t) => t.status === 'ongoing')) return 'ongoing';
    if (list.some((t) => t.status === 'upcoming')) return 'upcoming';
    return 'completed';
  });
  const [activeModal, setActiveModal] = useState<ActiveKhelModal>(null);
  const [previewLightboxIndex, setPreviewLightboxIndex] = useState<number | null>(null);
  const [copiedScheduleLink, setCopiedScheduleLink] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    if (!externalTournamentRequest?.id) return;
    const target = effectiveTournaments.find(
      (t) => t.id.toLowerCase() === externalTournamentRequest.id.toLowerCase()
    );
    if (!target) return;

    setActiveTab(target.status);
    setHighlightedId(target.id);
    setActiveModal({ type: 'tournament', tournament: target });

    const scrollTimer = window.setTimeout(() => {
      document.getElementById(`khel-card-${target.id}`)?.scrollIntoView({
        behavior: 'instant' as ScrollBehavior,
        block: 'start',
      });
    }, 60);
    const clearHighlightTimer = window.setTimeout(() => {
      setHighlightedId((prev) => (prev === target.id ? null : prev));
    }, 3200);

    return () => {
      window.clearTimeout(scrollTimer);
      window.clearTimeout(clearHighlightTimer);
    };
  }, [externalTournamentRequest, effectiveTournaments]);

  // Live Fan Poll state backed by Firestore + localStorage per-browser vote lock
  const [remoteVotes, setRemoteVotes] = useState<Record<string, number>>({});
  const [userVotedOption, setUserVotedOption] = useState<string | null>(null);
  const [isVoting, setIsVoting] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(POLL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { votedId?: string };
        if (parsed.votedId) setUserVotedOption(parsed.votedId);
      }
    } catch {
      // Ignore storage read errors in restricted iframes
    }

    let cancelled = false;
    const loadRemotePoll = async () => {
      try {
        const snapshots = await Promise.all(
          KHEL_FAN_POLL_OPTIONS.map((opt) => getDoc(doc(db, 'pollVotes', opt.id)))
        );
        if (cancelled) return;
        const countsMap: Record<string, number> = {};
        for (const docSnap of snapshots) {
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (typeof data.votes === 'number' && data.votes >= 0) {
              countsMap[docSnap.id] = data.votes;
            }
          }
        }
        setRemoteVotes(countsMap);
      } catch (err) {
        console.error('Could not fetch live fan poll totals:', err);
      }
    };
    void loadRemotePoll();

    return () => {
      cancelled = true;
    };
  }, []);

  const pollVotes = useMemo(() => {
    const merged: Record<string, number> = {};
    for (const opt of KHEL_FAN_POLL_OPTIONS) {
      merged[opt.id] = opt.initialVotes + (remoteVotes[opt.id] ?? 0);
    }
    return merged;
  }, [remoteVotes]);

  const counts = useMemo(() => {
    const ongoing = effectiveTournaments.filter((t) => t.status === 'ongoing').length;
    const completed = effectiveTournaments.filter((t) => t.status === 'completed').length;
    const upcoming = effectiveTournaments.filter((t) => t.status === 'upcoming').length;
    return {
      all: effectiveTournaments.length,
      ongoing,
      upcoming,
      completed,
    };
  }, [effectiveTournaments]);

  const visibleTournaments = useMemo(() => {
    if (activeTab === 'all') return effectiveTournaments;
    return effectiveTournaments.filter((t) => t.status === activeTab);
  }, [activeTab, effectiveTournaments]);

  const totalPollVotes = useMemo(
    () => Object.values(pollVotes).reduce((sum, n) => sum + n, 0),
    [pollVotes]
  );

  const handleCastVote = async (optionId: string) => {
    if (userVotedOption || isVoting) return;
    setIsVoting(true);
    setUserVotedOption(optionId);
    setRemoteVotes((prev) => ({
      ...prev,
      [optionId]: (prev[optionId] ?? 0) + 1,
    }));

    try {
      window.localStorage.setItem(
        POLL_STORAGE_KEY,
        JSON.stringify({ votedId: optionId })
      );
    } catch {
      // Ignore storage write errors
    }

    try {
      const voteRef = doc(db, 'pollVotes', optionId);
      await runTransaction(db, async (tx) => {
        const snap = await tx.get(voteRef);
        if (!snap.exists()) {
          tx.set(voteRef, {
            optionId,
            votes: 1,
            updatedAt: serverTimestamp(),
          });
        } else {
          const current = typeof snap.data().votes === 'number' ? snap.data().votes : 0;
          tx.update(voteRef, {
            votes: current + 1,
            updatedAt: serverTimestamp(),
          });
        }
      });
    } catch (err) {
      console.error('Failed to record poll vote to Firestore:', err);
    } finally {
      setIsVoting(false);
    }
  };

  const handleTournamentAction = (tournament: KhelTournament, action: TournamentAction) => {
    if (action.modalType === 'gallery') {
      setActiveModal({
        type: 'gallery',
        eventId: tournament.id,
        initialTitleHi: tournament.titleHi,
        initialTitleEn: tournament.titleEn,
      });
      return;
    }
    setActiveModal({ type: 'tournament', tournament });
  };

  const getScheduleShareUrl = () => {
    if (typeof window !== 'undefined' && window.location?.origin) {
      return `${window.location.origin}${window.location.pathname}#khel-mahotsav`;
    }
    return 'https://www.maninagendrasinghfoundation.in/#khel-mahotsav';
  };

  const buildFullWhatsAppScheduleUrl = () => {
    const shareUrl = getScheduleShareUrl();
    const upcomingList = effectiveTournaments.filter(
      (t) => t.status === 'ongoing' || t.status === 'upcoming'
    );
    const eventLinesHi =
      upcomingList.length > 0
        ? upcomingList.map((t) => `• ${t.titleHi}: ${t.dateHi} (${t.venueHi})`)
        : ['• सभी प्रतियोगिताएं सफलतापूर्वक संपन्न हो चुकी हैं।'];
    const eventLinesEn =
      upcomingList.length > 0
        ? upcomingList.map((t) => `• ${t.titleEn}: ${t.dateEn} (${t.venueEn})`)
        : ['• All scheduled tournaments have concluded.'];

    const lines = isHi
      ? [
          'नरसिंह खेल महोत्सव 2026-27 (विधायक कप)',
          'मुख्य थीम: युवाओं की शक्ति – नशामुक्ति',
          'आयोजक: मणिनागेंद्र सिंह फाउंडेशन (मुख्य कार्यालय: गोटेगांव)',
          '',
          'हाल ही में संपन्न प्रमुख प्रतियोगिता:',
          '• जिला स्तरीय खो-खो (विधायक कप): 20 दिसंबर 2026 — बालिका विजेता: शिवाजी क्लब बरमान, बालक विजेता: सीनियर यूनिटी क्लब नरसिंहपुर',
          '',
          upcomingList.length > 0 ? 'प्रमुख आगामी प्रतियोगिताएं:' : 'आयोजन अपडेट:',
          ...eventLinesHi,
          '',
          `पूरा शेड्यूल, संपर्क नंबर व फोटो गैलरी देखें:\n${shareUrl}`,
        ]
      : [
          'Narsingh Khel Mahotsav 2026-27 (Vidhayak Cup)',
          'Theme: Youth Power – Addiction-Free Society (Nasha Mukti)',
          'Organizer: Mani Nagendra Singh Foundation (Head Office: Gotegaon)',
          '',
          'Recently Completed Tournament:',
          '• District Level Kho-Kho (Vidhayak Cup): 20 Dec 2026 — Girls Winner: Shivaji Club Barman, Boys Winner: Senior Unity Club Narsinghpur',
          '',
          upcomingList.length > 0 ? 'Key Upcoming Tournaments:' : 'Tournament Status:',
          ...eventLinesEn,
          '',
          `View full schedule, contacts & Photo Gallery:\n${shareUrl}`,
        ];
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleCopyScheduleLink = async () => {
    const url = getScheduleShareUrl();
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const el = document.createElement('textarea');
      el.value = url;
      el.setAttribute('readonly', '');
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedScheduleLink(true);
    window.setTimeout(() => setCopiedScheduleLink(false), 2400);
  };

  return (
    <>
      <section
        id="khel-mahotsav"
        className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-stone-200 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 1. HEADER & LOCATION BANNER */}
          <div className="bg-[#1A237E] text-white rounded-xl overflow-hidden border border-[#1A237E]">
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <ComicNewBadge lang={lang} size="md" />
                    <p className="text-xs font-semibold tracking-wider text-[#FFB300]">
                      {isHi
                        ? `वर्तमान में जारी · ${KHEL_VENUE_INFO.themeHi}`
                        : `ONGOING NOW · ${KHEL_VENUE_INFO.themeEn}`}
                    </p>
                  </div>
                  <h2
                    className={`mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white text-balance ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {isHi ? KHEL_VENUE_INFO.titleHi : KHEL_VENUE_INFO.titleEn}
                  </h2>
                  <p
                    className={`mt-3 text-sm sm:text-base text-white/85 leading-relaxed ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {isHi ? KHEL_VENUE_INFO.subtitleHi : KHEL_VENUE_INFO.subtitleEn}
                  </p>
                </div>

                {/* Primary Share & Venue CTAs */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={buildFullWhatsAppScheduleUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#86EFAC]/40 rounded-md transition-colors whitespace-nowrap"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-4 h-4 fill-current text-[#86EFAC] shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.85 11.85 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                    </svg>
                    <span>
                      {isHi ? 'व्हाट्सएप पर शेड्यूल शेयर करें' : 'Share Schedule on WhatsApp'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyScheduleLink}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white/95 bg-white/10 hover:bg-white/18 border border-white/20 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedScheduleLink ? (
                      <>
                        <Check className="w-4 h-4 text-[#86EFAC]" aria-hidden="true" />
                        <span>{isHi ? 'लिंक कॉपी हुआ' : 'Link Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-4 h-4" aria-hidden="true" />
                        <span>{isHi ? 'लिंक कॉपी' : 'Copy Link'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Operational Venue & Visitor Guide Ribbon */}
            <div className="bg-[#12185E] px-6 sm:px-8 lg:px-10 py-3.5 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-white/90">
                <MapPin className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
                <span className={`font-medium ${isHi ? 'font-devanagari' : ''}`}>
                  {isHi ? KHEL_VENUE_INFO.venueStripHi : KHEL_VENUE_INFO.venueStripEn}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveModal({ type: 'venue' })}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-[#1A237E] bg-[#FFB300] hover:bg-[#FFA000] rounded-md transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isHi
                    ? 'आयोजन स्थल व आगंतुक मार्गदर्शिका'
                    : 'Venue & Visitor Guide (Maps & Helpline)'}
                </span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 2. INTERACTIVE FILTER TABS & SUMMARY ROW */}
          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label={isHi ? 'प्रतियोगिता फिल्टर टैब्स' : 'Tournament Filter Tabs'}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-stone-200 rounded-lg self-start"
            >
              {counts.ongoing > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'ongoing'}
                  onClick={() => setActiveTab('ongoing')}
                  className={`inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    activeTab === 'ongoing'
                      ? 'bg-[#B91C1C] text-white'
                      : 'text-[#B91C1C] hover:bg-[#FEF2F2]'
                  }`}
                >
                  <span
                    className={`inline-flex h-2 w-2 rounded-full animate-pulse ${
                      activeTab === 'ongoing' ? 'bg-white' : 'bg-[#DC2626]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    {isHi
                      ? `वर्तमान में जारी (${counts.ongoing})`
                      : `Ongoing (${counts.ongoing})`}
                  </span>
                </button>
              )}

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'upcoming'}
                onClick={() => setActiveTab('upcoming')}
                className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  activeTab === 'upcoming'
                    ? 'bg-[#E65100] text-white'
                    : 'text-stone-700 hover:text-[#1A237E] hover:bg-stone-50'
                }`}
              >
                {isHi
                  ? `आगामी प्रतियोगिताएं (${counts.upcoming})`
                  : `Upcoming Tournaments (${counts.upcoming})`}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'all'}
                onClick={() => setActiveTab('all')}
                className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  activeTab === 'all'
                    ? 'bg-[#1A237E] text-white'
                    : 'text-stone-700 hover:text-[#1A237E] hover:bg-stone-50'
                }`}
              >
                {isHi
                  ? `सभी प्रतियोगिताएं (${counts.all})`
                  : `All Tournaments (${counts.all})`}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'completed'}
                onClick={() => setActiveTab('completed')}
                className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  activeTab === 'completed'
                    ? 'bg-[#2E7D32] text-white'
                    : 'text-stone-700 hover:text-[#1A237E] hover:bg-stone-50'
                }`}
              >
                {isHi
                  ? `संपन्न एवं परिणाम (${counts.completed})`
                  : `Completed & Results (${counts.completed})`}
              </button>
            </div>

            <p className="text-xs text-stone-500 tabular-nums">
              {isHi
                ? `कुल ${counts.all} भव्य प्रतियोगिताएं${counts.ongoing > 0 ? ` · ${counts.ongoing} जारी` : ''} · ${counts.completed} संपन्न · ${counts.upcoming} आगामी (दिसंबर 2026 – जनवरी 2027)`
                : `${counts.all} Tournaments${counts.ongoing > 0 ? ` · ${counts.ongoing} Ongoing` : ''} · ${counts.completed} Completed · ${counts.upcoming} Upcoming (Dec 2026 – Jan 2027)`}
            </p>
          </div>

          {/* 3. TOURNAMENT SCHEDULE CARDS GRID */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleTournaments.map((event) => {
              const isCompleted = event.status === 'completed';
              const isOngoing = event.status === 'ongoing';
              const isHighlighted = highlightedId === event.id;

              return (
                <article
                  key={event.id}
                  id={`khel-card-${event.id}`}
                  className={`rounded-xl overflow-hidden flex flex-col justify-between scroll-mt-24 transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-[#FFFDF4] border-2 border-[#FFB300] ring-4 ring-[#FFB300]/45 shadow-xl'
                      : isOngoing
                        ? 'bg-gradient-to-br from-[#FEF2F2] via-white to-[#FFF7ED] border-2 border-[#DC2626]/55 ring-1 ring-[#DC2626]/25 shadow-[0_8px_24px_-12px_rgba(185,28,28,0.35)] hover:border-[#B91C1C]'
                        : isCompleted
                          ? 'bg-white border border-stone-200 hover:border-[#1A237E]/35'
                          : 'bg-gradient-to-br from-[#FFF8F0] via-white to-[#FFFDF4] border-2 border-[#E65100]/45 ring-1 ring-[#FFB300]/30 shadow-[0_8px_24px_-12px_rgba(230,81,0,0.32)] hover:border-[#E65100] hover:shadow-[0_12px_28px_-12px_rgba(230,81,0,0.42)]'
                  }`}
                >
                  {isOngoing ? (
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#FFB300]" />
                  ) : !isCompleted ? (
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#E65100] via-[#FFB300] to-[#E65100]" />
                  ) : null}

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Unboxed Metadata Header (Status + Serial) */}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className={`inline-flex items-center gap-1.5 font-extrabold ${
                            isOngoing
                              ? 'text-[#B91C1C]'
                              : isCompleted
                                ? 'text-[#2E7D32]'
                                : 'text-[#E65100]'
                          }`}
                        >
                          {isOngoing ? (
                            <span
                              className="inline-flex h-2 w-2 rounded-full bg-[#DC2626] animate-pulse shrink-0"
                              aria-hidden="true"
                            />
                          ) : isCompleted ? (
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          ) : (
                            <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          )}
                          <span>
                            {isOngoing
                              ? isHi
                                ? 'वर्तमान में जारी'
                                : 'Ongoing Now'
                              : isCompleted
                                ? isHi
                                  ? 'संपन्न'
                                  : 'Completed'
                                : isHi
                                  ? 'आगामी · प्रमुख प्रतियोगिता'
                                  : 'Upcoming · Featured'}
                          </span>
                        </span>

                        <span
                          className={`font-mono text-[11px] font-bold tabular-nums ${
                            isCompleted ? 'text-stone-400' : 'text-[#E65100]/80'
                          }`}
                        >
                          #{String(event.serialNo).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Tournament Title */}
                      <h3
                        className={`mt-3 text-lg font-extrabold text-[#1A237E] leading-snug ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {isHi ? event.titleHi : event.titleEn}
                      </h3>

                      {/* Clean Key-Value Details */}
                      <dl
                        className={`mt-4 pt-3.5 border-t space-y-2.5 text-xs sm:text-sm ${
                          isCompleted ? 'border-stone-100' : 'border-[#E65100]/15'
                        }`}
                      >
                        <div
                          className={`flex items-start gap-2 ${
                            isCompleted
                              ? 'text-stone-700'
                              : 'text-[#9A3412] bg-[#FFF3E0]/85 border border-[#FFB300]/45 rounded-lg px-3 py-2'
                          }`}
                        >
                          <CalendarDays
                            className="w-4 h-4 text-[#E65100] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <dt className="sr-only">{isHi ? 'तिथि' : 'Date'}</dt>
                            <dd
                              className={`font-bold tabular-nums ${
                                isCompleted ? 'text-stone-900' : 'text-[#BF360C]'
                              }`}
                            >
                              {isHi ? event.dateHi : event.dateEn}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2 text-stone-600">
                          <Trophy
                            className="w-4 h-4 text-[#1A237E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <dt className="sr-only">{isHi ? 'स्तर' : 'Level'}</dt>
                            <dd>
                              <span className="text-stone-500">
                                {isHi ? 'स्तर: ' : 'Level: '}
                              </span>
                              <span className="font-semibold text-stone-800">
                                {isHi ? event.levelHi : event.levelEn}
                              </span>
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2 text-stone-600">
                          <Users
                            className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <dt className="sr-only">{isHi ? 'सहभागिता' : 'Participation'}</dt>
                            <dd className="leading-relaxed">
                              {isHi ? event.participationHi : event.participationEn}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-2 text-stone-600">
                          <MapPin
                            className="w-4 h-4 text-[#E65100] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <dt className="sr-only">{isHi ? 'आयोजन स्थल' : 'Venue'}</dt>
                            <dd className="leading-relaxed text-xs">
                              {isHi ? event.venueHi : event.venueEn}
                            </dd>
                          </div>
                        </div>
                      </dl>
                    </div>

                    {/* Action Buttons Footer */}
                    <div
                      className={`mt-5 pt-4 border-t flex flex-wrap items-center gap-2 ${
                        isCompleted ? 'border-stone-100' : 'border-[#E65100]/15'
                      }`}
                    >
                      {(() => {
                        const hasGallery = event.actions.some((a) => a.modalType === 'gallery');
                        const displayActions: TournamentAction[] =
                          isCompleted && !hasGallery
                            ? [
                                ...event.actions,
                                {
                                  labelHi: 'फोटो गैलरी',
                                  labelEn: 'Photo Gallery',
                                  modalType: 'gallery',
                                  variant: 'secondary',
                                },
                              ]
                            : event.actions;

                        return displayActions.map((action) => (
                          <button
                            key={action.labelHi}
                            type="button"
                            onClick={() => handleTournamentAction(event, action)}
                            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                              action.variant === 'primary'
                                ? isCompleted
                                  ? 'bg-[#2E7D32] hover:bg-[#1B5E20] text-white'
                                  : 'bg-[#E65100] hover:bg-[#BF360C] text-white shadow-xs'
                                : 'bg-stone-100 hover:bg-stone-200 text-[#1A237E]'
                            }`}
                          >
                            <span>{isHi ? action.labelHi : action.labelEn}</span>
                          </button>
                        ));
                      })()}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 4. HIGH-TRAFFIC & ENGAGEMENT 3-COLUMN UTILITY BAR */}
          <div className="mt-10 pt-10 border-t border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#E65100]">
                  {isHi
                    ? 'खिलाड़ी एवं दर्शक सुविधा केंद्र'
                    : 'Player & Spectator Interactive Hub'}
                </p>
                <h3
                  className={`mt-1 text-xl sm:text-2xl font-extrabold text-[#1A237E] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {isHi
                    ? 'फोटो गैलरी, लाइव फैन पोल एवं मैच प्रसारण'
                    : 'Photo Gallery, Live Fan Poll & Match Broadcasts'}
                </h3>
              </div>
              <p className="text-xs text-stone-500">
                {isHi
                  ? 'जिला मुख्यालय नरसिंहपुर · गोटेगांव लाइव अपडेट्स'
                  : 'District HQ Narsinghpur · Gotegaon Live Updates'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {/* CARD 1: OFFICIAL HD PHOTO GALLERY PORTAL */}
              <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[#2E7D32]">
                      {isHi ? 'आधिकारिक मीडिया संग्रह' : 'Official Media Archive'}
                    </span>
                    <ImageIcon className="w-5 h-5 text-[#2E7D32] shrink-0" aria-hidden="true" />
                  </div>

                  <h4
                    className={`mt-2 text-lg font-bold text-[#1A237E] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {isHi ? 'टूर्नामेंट फोटो गैलरी' : 'Tournament Photo Gallery'}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {isHi
                      ? 'विशाल ईनामी दंगल, राज्य हॉकी एवं सभी खेल प्रतियोगिताओं की उच्च गुणवत्ता वाली तस्वीरें देखें व डाउनलोड करें।'
                      : 'Browse and download high-resolution photos from Vishal Inami Dangal, State Hockey, and Khel Mahotsav events.'}
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {KHEL_GALLERY_PHOTOS.slice(0, 3).map((photo, idx) => (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setPreviewLightboxIndex(idx)}
                        aria-label={isHi ? `${photo.titleHi} — बड़ा देखें` : `${photo.titleEn} — enlarge`}
                        className="aspect-[4/3] rounded-lg overflow-hidden border border-stone-200 bg-stone-100 hover:ring-2 hover:ring-[#E65100] transition-all cursor-zoom-in"
                      >
                        <img
                          src={photo.src}
                          alt={isHi ? photo.titleHi : photo.titleEn}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModal({ type: 'gallery' })}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2E7D32] hover:bg-[#1B5E20] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ImageIcon className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isHi
                      ? `फोटो गैलरी खोलें (${KHEL_GALLERY_PHOTOS.length})`
                      : `Open Photo Gallery (${KHEL_GALLERY_PHOTOS.length})`}
                  </span>
                </button>
              </div>

              {/* CARD 2: LIVE FAN POLL */}
              <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[#E65100]">
                      {isHi ? 'लाइव दर्शक मतदान' : 'Live Fan Poll'}
                    </span>
                    <BarChart3 className="w-5 h-5 text-[#E65100] shrink-0" aria-hidden="true" />
                  </div>

                  <h4
                    className={`mt-2 text-lg font-bold text-[#1A237E] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {isHi
                      ? 'फैन पोल — "आपकी पसंदीदा टीम?"'
                      : 'Fan Poll — "Your Favorite Tournament?"'}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {isHi
                      ? 'आप नरसिंह खेल महोत्सव के किस महामुकाबले के लिए सबसे अधिक उत्साहित हैं? वोट करें और लाइव प्रतिशत देखें।'
                      : 'Vote for the tournament you are most excited about and see live fan percentages instantly.'}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {KHEL_FAN_POLL_OPTIONS.map((opt) => {
                      const votes = pollVotes[opt.id] ?? opt.initialVotes;
                      const pct =
                        totalPollVotes > 0 ? Math.round((votes / totalPollVotes) * 100) : 0;
                      const isSelected = userVotedOption === opt.id;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={Boolean(userVotedOption) || isVoting}
                          onClick={() => void handleCastVote(opt.id)}
                          aria-pressed={isSelected}
                          className={`w-full text-left p-3 rounded-lg border transition-colors ${
                            userVotedOption ? 'cursor-default' : 'cursor-pointer'
                          } ${
                            isSelected
                              ? 'border-[#E65100] bg-[#FFF7ED]'
                              : 'border-stone-200 bg-[#FAFAFA] hover:border-[#1A237E]/40 disabled:hover:border-stone-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-bold text-stone-900">
                            <span className={`leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                              {isHi ? opt.labelHi : opt.labelEn}
                            </span>
                            {userVotedOption && (
                              <span className="font-mono text-[#1A237E] tabular-nums shrink-0">
                                {pct}%
                              </span>
                            )}
                          </div>

                          {userVotedOption ? (
                            <div className="mt-2 h-2 w-full bg-stone-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isSelected ? 'bg-[#E65100]' : 'bg-[#1A237E]/75'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          ) : (
                            <p className="mt-0.5 text-[11px] text-stone-500">
                              {isHi ? opt.subtitleHi : opt.subtitleEn}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500 tabular-nums">
                  <span>
                    {userVotedOption
                      ? isHi
                        ? 'आपका वोट दर्ज हो गया है'
                        : 'Your vote has been counted'
                      : isHi
                        ? 'वोट करने के लिए विकल्प चुनें'
                        : 'Tap any option to vote'}
                  </span>
                  <span className="font-mono font-semibold text-stone-700">
                    {isHi ? `कुल ${totalPollVotes} वोट` : `${totalPollVotes} Votes`}
                  </span>
                </div>
              </div>

              {/* CARD 3: GOTEGAON TO NARSINGHPUR LIVE STREAM & HD GALLERY HUB */}
              <div className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[#1A237E]">
                      {isHi ? 'लाइव प्रसारण एवं मीडिया केंद्र' : 'Live Stream & Media Hub'}
                    </span>
                    <PlayCircle className="w-5 h-5 text-[#C62828] shrink-0" aria-hidden="true" />
                  </div>

                  <h4
                    className={`mt-2 text-lg font-bold text-[#1A237E] ${
                      isHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {isHi
                      ? 'गोटेगांव से नरसिंहपुर लाइव'
                      : 'Gotegaon to Narsinghpur Live Hub'}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {isHi
                      ? 'मुख्य कोर्ट व क्रिकेट ग्राउंड से सीधा फेसबुक लाइव प्रसारण देखें और सभी प्रतियोगिताओं की उच्च गुणवत्ता वाली फोटो गैलरी सीधे डाउनलोड करें।'
                      : 'Watch official Facebook Live match broadcasts from Narsinghpur and download high-definition tournament photo galleries.'}
                  </p>

                  <div className="mt-5 space-y-3">
                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: 'livestream' })}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#1877F2] hover:bg-[#145DBB] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isHi ? 'आधिकारिक लाइव प्रसारण देखें' : 'Watch Official Live Broadcasts'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveModal({ type: 'gallery' })}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#1A237E] bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isHi
                          ? 'फोटो गैलरी डाउनलोड करें'
                          : 'Download HD Photo Gallery'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-2 text-xs text-stone-500">
                  <span>
                    {isHi
                      ? 'खो-खो · टेबल टेनिस · बैडमिंटन · वॉलीबॉल · क्रिकेट'
                      : 'Kho-Kho · Table Tennis · Badminton · Volleyball · Cricket'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveModal({ type: 'venue' })}
                    className="font-semibold text-[#E65100] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    {isHi ? 'हेल्पलाइन' : 'Helpline'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PhotoLightbox
        photos={KHEL_GALLERY_PHOTOS.map((photo) => ({
          src: photo.src,
          caption: isHi ? photo.titleHi : photo.titleEn,
          subCaption: isHi
            ? `${photo.eventHi} · ${photo.dateHi}`
            : `${photo.eventEn} · ${photo.dateEn}`,
          downloadName: `${photo.id}.jpg`,
        }))}
        index={previewLightboxIndex}
        lang={lang}
        onChangeIndex={(next) => setPreviewLightboxIndex(next)}
        onClose={() => setPreviewLightboxIndex(null)}
      />

      <KhelMahotsavModals
        modal={activeModal}
        lang={lang}
        onClose={() => setActiveModal(null)}
        onVolunteerForEvent={onVolunteerForEvent}
        onOpenGalleryForEvent={(eventId, titleHi, titleEn) =>
          setActiveModal({
            type: 'gallery',
            eventId,
            initialTitleHi: titleHi,
            initialTitleEn: titleEn,
          })
        }
      />
    </>
  );
}
