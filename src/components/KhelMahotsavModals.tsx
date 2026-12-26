import { useEffect, useState } from 'react';
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Phone,
  PlayCircle,
  Share2,
  Users,
  X,
} from 'lucide-react';
import { ORGANIZATION_INFO } from '../data/foundationData';
import {
  DANGAL_OFFICIAL_POST,
  getEffectiveTournamentStatus,
  KHOKHO_OFFICIAL_POST,
  TABLE_TENNIS_OFFICIAL_POST,
  BADMINTON_OFFICIAL_POST,
  KHEL_GALLERY_PHOTOS,
  KHEL_VENUE_INFO,
  LIVE_BROADCAST_SLOTS,
  type KhelTournament,
} from '../data/khelMahotsavData';
import { shareEventWithImage } from '../utils/shareWithImage';

export type ActiveKhelModal =
  | { type: 'tournament'; tournament: KhelTournament }
  | { type: 'venue' }
  | { type: 'gallery'; eventId?: string; initialTitleHi?: string; initialTitleEn?: string }
  | { type: 'livestream' }
  | null;

interface KhelMahotsavModalsProps {
  modal: ActiveKhelModal;
  lang: 'en' | 'hi';
  onClose: () => void;
  onVolunteerForEvent: (eventTitle: string) => void;
  onOpenGalleryForEvent?: (eventId: string, titleHi: string, titleEn: string) => void;
}

type GalleryTabFilter = 'all' | 'badminton' | 'khokho' | 'table-tennis' | 'dangal' | 'other';

export function KhelMahotsavModals({
  modal,
  lang,
  onClose,
  onVolunteerForEvent,
  onOpenGalleryForEvent,
}: KhelMahotsavModalsProps) {
  const [activePhotoId, setActivePhotoId] = useState<string | null>(null);
  const [galleryTab, setGalleryTab] = useState<GalleryTabFilter>('all');
  const [copiedDangalPost, setCopiedDangalPost] = useState(false);
  const [copiedKhokhoPost, setCopiedKhokhoPost] = useState(false);
  const [copiedTtPost, setCopiedTtPost] = useState(false);
  const [copiedBadmintonPost, setCopiedBadmintonPost] = useState(false);
  const [shareBusyKey, setShareBusyKey] = useState<string | null>(null);
  const [shareNotice, setShareNotice] = useState('');

  const getTournamentLeadImage = (tournamentId: string): string | undefined => {
    if (tournamentId === 'division-badminton') return '/assets/badminton/badminton-01-group-banner.jpg';
    if (tournamentId === 'district-khokho') return '/assets/khokho/khokho-01-winners-trophy.jpg';
    if (tournamentId === 'state-table-tennis') return '/assets/table-tennis/tt-01-hall-banner.jpg';
    if (tournamentId === 'state-dangal')
      return '/assets/aistudio/FB_IMG_1797449974810_b6b047e0.jpg';
    if (tournamentId === 'state-hockey')
      return '/assets/aistudio/928941235_1636054541182953_7488205408113983101_n_3a1da2bb.jpg';
    return undefined;
  };

  const triggerKhelShare = async (
    key: string,
    title: string,
    text: string,
    imageUrl?: string,
    fileName?: string,
    pageHash?: string
  ) => {
    setShareBusyKey(key);
    try {
      const result = await shareEventWithImage({
        title,
        text,
        imageUrl,
        fileName,
        pageHash,
      });
      if (result === 'fallback') {
        setShareNotice(
          lang === 'hi'
            ? 'इमेज डाउनलोड हो गई है — खुले हुए WhatsApp में अटैच करके भेज दें।'
            : 'Image downloaded — attach it inside the opened WhatsApp chat.'
        );
        window.setTimeout(() => setShareNotice(''), 5500);
      }
    } finally {
      setShareBusyKey(null);
    }
  };

  useEffect(() => {
    if (!modal) return;
    setActivePhotoId(null);
    setCopiedDangalPost(false);
    setCopiedKhokhoPost(false);
    setCopiedTtPost(false);
    setCopiedBadmintonPost(false);
    if (modal.type === 'gallery') {
      if (modal.eventId === 'division-badminton') {
        setGalleryTab('badminton');
      } else if (modal.eventId === 'district-khokho') {
        setGalleryTab('khokho');
      } else if (modal.eventId === 'state-table-tennis') {
        setGalleryTab('table-tennis');
      } else if (modal.eventId === 'state-dangal') {
        setGalleryTab('dangal');
      } else {
        setGalleryTab('all');
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const isHi = lang === 'hi';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-xl border border-stone-200 w-full max-h-[90vh] overflow-y-auto shadow-2xl text-stone-900 ${
          modal.type === 'gallery' ? 'max-w-4xl' : 'max-w-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. TOURNAMENT DETAILS / SCHEDULE / RESULTS MODAL */}
        {modal.type === 'tournament' && (
          <>
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                {(() => {
                  const st = getEffectiveTournamentStatus(modal.tournament);
                  const isDone = st === 'completed';
                  const isOngoing = st === 'ongoing';
                  return (
                    <span
                      className={
                        isOngoing
                          ? 'text-[#B91C1C]'
                          : isDone
                            ? 'text-[#2E7D32]'
                            : 'text-[#E65100]'
                      }
                    >
                      {isOngoing
                        ? isHi
                          ? 'वर्तमान में जारी प्रतियोगिता'
                          : 'Ongoing Tournament'
                        : isDone
                          ? isHi
                            ? 'संपन्न प्रतियोगिता'
                            : 'Completed Tournament'
                          : isHi
                            ? 'आगामी महामुकाबला'
                            : 'Upcoming Tournament'}
                    </span>
                  );
                })()}
                <span aria-hidden="true" className="text-stone-300">
                  ·
                </span>
                <span className="text-stone-600 tabular-nums">
                  {isHi ? modal.tournament.dateHi : modal.tournament.dateEn}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={isHi ? 'विवरण बंद करें' : 'Close details'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h3
                  className={`text-xl sm:text-2xl font-extrabold text-[#1A237E] leading-snug ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {isHi ? modal.tournament.modalHeadingHi : modal.tournament.modalHeadingEn}
                </h3>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-stone-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E65100]" aria-hidden="true" />
                    <span>{isHi ? modal.tournament.venueHi : modal.tournament.venueEn}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#1A237E]" aria-hidden="true" />
                    <span>
                      {isHi
                        ? modal.tournament.participationHi
                        : modal.tournament.participationEn}
                    </span>
                  </span>
                </div>
                <p className="mt-3 text-sm text-stone-700 leading-relaxed">
                  {isHi ? modal.tournament.modalIntroHi : modal.tournament.modalIntroEn}
                </p>
              </div>

              {modal.tournament.tableHeadersHi && modal.tournament.tableRowsHi && (
                <div className="overflow-x-auto border border-stone-200 rounded-lg">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-[#FAFAFA] border-b border-stone-200 text-[#1A237E]">
                        {(isHi
                          ? modal.tournament.tableHeadersHi
                          : modal.tournament.tableHeadersEn ?? modal.tournament.tableHeadersHi
                        ).map((header) => (
                          <th key={header} className="px-3.5 py-2.5 font-bold whitespace-nowrap">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {(isHi
                        ? modal.tournament.tableRowsHi
                        : modal.tournament.tableRowsEn ?? modal.tournament.tableRowsHi
                      ).map((row, idx) => (
                        <tr key={idx} className="hover:bg-stone-50/70">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 text-stone-700 tabular-nums ${
                                cIdx === 0 ? 'font-semibold text-stone-900' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="pt-4 border-t border-stone-200">
                <h4 className="text-xs font-bold tracking-wider text-stone-500">
                  {isHi ? 'प्रमुख बिंदु एवं निर्देश' : 'Key Notes & Guidelines'}
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-stone-700">
                  {(isHi ? modal.tournament.highlightsHi : modal.tournament.highlightsEn).map(
                    (point, idx) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#E65100] mt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{point}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={shareBusyKey === modal.tournament.id}
                  onClick={() => {
                    const text = isHi
                      ? `नरसिंह खेल महोत्सव 2026-27 (मणिनागेंद्र सिंह फाउंडेशन)\n${modal.tournament.titleHi}\nतिथि: ${modal.tournament.dateHi}\nस्तर: ${modal.tournament.levelHi}\nसहभागिता: ${modal.tournament.participationHi}\nआयोजन स्थल: ${modal.tournament.venueHi}`
                      : `Narsingh Khel Mahotsav 2026-27 (Mani Nagendra Singh Foundation)\n${modal.tournament.titleEn}\nDate: ${modal.tournament.dateEn}\nLevel: ${modal.tournament.levelEn}\nParticipation: ${modal.tournament.participationEn}\nVenue: ${modal.tournament.venueEn}`;
                    void triggerKhelShare(
                      modal.tournament.id,
                      isHi ? modal.tournament.titleHi : modal.tournament.titleEn,
                      text,
                      getTournamentLeadImage(modal.tournament.id),
                      `${modal.tournament.id}.jpg`,
                      `khel-mahotsav/${modal.tournament.id}`
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {shareBusyKey === modal.tournament.id
                      ? isHi
                        ? 'तैयार हो रहा...'
                        : 'Preparing...'
                      : isHi
                        ? 'फ़ोटो सहित व्हाट्सएप शेयर'
                        : 'Share w/ Image'}
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  {onOpenGalleryForEvent && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenGalleryForEvent(
                          modal.tournament.id,
                          modal.tournament.titleHi,
                          modal.tournament.titleEn
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#1A237E] bg-stone-100 hover:bg-stone-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ImageIcon className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {modal.tournament.id === 'division-badminton'
                          ? isHi
                            ? 'फोटो गैलरी (9)'
                            : 'Photo Gallery (9)'
                          : modal.tournament.id === 'district-khokho'
                          ? isHi
                            ? 'फोटो गैलरी (9)'
                            : 'Photo Gallery (9)'
                          : modal.tournament.id === 'state-table-tennis'
                            ? isHi
                              ? 'फोटो गैलरी (6)'
                              : 'Photo Gallery (6)'
                            : modal.tournament.id === 'state-dangal'
                              ? isHi
                                ? 'फोटो गैलरी (14)'
                                : 'Photo Gallery (14)'
                              : isHi
                                ? 'फोटो गैलरी'
                                : 'Photo Gallery'}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const title = isHi
                        ? `${modal.tournament.titleHi} — नरसिंह खेल महोत्सव 2026-27`
                        : `${modal.tournament.titleEn} — Narsingh Khel Mahotsav 2026-27`;
                      onClose();
                      onVolunteerForEvent(title);
                    }}
                    className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isHi ? 'टीम / संपर्क पूछताछ' : 'Team / Event Inquiry'}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {/* 2. VENUE & VISITOR GUIDE MODAL */}
        {modal.type === 'venue' && (
          <>
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
              <span className="text-xs font-bold tracking-wider text-[#E65100]">
                {isHi ? 'आयोजन स्थल एवं आगंतुक मार्गदर्शिका' : 'Venue & Visitor Guide'}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={isHi ? 'मार्गदर्शिका बंद करें' : 'Close guide'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h3
                  className={`text-xl font-extrabold text-[#1A237E] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {isHi
                    ? 'नरसिंह खेल महोत्सव 2026-27 — स्थल व संपर्क जानकारी'
                    : 'Narsingh Khel Mahotsav 2026-27 — Venue & Helpline'}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {isHi
                    ? 'मणिनागेंद्र सिंह फाउंडेशन (मुख्य कार्यालय: गोटेगांव) के तत्वावधान में समस्त प्रतियोगिताएं जिला मुख्यालय नरसिंहपुर के प्रमुख खेल मैदानों में आयोजित की जा रही हैं।'
                    : 'Organized by Mani Nagendra Singh Foundation (Head Office: Gotegaon) across the main District Headquarters sports venues in Narsinghpur.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#FAFAFA] border border-stone-200">
                  <p className="text-xs font-bold text-[#E65100]">
                    {isHi ? 'मुख्य आयोजन स्थल' : 'Main Tournament Venue'}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#1A237E]">
                    {isHi ? KHEL_VENUE_INFO.stadiumNameHi : KHEL_VENUE_INFO.stadiumNameEn}
                  </p>
                  <a
                    href={KHEL_VENUE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A237E] hover:text-[#E65100] underline underline-offset-4"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isHi
                        ? 'गूगल मैप्स पर लोकेशन खोलें'
                        : 'Open Venue Location on Google Maps'}
                    </span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>

                <div className="p-4 rounded-lg bg-[#FAFAFA] border border-stone-200">
                  <p className="text-xs font-bold text-[#2E7D32]">
                    {isHi ? 'फाउंडेशन मुख्य कार्यालय' : 'Foundation Head Office'}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                    {isHi ? KHEL_VENUE_INFO.headOfficeHi : KHEL_VENUE_INFO.headOfficeEn}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200">
                <h4 className="text-xs font-bold tracking-wider text-stone-500">
                  {isHi ? 'आधिकारिक हेल्पलाइन नंबर' : 'Official Tournament Helplines'}
                </h4>
                <div className="mt-3 divide-y divide-stone-100 border border-stone-200 rounded-lg">
                  {KHEL_VENUE_INFO.helplines.map((line) => (
                    <div
                      key={line.phone}
                      className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm"
                    >
                      <span className="text-stone-700 font-medium">
                        {isHi ? line.labelHi : line.labelEn}
                      </span>
                      <a
                        href={`tel:${line.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 font-mono font-bold text-[#1A237E] hover:text-[#E65100] tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{line.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 text-sm font-semibold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer"
                >
                  {isHi ? 'ठीक है, बंद करें' : 'Close Guide'}
                </button>
              </div>
            </div>
          </>
        )}

        {/* 3. HD PHOTO GALLERY MODAL */}
        {modal.type === 'gallery' && (() => {
          const badmintonPhotos = KHEL_GALLERY_PHOTOS.filter((p) => p.category === 'badminton');
          const ttPhotos = KHEL_GALLERY_PHOTOS.filter((p) => p.category === 'table-tennis');
          const khokhoPhotos = KHEL_GALLERY_PHOTOS.filter((p) => p.category === 'khokho');
          const dangalPhotos = KHEL_GALLERY_PHOTOS.filter((p) => p.category === 'dangal');
          const otherPhotos = KHEL_GALLERY_PHOTOS.filter(
            (p) =>
              p.category !== 'dangal' &&
              p.category !== 'khokho' &&
              p.category !== 'table-tennis' &&
              p.category !== 'badminton'
          );
          const filteredPhotos =
            galleryTab === 'badminton'
              ? badmintonPhotos
              : galleryTab === 'table-tennis'
                ? ttPhotos
                : galleryTab === 'khokho'
                  ? khokhoPhotos
                  : galleryTab === 'dangal'
                    ? dangalPhotos
                    : galleryTab === 'other'
                      ? otherPhotos
                      : KHEL_GALLERY_PHOTOS;

          const badmintonShareText = isHi
            ? [
                BADMINTON_OFFICIAL_POST.openerHi,
                BADMINTON_OFFICIAL_POST.introHi,
                BADMINTON_OFFICIAL_POST.pendingNoteHi,
                BADMINTON_OFFICIAL_POST.closingHi,
                '',
                BADMINTON_OFFICIAL_POST.hashtags,
              ].join('\n')
            : [
                BADMINTON_OFFICIAL_POST.openerEn,
                BADMINTON_OFFICIAL_POST.introEn,
                BADMINTON_OFFICIAL_POST.pendingNoteEn,
                BADMINTON_OFFICIAL_POST.closingEn,
                '',
                BADMINTON_OFFICIAL_POST.hashtags,
              ].join('\n');

          const handleCopyBadmintonPost = async () => {
            try {
              await navigator.clipboard.writeText(badmintonShareText);
            } catch {
              const el = document.createElement('textarea');
              el.value = badmintonShareText;
              el.setAttribute('readonly', '');
              el.style.position = 'fixed';
              el.style.opacity = '0';
              document.body.appendChild(el);
              el.select();
              document.execCommand('copy');
              document.body.removeChild(el);
            }
            setCopiedBadmintonPost(true);
            window.setTimeout(() => setCopiedBadmintonPost(false), 2400);
          };

          const ttShareText = isHi
            ? [
                TABLE_TENNIS_OFFICIAL_POST.openerHi,
                TABLE_TENNIS_OFFICIAL_POST.introHi,
                TABLE_TENNIS_OFFICIAL_POST.pendingNoteHi,
                TABLE_TENNIS_OFFICIAL_POST.closingHi,
                '',
                TABLE_TENNIS_OFFICIAL_POST.hashtags,
              ].join('\n')
            : [
                TABLE_TENNIS_OFFICIAL_POST.openerEn,
                TABLE_TENNIS_OFFICIAL_POST.introEn,
                TABLE_TENNIS_OFFICIAL_POST.pendingNoteEn,
                TABLE_TENNIS_OFFICIAL_POST.closingEn,
                '',
                TABLE_TENNIS_OFFICIAL_POST.hashtags,
              ].join('\n');

          const handleCopyTtPost = async () => {
            try {
              await navigator.clipboard.writeText(ttShareText);
            } catch {
              const el = document.createElement('textarea');
              el.value = ttShareText;
              el.setAttribute('readonly', '');
              el.style.position = 'fixed';
              el.style.opacity = '0';
              document.body.appendChild(el);
              el.select();
              document.execCommand('copy');
              document.body.removeChild(el);
            }
            setCopiedTtPost(true);
            window.setTimeout(() => setCopiedTtPost(false), 2400);
          };

          const khokhoShareText = isHi
            ? [
                KHOKHO_OFFICIAL_POST.openerHi,
                KHOKHO_OFFICIAL_POST.introHi,
                KHOKHO_OFFICIAL_POST.winnersHeadingHi,
                ...KHOKHO_OFFICIAL_POST.winnersHi,
                KHOKHO_OFFICIAL_POST.closingHi,
                '',
                KHOKHO_OFFICIAL_POST.hashtags,
              ].join('\n')
            : [
                KHOKHO_OFFICIAL_POST.openerEn,
                KHOKHO_OFFICIAL_POST.introEn,
                KHOKHO_OFFICIAL_POST.winnersHeadingEn,
                ...KHOKHO_OFFICIAL_POST.winnersEn,
                KHOKHO_OFFICIAL_POST.closingEn,
                '',
                KHOKHO_OFFICIAL_POST.hashtags,
              ].join('\n');

          const handleCopyKhokhoPost = async () => {
            try {
              await navigator.clipboard.writeText(khokhoShareText);
            } catch {
              const el = document.createElement('textarea');
              el.value = khokhoShareText;
              el.setAttribute('readonly', '');
              el.style.position = 'fixed';
              el.style.opacity = '0';
              document.body.appendChild(el);
              el.select();
              document.execCommand('copy');
              document.body.removeChild(el);
            }
            setCopiedKhokhoPost(true);
            window.setTimeout(() => setCopiedKhokhoPost(false), 2400);
          };

          const dangalShareText = isHi
            ? [
                DANGAL_OFFICIAL_POST.openerHi,
                '',
                DANGAL_OFFICIAL_POST.elderQuoteHi,
                '',
                ...DANGAL_OFFICIAL_POST.paragraphsHi,
                '',
                DANGAL_OFFICIAL_POST.hashtags,
              ].join('\n')
            : [
                DANGAL_OFFICIAL_POST.openerEn,
                '',
                DANGAL_OFFICIAL_POST.elderQuoteEn,
                '',
                ...DANGAL_OFFICIAL_POST.paragraphsEn,
                '',
                DANGAL_OFFICIAL_POST.hashtags,
              ].join('\n');

          const handleCopyDangalPost = async () => {
            try {
              await navigator.clipboard.writeText(dangalShareText);
            } catch {
              const el = document.createElement('textarea');
              el.value = dangalShareText;
              el.setAttribute('readonly', '');
              el.style.position = 'fixed';
              el.style.opacity = '0';
              document.body.appendChild(el);
              el.select();
              document.execCommand('copy');
              document.body.removeChild(el);
            }
            setCopiedDangalPost(true);
            window.setTimeout(() => setCopiedDangalPost(false), 2400);
          };

          const activeIndex = activePhotoId
            ? filteredPhotos.findIndex((p) => p.id === activePhotoId)
            : -1;

          return (
            <>
              <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
                <span className="text-xs font-bold tracking-wider text-[#1A237E]">
                  {galleryTab === 'badminton'
                    ? isHi
                      ? 'विधायक कप संभाग स्तरीय बैडमिंटन — पोस्ट एवं फोटो गैलरी (9)'
                      : 'Vidhayak Cup Division Badminton — Post & Photo Gallery (9)'
                    : galleryTab === 'table-tennis'
                    ? isHi
                      ? 'विधायक कप टेबल टेनिस (सीजन 02) — समापन एवं फोटो गैलरी (6)'
                      : 'Vidhayak Cup Table Tennis (Season 02) — Photo Gallery (6)'
                    : galleryTab === 'khokho'
                      ? isHi
                        ? 'विधायक कप खो-खो 2026-27 — विजेता एवं फोटो गैलरी (9)'
                        : 'Vidhayak Cup Kho-Kho 2026-27 — Winners & Photo Gallery (9)'
                      : galleryTab === 'dangal'
                        ? isHi
                          ? 'विशाल ईनामी दंगल 2026 — पोस्ट एवं फोटो गैलरी (14)'
                          : 'Vishal Inami Dangal 2026 — Official Post & Photo Gallery (14)'
                        : isHi
                          ? 'फोटो गैलरी — नरसिंह खेल महोत्सव 2026-27'
                          : 'HD Photo Gallery — Narsingh Khel Mahotsav 2026-27'}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isHi ? 'गैलरी बंद करें' : 'Close gallery'}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Category Tabs inside Photo Gallery */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setGalleryTab('badminton');
                        setActivePhotoId(null);
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        galleryTab === 'badminton'
                          ? 'bg-[#2E7D32] text-white'
                          : 'text-stone-700 hover:text-[#1A237E]'
                      }`}
                    >
                      {isHi
                        ? `बैडमिंटन (${badmintonPhotos.length})`
                        : `Badminton (${badmintonPhotos.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGalleryTab('table-tennis');
                        setActivePhotoId(null);
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        galleryTab === 'table-tennis'
                          ? 'bg-[#1A237E] text-white'
                          : 'text-stone-700 hover:text-[#1A237E]'
                      }`}
                    >
                      {isHi
                        ? `टेबल टेनिस (${ttPhotos.length})`
                        : `Table Tennis (${ttPhotos.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGalleryTab('khokho');
                        setActivePhotoId(null);
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        galleryTab === 'khokho'
                          ? 'bg-[#E65100] text-white'
                          : 'text-stone-700 hover:text-[#1A237E]'
                      }`}
                    >
                      {isHi
                        ? `खो-खो प्रतियोगिता (${khokhoPhotos.length})`
                        : `Kho-Kho (${khokhoPhotos.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGalleryTab('dangal');
                        setActivePhotoId(null);
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        galleryTab === 'dangal'
                          ? 'bg-[#E65100] text-white'
                          : 'text-stone-700 hover:text-[#1A237E]'
                      }`}
                    >
                      {isHi
                        ? `विशाल ईनामी दंगल (${dangalPhotos.length})`
                        : `Vishal Inami Dangal (${dangalPhotos.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGalleryTab('all');
                        setActivePhotoId(null);
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        galleryTab === 'all'
                          ? 'bg-[#1A237E] text-white'
                          : 'text-stone-700 hover:text-[#1A237E]'
                      }`}
                    >
                      {isHi
                        ? `सभी झलकियाँ (${KHEL_GALLERY_PHOTOS.length})`
                        : `All Photos (${KHEL_GALLERY_PHOTOS.length})`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setGalleryTab('other');
                        setActivePhotoId(null);
                      }}
                      className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        galleryTab === 'other'
                          ? 'bg-[#2E7D32] text-white'
                          : 'text-stone-700 hover:text-[#1A237E]'
                      }`}
                    >
                      {isHi
                        ? `अन्य प्रतियोगिताएं (${otherPhotos.length})`
                        : `Other Events (${otherPhotos.length})`}
                    </button>
                  </div>

                  <p className="text-xs text-stone-500">
                    {isHi
                      ? 'किसी भी फोटो पर क्लिक कर बड़ा दृश्य देखें या डाउनलोड करें'
                      : 'Click any photo to view full frame or save'}
                  </p>
                </div>

                {/* Official Badminton Post Card (Shown for Badminton & All Views) */}
                {(galleryTab === 'badminton' || galleryTab === 'all') && (
                  <article className="bg-gradient-to-br from-[#F0FDF4] via-[#FFFDF9] to-white border border-[#2E7D32]/30 rounded-xl p-5 sm:p-6 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#1B5E20]">
                        {isHi
                          ? BADMINTON_OFFICIAL_POST.taglineHi
                          : BADMINTON_OFFICIAL_POST.taglineEn}
                      </span>
                      <span className="font-medium text-stone-500 tabular-nums">
                        {isHi
                          ? BADMINTON_OFFICIAL_POST.dateHi
                          : BADMINTON_OFFICIAL_POST.dateEn}
                      </span>
                    </div>

                    <h3
                      className={`text-lg sm:text-xl font-extrabold text-[#1A237E] leading-snug ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? BADMINTON_OFFICIAL_POST.headlineHi
                        : BADMINTON_OFFICIAL_POST.headlineEn}
                    </h3>

                    <p
                      className={`text-sm sm:text-base font-bold text-[#1B5E20] leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? BADMINTON_OFFICIAL_POST.openerHi
                        : BADMINTON_OFFICIAL_POST.openerEn}
                    </p>

                    <p
                      className={`text-xs sm:text-sm text-stone-700 leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? BADMINTON_OFFICIAL_POST.introHi
                        : BADMINTON_OFFICIAL_POST.introEn}
                    </p>

                    <p
                      className={`text-xs sm:text-sm font-semibold text-[#1A237E] bg-white/90 border border-[#2E7D32]/20 rounded-lg px-3.5 py-2.5 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? BADMINTON_OFFICIAL_POST.pendingNoteHi
                        : BADMINTON_OFFICIAL_POST.pendingNoteEn}
                    </p>

                    <p
                      className={`text-xs sm:text-sm text-stone-700 leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? BADMINTON_OFFICIAL_POST.closingHi
                        : BADMINTON_OFFICIAL_POST.closingEn}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#2E7D32]/15">
                      <p className="text-xs font-semibold text-[#1B5E20]">
                        {BADMINTON_OFFICIAL_POST.hashtags}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyBadmintonPost}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A237E] bg-white hover:bg-stone-50 border border-stone-200 rounded-md transition-colors cursor-pointer"
                        >
                          {copiedBadmintonPost ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
                              <span>{isHi ? 'पोस्ट कॉपी हुआ' : 'Post Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{isHi ? 'पोस्ट कॉपी करें' : 'Copy Post'}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={shareBusyKey === 'badminton-post'}
                          onClick={() =>
                            void triggerKhelShare(
                              'badminton-post',
                              'विधायक कप संभाग स्तरीय बैडमिंटन प्रतियोगिता',
                              badmintonShareText,
                              '/assets/badminton/badminton-01-group-banner.jpg',
                              'badminton-2026.jpg',
                              'khel-mahotsav/division-badminton'
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {shareBusyKey === 'badminton-post'
                              ? isHi
                                ? 'तैयार हो रहा...'
                                : 'Preparing...'
                              : isHi
                                ? 'फ़ोटो सहित शेयर'
                                : 'Share w/ Image'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {/* Official Table Tennis Post Card (Shown for Table Tennis & All Views) */}
                {(galleryTab === 'table-tennis' || galleryTab === 'all') && (
                  <article className="bg-gradient-to-br from-[#EEF2FF] via-[#FFFDF9] to-white border border-[#1A237E]/25 rounded-xl p-5 sm:p-6 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#1A237E]">
                        {isHi
                          ? TABLE_TENNIS_OFFICIAL_POST.taglineHi
                          : TABLE_TENNIS_OFFICIAL_POST.taglineEn}
                      </span>
                      <span className="font-medium text-stone-500 tabular-nums">
                        {isHi
                          ? TABLE_TENNIS_OFFICIAL_POST.dateHi
                          : TABLE_TENNIS_OFFICIAL_POST.dateEn}
                      </span>
                    </div>

                    <h3
                      className={`text-lg sm:text-xl font-extrabold text-[#1A237E] leading-snug ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? TABLE_TENNIS_OFFICIAL_POST.headlineHi
                        : TABLE_TENNIS_OFFICIAL_POST.headlineEn}
                    </h3>

                    <p
                      className={`text-sm sm:text-base font-bold text-[#E65100] leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? TABLE_TENNIS_OFFICIAL_POST.openerHi
                        : TABLE_TENNIS_OFFICIAL_POST.openerEn}
                    </p>

                    <p
                      className={`text-xs sm:text-sm text-stone-700 leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? TABLE_TENNIS_OFFICIAL_POST.introHi
                        : TABLE_TENNIS_OFFICIAL_POST.introEn}
                    </p>

                    <p
                      className={`text-xs sm:text-sm font-semibold text-[#1A237E] bg-white/90 border border-[#1A237E]/15 rounded-lg px-3.5 py-2.5 ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? TABLE_TENNIS_OFFICIAL_POST.pendingNoteHi
                        : TABLE_TENNIS_OFFICIAL_POST.pendingNoteEn}
                    </p>

                    <p
                      className={`text-xs sm:text-sm text-stone-700 leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi
                        ? TABLE_TENNIS_OFFICIAL_POST.closingHi
                        : TABLE_TENNIS_OFFICIAL_POST.closingEn}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#1A237E]/15">
                      <p className="text-xs font-semibold text-[#1A237E]">
                        {TABLE_TENNIS_OFFICIAL_POST.hashtags}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyTtPost}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A237E] bg-white hover:bg-stone-50 border border-stone-200 rounded-md transition-colors cursor-pointer"
                        >
                          {copiedTtPost ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
                              <span>{isHi ? 'पोस्ट कॉपी हुआ' : 'Post Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{isHi ? 'पोस्ट कॉपी करें' : 'Copy Post'}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={shareBusyKey === 'tt-post'}
                          onClick={() =>
                            void triggerKhelShare(
                              'tt-post',
                              'विधायक कप टेबल टेनिस प्रतियोगिता (सीजन 02)',
                              ttShareText,
                              '/assets/table-tennis/tt-01-hall-banner.jpg',
                              'table-tennis-2026.jpg',
                              'khel-mahotsav/state-table-tennis'
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {shareBusyKey === 'tt-post'
                              ? isHi
                                ? 'तैयार हो रहा...'
                                : 'Preparing...'
                              : isHi
                                ? 'फ़ोटो सहित शेयर'
                                : 'Share w/ Image'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {/* Official Kho-Kho Post Card (Shown for Kho-Kho & All Views) */}
                {(galleryTab === 'khokho' || galleryTab === 'all') && (
                  <article className="bg-gradient-to-br from-[#F0FDF4] via-[#FFFDF9] to-white border border-[#2E7D32]/30 rounded-xl p-5 sm:p-6 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#2E7D32]">
                        {isHi ? KHOKHO_OFFICIAL_POST.taglineHi : KHOKHO_OFFICIAL_POST.taglineEn}
                      </span>
                      <span className="font-medium text-stone-500 tabular-nums">
                        {isHi ? KHOKHO_OFFICIAL_POST.dateHi : KHOKHO_OFFICIAL_POST.dateEn}
                      </span>
                    </div>

                    <h3
                      className={`text-lg sm:text-xl font-extrabold text-[#1A237E] leading-snug ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? KHOKHO_OFFICIAL_POST.headlineHi : KHOKHO_OFFICIAL_POST.headlineEn}
                    </h3>

                    <p
                      className={`text-sm sm:text-base font-bold text-[#1B5E20] leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? KHOKHO_OFFICIAL_POST.openerHi : KHOKHO_OFFICIAL_POST.openerEn}
                    </p>

                    <p
                      className={`text-xs sm:text-sm text-stone-700 leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? KHOKHO_OFFICIAL_POST.introHi : KHOKHO_OFFICIAL_POST.introEn}
                    </p>

                    <div className="bg-white/90 border border-[#2E7D32]/20 rounded-lg p-3.5 sm:p-4 space-y-2">
                      <p
                        className={`text-xs sm:text-sm font-extrabold text-[#1A237E] ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {isHi
                          ? KHOKHO_OFFICIAL_POST.winnersHeadingHi
                          : KHOKHO_OFFICIAL_POST.winnersHeadingEn}
                      </p>
                      <ul
                        className={`grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm font-semibold text-stone-800 ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      >
                        {(isHi
                          ? KHOKHO_OFFICIAL_POST.winnersHi
                          : KHOKHO_OFFICIAL_POST.winnersEn
                        ).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#E65100] font-bold" aria-hidden="true">
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p
                      className={`text-xs sm:text-sm text-stone-700 leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? KHOKHO_OFFICIAL_POST.closingHi : KHOKHO_OFFICIAL_POST.closingEn}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#2E7D32]/15">
                      <p className="text-xs font-semibold text-[#1A237E]">
                        {KHOKHO_OFFICIAL_POST.hashtags}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyKhokhoPost}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A237E] bg-white hover:bg-stone-50 border border-stone-200 rounded-md transition-colors cursor-pointer"
                        >
                          {copiedKhokhoPost ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
                              <span>{isHi ? 'पोस्ट कॉपी हुआ' : 'Post Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{isHi ? 'पोस्ट कॉपी करें' : 'Copy Post'}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={shareBusyKey === 'khokho-post'}
                          onClick={() =>
                            void triggerKhelShare(
                              'khokho-post',
                              'विधायक कप खो-खो प्रतियोगिता 2026-27',
                              khokhoShareText,
                              '/assets/khokho/khokho-01-winners-trophy.jpg',
                              'khokho-2026.jpg',
                              'khel-mahotsav/district-khokho'
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {shareBusyKey === 'khokho-post'
                              ? isHi
                                ? 'तैयार हो रहा...'
                                : 'Preparing...'
                              : isHi
                                ? 'फ़ोटो सहित शेयर'
                                : 'Share w/ Image'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {/* Official Dangal Post Card (Shown for Dangal & All Views) */}
                {(galleryTab === 'dangal' || galleryTab === 'all') && (
                  <article className="bg-gradient-to-br from-[#FFF8F0] via-[#FFFDF9] to-white border border-[#E65100]/30 rounded-xl p-5 sm:p-6 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#E65100]">
                        {isHi ? DANGAL_OFFICIAL_POST.taglineHi : DANGAL_OFFICIAL_POST.taglineEn}
                      </span>
                      <span className="font-medium text-stone-500 tabular-nums">
                        {isHi ? DANGAL_OFFICIAL_POST.dateHi : DANGAL_OFFICIAL_POST.dateEn}
                      </span>
                    </div>

                    <h3
                      className={`text-lg sm:text-xl font-extrabold text-[#1A237E] leading-snug ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? DANGAL_OFFICIAL_POST.headlineHi : DANGAL_OFFICIAL_POST.headlineEn}
                    </h3>

                    <p
                      className={`text-sm sm:text-base font-bold text-[#BF360C] leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? DANGAL_OFFICIAL_POST.openerHi : DANGAL_OFFICIAL_POST.openerEn}
                    </p>

                    <blockquote
                      className={`pl-3.5 border-l-3 border-[#FFB300] text-xs sm:text-sm italic text-stone-700 leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {isHi ? DANGAL_OFFICIAL_POST.elderQuoteHi : DANGAL_OFFICIAL_POST.elderQuoteEn}
                    </blockquote>

                    <div
                      className={`space-y-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed ${
                        isHi ? 'font-devanagari' : ''
                      }`}
                    >
                      {(isHi
                        ? DANGAL_OFFICIAL_POST.paragraphsHi
                        : DANGAL_OFFICIAL_POST.paragraphsEn
                      ).map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E65100]/15">
                      <p className="text-xs font-semibold text-[#1A237E]">
                        {DANGAL_OFFICIAL_POST.hashtags}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyDangalPost}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A237E] bg-white hover:bg-stone-50 border border-stone-200 rounded-md transition-colors cursor-pointer"
                        >
                          {copiedDangalPost ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2E7D32]" aria-hidden="true" />
                              <span>{isHi ? 'पोस्ट कॉपी हुआ' : 'Post Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{isHi ? 'पोस्ट कॉपी करें' : 'Copy Post'}</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={shareBusyKey === 'dangal-post'}
                          onClick={() =>
                            void triggerKhelShare(
                              'dangal-post',
                              'विशाल ईनामी दंगल 2026',
                              dangalShareText,
                              '/assets/aistudio/FB_IMG_1797449974810_b6b047e0.jpg',
                              'dangal-2026.jpg',
                              'khel-mahotsav/state-dangal'
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {shareBusyKey === 'dangal-post'
                              ? isHi
                                ? 'तैयार हो रहा...'
                                : 'Preparing...'
                              : isHi
                                ? 'फ़ोटो सहित शेयर'
                                : 'Share w/ Image'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {/* Photo Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredPhotos.map((photo, idx) => {
                    const isExpanded = activePhotoId === photo.id;
                    return (
                      <div
                        key={photo.id}
                        className={`border rounded-lg overflow-hidden flex flex-col justify-between transition-colors ${
                          isExpanded
                            ? 'sm:col-span-2 border-[#E65100] bg-white shadow-md'
                            : 'border-stone-200 bg-[#FAFAFA]'
                        }`}
                      >
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              setActivePhotoId((prev) => (prev === photo.id ? null : photo.id))
                            }
                            className={`block w-full overflow-hidden ${
                              isExpanded
                                ? 'bg-stone-950 max-h-[68vh] cursor-zoom-out'
                                : 'aspect-[16/10] bg-stone-200 cursor-zoom-in'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt={isHi ? photo.titleHi : photo.titleEn}
                              referrerPolicy="no-referrer"
                              className={
                                isExpanded
                                  ? 'w-full max-h-[68vh] object-contain mx-auto'
                                  : 'w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-200'
                              }
                            />
                          </button>

                          {isExpanded && filteredPhotos.length > 1 && (
                            <div className="flex items-center justify-between px-3 py-2 bg-stone-900 text-white text-xs">
                              <button
                                type="button"
                                onClick={() => {
                                  const prev =
                                    filteredPhotos[
                                      (activeIndex - 1 + filteredPhotos.length) %
                                        filteredPhotos.length
                                    ];
                                  setActivePhotoId(prev.id);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
                              >
                                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                                <span>{isHi ? 'पिछली फोटो' : 'Previous'}</span>
                              </button>
                              <span className="font-mono tabular-nums text-white/80">
                                {idx + 1} / {filteredPhotos.length}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const next =
                                    filteredPhotos[(activeIndex + 1) % filteredPhotos.length];
                                  setActivePhotoId(next.id);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
                              >
                                <span>{isHi ? 'अगली फोटो' : 'Next'}</span>
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="p-3.5 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p
                              className={`text-xs font-bold text-[#1A237E] ${
                                isExpanded ? '' : 'truncate'
                              }`}
                            >
                              {isHi ? photo.titleHi : photo.titleEn}
                            </p>
                            <p className="mt-0.5 text-[11px] text-stone-500">
                              {isHi
                                ? `${photo.eventHi} · ${photo.dateHi}`
                                : `${photo.eventEn} · ${photo.dateEn}`}
                            </p>
                          </div>
                          <a
                            href={photo.src}
                            download={`${photo.id}.jpg`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#1A237E] bg-white border border-stone-200 hover:border-[#1A237E] rounded transition-colors shrink-0"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isHi ? 'डाउनलोड' : 'Save'}</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-3">
                  <a
                    href={ORGANIZATION_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1877F2] hover:underline"
                  >
                    <ImageIcon className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isHi
                        ? 'आधिकारिक फेसबुक एल्बम में और फोटो देखें'
                        : 'View More Albums on Official Facebook'}
                    </span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-semibold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md cursor-pointer"
                  >
                    {isHi ? 'बंद करें' : 'Close'}
                  </button>
                </div>
              </div>
            </>
          );
        })()}

        {/* 5. YOUTUBE LIVE STREAM HUB MODAL */}
        {modal.type === 'livestream' && (
          <>
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
              <span className="text-xs font-bold tracking-wider text-[#E65100]">
                {isHi
                  ? 'गोटेगांव से नरसिंहपुर लाइव — प्रसारण केंद्र'
                  : 'Gotegaon to Narsinghpur Live — Broadcast Hub'}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={isHi ? 'लाइव केंद्र बंद करें' : 'Close live hub'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h3
                  className={`text-xl font-extrabold text-[#1A237E] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {isHi
                    ? 'आधिकारिक लाइव मैच प्रसारण एवं मुख्य झलकियाँ'
                    : 'Official Live Match Broadcasts & Highlights'}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {isHi
                    ? 'जिला मुख्यालय नरसिंहपुर के स्टेडियम ग्राउंड से प्रमुख मुकाबलों का सीधा प्रसारण एवं संपन्न प्रतियोगिताओं की आधिकारिक झलकियाँ हमारे फेसबुक पेज (@monupatel999) पर देखें।'
                    : 'Watch live match broadcasts and official highlight reels from Stadium Ground, Narsinghpur on the Foundation official Facebook channel (@monupatel999).'}
                </p>
              </div>

              <div className="divide-y divide-stone-200 border border-stone-200 rounded-lg">
                {LIVE_BROADCAST_SLOTS.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#E65100]">
                        {isHi ? slot.channelStatusHi : slot.channelStatusEn}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#1A237E]">
                        {isHi ? slot.matchHi : slot.matchEn}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-500">
                        {isHi ? slot.scheduleHi : slot.scheduleEn}
                      </p>
                    </div>
                    <a
                      href={slot.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1877F2] hover:bg-[#145DBB] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{isHi ? 'फेसबुक लाइव पर देखें' : 'Watch on Facebook Live'}</span>
                    </a>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-stone-500">
                  <CalendarDays className="w-3.5 h-3.5 text-[#1A237E]" aria-hidden="true" />
                  <span>
                    {isHi
                      ? 'मैच प्रारंभ होने से 15 मिनट पूर्व लाइव लिंक सक्रिय होगा'
                      : 'Live stream link goes active 15 minutes before first whistle/toss'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-md cursor-pointer"
                >
                  {isHi ? 'बंद करें' : 'Close'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      {shareNotice && (
        <div
          role="status"
          onClick={(e) => e.stopPropagation()}
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[70] max-w-md w-[92vw] px-4 py-3 rounded-xl bg-[#1A237E] text-white text-xs sm:text-sm font-semibold shadow-xl text-center border border-[#FFB300]/50"
        >
          {shareNotice}
        </div>
      )}
    </div>
  );
}
