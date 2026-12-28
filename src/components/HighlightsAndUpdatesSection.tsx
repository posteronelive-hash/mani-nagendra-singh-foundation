import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock,
  Droplets,
  ExternalLink,
  HeartHandshake,
  MapPin,
  Phone,
  PlayCircle,
  Share2,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { FOUNDATION_IMAGES, ORGANIZATION_INFO } from '../data/foundationData';
import { useCms } from '../context/CmsContext';
import { FacebookFeedWidget } from './FacebookFeedWidget';
import { BloodDonationModal } from './BloodDonationModal';
import { PhotoLightbox, type LightboxPhoto } from './PhotoLightbox';
import { shareEventWithImage } from '../utils/shareWithImage';

interface HighlightsAndUpdatesSectionProps {
  lang: 'en' | 'hi';
  onVolunteerForEvent: (eventTitle: string) => void;
  onExploreSports: () => void;
  externalEventRequest?: {
    id: 'monu-bhaiya-jayanti' | 'kavi-sammelan' | 'blood-physio' | 'tennis-cricket';
    nonce: number;
  } | null;
}

type HighlightModalKey =
  | 'monu-bhaiya-jayanti'
  | 'kavi-sammelan'
  | 'blood-physio'
  | 'tennis-cricket'
  | 'kabaddi'
  | 'hockey'
  | null;

const MONU_JAYANTI_SCHEDULE_POSTER = '/assets/events/monu-bhaiya-jayanti-schedule-2026.jpg';
const KAVI_SAMMELAN_POSTER = '/assets/events/kavi-sammelan-2026.jpg';
const ATAL_JAYANTI_POSTER = '/assets/events/atal-jayanti-schedule-2026.jpg';
/** Active Facebook Live video URL embedded directly inside the website */
const KAVI_SAMMELAN_LIVE_VIDEO_URL =
  'https://www.facebook.com/PatelJalamSingh/videos/1908881733585361/';
const BLOOD_PHYSIO_POSTER = '/assets/events/monu-bhaiya-blood-physio-2026.jpg';
const TENNIS_CRICKET_POSTER = '/assets/events/monu-bhaiya-cricket-2026.jpg';

const JAYANTI_TRIBUTE_GALLERY: {
  src: string;
  captionHi: string;
  captionEn: string;
}[] = [
  {
    src: '/assets/jayanti-2026/01-tribute.jpg',
    captionHi:
      'जन्म जयंती श्रद्धांजलि (28 दिसंबर 2026) — इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन) स्मृति स्थल पर पुष्प अर्पित कर नमन करते हुए',
    captionEn:
      'Birth Anniversary Tribute (28 Dec 2026) — Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation) paying floral tribute at Smriti Sthal',
  },
  {
    src: '/assets/jayanti-2026/02-pushpanjali.jpg',
    captionHi:
      'इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन) स्मृति स्थल पर मोनू भैया को पुष्पांजलि अर्पित करते हुए',
    captionEn:
      'Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation) offering rose petals at the Smriti Sthal',
  },
  {
    src: '/assets/jayanti-2026/03-smriti-sthal.jpg',
    captionHi:
      'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) का पुष्पमालाओं से सुसज्जित स्मृति स्थल',
    captionEn:
      'Smriti Sthal of Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya) adorned with floral garlands',
  },
  {
    src: '/assets/jayanti-2026/04-portrait.jpg',
    captionHi:
      'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) — जन्म जयंती पर भावपूर्ण श्रद्धांजलि एवं शत्-शत् नमन',
    captionEn:
      'Heartfelt tribute and humble homage to Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya) on his birth anniversary',
  },
  {
    src: '/assets/jayanti-2026/05-group.jpg',
    captionHi:
      'स्मृति स्थल पर श्रद्धांजलि कार्यक्रम में इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन), परिवारजन व उपस्थित गणमान्यजन',
    captionEn:
      'Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation) with family members and dignitaries at the Smriti Sthal tribute program',
  },
];

const KAVI_SAMMELAN_GALLERY: {
  src: string;
  captionHi: string;
  captionEn: string;
}[] = Array.from({ length: 24 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  const src = `/assets/kavi-sammelan/kavi-${num}.jpg`;
  const custom: Record<number, { hi: string; en: string }> = {
    1: {
      hi: 'विराट कवि सम्मेलन — अटल पथ मंच से ओजस्वी काव्य पाठ (25 दिसंबर 2026)',
      en: 'Virat Kavi Sammelan — Poetic recital on stage at Atal Path (25 Dec 2026)',
    },
    3: {
      hi: 'पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल द्वारा कवि श्री गुरु सक्सेना जी का तिलक व स्वागत',
      en: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel welcoming poet Shri Guru Saxena Ji with tilak',
    },
    5: {
      hi: 'अटल पथ, नरसिंहपुर में पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल एवं विशाल श्रोता समूह',
      en: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel with large audience at Atal Path, Narsinghpur',
    },
    7: {
      hi: 'काव्य पाठ का आनंद व उत्साहवर्धन करते पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल एवं श्रोतागण',
      en: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel and audience enjoying poetic performances',
    },
    10: {
      hi: 'पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल द्वारा मंच पर कवि का शॉल व स्मृति-चिह्न से सम्मान',
      en: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel honoring an invited poet with shawl & memento',
    },
    15: {
      hi: 'पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल द्वारा वरिष्ठ कवि श्री गुरु सक्सेना जी का सम्मान',
      en: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel felicitating senior poet Shri Guru Saxena Ji',
    },
    20: {
      hi: 'मणिनागेंद्र सिंह फाउंडेशन मंच पर पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल द्वारा कवि सम्मान',
      en: 'Poet felicitation by Former Minister of State Hon’ble Shri Jalam Singh Ji Patel on MNSF stage',
    },
    24: {
      hi: 'विराट कवि सम्मेलन की प्रथम पंक्ति में पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल एवं नागरिकगण',
      en: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel seated in the front row at Atal Path',
    },
  };
  const c = custom[i + 1];
  return {
    src,
    captionHi: c?.hi ?? `विराट कवि सम्मेलन — अटल पथ, नरसिंहपुर (25 दिसंबर 2026) · झलकी #${num}`,
    captionEn: c?.en ?? `Virat Kavi Sammelan — Atal Path, Narsinghpur (25 Dec 2026) · Highlight #${num}`,
  };
});

function buildLiveEmbedUrl(rawUrl: string): string | null {
  const url = rawUrl.trim();
  if (!url) return null;
  if (/facebook\.com|fb\.watch/i.test(url)) {
    return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=false`;
  }
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch?.[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=0&rel=0`;
  }
  return null;
}

export function HighlightsAndUpdatesSection({
  lang,
  onVolunteerForEvent,
  onExploreSports,
  externalEventRequest,
}: HighlightsAndUpdatesSectionProps) {
  const { activeNotices } = useCms();
  const [activeModal, setActiveModal] = useState<HighlightModalKey>(null);
  const [lightboxState, setLightboxState] = useState<{
    photos: LightboxPhoto[];
    index: number;
  } | null>(null);
  const [bloodRegOpen, setBloodRegOpen] = useState(false);
  const [shareBusyKey, setShareBusyKey] = useState<string | null>(null);
  const [shareNotice, setShareNotice] = useState<string>('');
  const [kabaddiImgFailed, setKabaddiImgFailed] = useState(false);
  const [hockeyImgFailed, setHockeyImgFailed] = useState(false);

  useEffect(() => {
    if (!externalEventRequest?.id) return;
    setActiveModal(externalEventRequest.id);
  }, [externalEventRequest]);

  const openJayantiLightbox = (idx: number) => {
    setLightboxState({
      photos: JAYANTI_TRIBUTE_GALLERY.map((p, i) => ({
        src: p.src,
        caption: lang === 'hi' ? p.captionHi : p.captionEn,
        subCaption:
          lang === 'hi'
            ? 'स्मृति स्थल श्रद्धांजलि · 28 दिसंबर 2026'
            : 'Smriti Sthal Tribute · 28 Dec 2026',
        downloadName: `monu-bhaiya-jayanti-2026-${String(i + 1).padStart(2, '0')}.jpg`,
      })),
      index: idx,
    });
  };

  const openKaviLightbox = (idx: number) => {
    setLightboxState({
      photos: [
        ...KAVI_SAMMELAN_GALLERY.map((p, i) => ({
          src: p.src,
          caption: lang === 'hi' ? p.captionHi : p.captionEn,
          subCaption:
            lang === 'hi'
              ? 'विराट कवि सम्मेलन · 25 दिसंबर 2026'
              : 'Virat Kavi Sammelan · 25 Dec 2026',
          downloadName: `kavi-sammelan-${String(i + 1).padStart(2, '0')}.jpg`,
        })),
        {
          src: ATAL_JAYANTI_POSTER,
          caption:
            lang === 'hi'
              ? 'श्रद्धेय अटल बिहारी वाजपेयी जी जन्म जयंती समारोह पोस्टर'
              : 'Atal Bihari Vajpayee Ji Birth Anniversary Schedule Poster',
          downloadName: 'atal-jayanti-schedule-2026.jpg',
        },
        {
          src: KAVI_SAMMELAN_POSTER,
          caption:
            lang === 'hi'
              ? 'अखिल भारतीय विराट कवि सम्मेलन — आमंत्रित कविगण पोस्टर'
              : 'Akhil Bhartiya Virat Kavi Sammelan — Invited Poets Poster',
          downloadName: 'kavi-sammelan-poster-2026.jpg',
        },
      ],
      index: idx,
    });
  };

  useEffect(() => {
    if (!activeModal) {
      setLightboxState(null);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightboxState) {
        setActiveModal(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, lightboxState]);

  const kaviPoets =
    lang === 'hi'
      ? [
          'श्री मुकेश मोलवा जी — ओज के सशक्त हस्ताक्षर',
          'श्री राहुल शर्मा जी — वीर रस',
          'श्री जयंत सिंह बुन्देला जी — गीतकार',
          'प्रियंका मिश्रा जी — श्रृंगार',
          'श्री सुमित सिंह जी — वीर रस',
          'श्री विकास बैरागी गुरु — संयोजन',
          'श्री गुरु सक्सेना जी (सांठ नरसिंहपुरी) — हास्य सम्राट',
        ]
      : [
          'Shri Mukesh Molwa Ji — Ojas Poet',
          'Shri Rahul Sharma Ji — Veer Ras',
          'Shri Jayant Singh Bundela Ji — Lyricist (Geetkar)',
          'Priyanka Mishra Ji — Shringar Ras',
          'Shri Sumit Singh Ji — Veer Ras',
          'Shri Vikas Bairagi Guru — Convener (Sanyojan)',
          'Shri Guru Saxena Ji (Santh Narsinghpuri) — Hasya Samrat',
        ];

  const monuJayantiDaySchedule =
    lang === 'hi'
      ? [
          {
            time: 'सुबह 9:00 बजे',
            title: 'पुष्पांजलि एवं श्रद्धांजलि',
            detail: 'मोनू भैया के स्मृति स्थल पर',
          },
          {
            time: 'सुबह 9:30 बजे',
            title: 'पूजन एवं प्रतिमा माल्यार्पण',
            detail: 'श्री देव ठाकुर बाबा मंदिर प्रांगण',
          },
          {
            time: 'सुबह 10:00 बजे',
            title: 'रक्तदान एवं फिजियोथैरेपी शिविर शुभारंभ',
            detail: 'मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, म.प्र. शासन',
          },
          {
            time: 'दोपहर 1:00 बजे',
            title: 'टेनिस बॉल क्रिकेट टूर्नामेंट शुभारंभ',
            detail: 'मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, म.प्र. शासन',
          },
        ]
      : [
          {
            time: '9:00 AM',
            title: 'Pushpanjali & Floral Tribute',
            detail: 'At Monu Bhaiya Memorial Site',
          },
          {
            time: '9:30 AM',
            title: 'Poojan & Statue Garlanding',
            detail: 'Shri Dev Thakur Baba Mandir Premises',
          },
          {
            time: '10:00 AM',
            title: 'Blood Donation & Physiotherapy Camp Inauguration',
            detail: 'Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji, Cabinet Minister, Govt. of M.P.',
          },
          {
            time: '1:00 PM',
            title: 'Tennis Ball Cricket Tournament Inauguration',
            detail: 'Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji, Cabinet Minister, Govt. of M.P.',
          },
        ];

  const monuJayantiHighlights =
    lang === 'hi'
      ? [
          'सुबह 9:00 बजे — मोनू भैया के स्मृति स्थल पर पुष्पांजलि एवं श्रद्धांजलि।',
          'सुबह 9:30 बजे — श्री देव ठाकुर बाबा मंदिर प्रांगण में पूजन एवं मोनू भैया की प्रतिमा पर माल्यार्पण।',
          'सुबह 10:00 बजे — रक्तदान एवं फिजियोथैरेपी शिविर का शुभारंभ। मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन।',
          'दोपहर 1:00 बजे — टेनिस बॉल क्रिकेट टूर्नामेंट का शुभारंभ। मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन।',
          'आप सभी क्षेत्रवासियों, शुभचिंतकों एवं स्नेहीजनों से सादर आग्रह है कि कार्यक्रम में उपस्थित होकर अपनी श्रद्धा-सुमन अर्पित करें।',
        ]
      : [
          '9:00 AM — Floral tribute (Pushpanjali) at Monu Bhaiya Memorial Site.',
          '9:30 AM — Poojan and garlanding of Monu Bhaiya’s statue at Shri Dev Thakur Baba Mandir premises.',
          '10:00 AM — Inauguration of Blood Donation & Free Physiotherapy Camp. Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji, Cabinet Minister, Govt. of Madhya Pradesh.',
          '1:00 PM — Inauguration of Grand Tennis Ball Cricket Tournament. Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji, Cabinet Minister, Govt. of Madhya Pradesh.',
          'All citizens, well-wishers, and friends are cordially invited to attend and offer their tributes.',
        ];

  const monuJayantiShareText =
    'स्नेह, सेवा और संस्कारों के प्रतीक, जन-जन के लाडले मोनू भैया की जन्म जयंती पर सादर नमन।\n\nकीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) की जन्म जयंती के पावन अवसर पर दिनांक 28 दिसंबर 2026 (सोमवार) को मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में श्रद्धांजलि एवं सेवा के विभिन्न कार्यक्रम आयोजित किए जा रहे हैं।\n\n📍 कार्यक्रम विवरण\n\n🕘 सुबह 9:00 बजे – मोनू भैया के स्मृति स्थल पर पुष्पांजलि एवं श्रद्धांजलि।\n🕤 सुबह 9:30 बजे – श्री देव ठाकुर बाबा मंदिर प्रांगण में पूजन एवं मोनू भैया की प्रतिमा पर माल्यार्पण।\n🕙 सुबह 10:00 बजे – रक्तदान एवं फिजियोथैरेपी शिविर का शुभारंभ।\nमुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन।\n🕐 दोपहर 1:00 बजे – टेनिस बॉल क्रिकेट टूर्नामेंट का शुभारंभ।\nमुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन।\n\nआपकी उपस्थिति ही मोनू भैया के प्रति सच्ची श्रद्धांजलि होगी।\n#मोनूभैया_जन्मजयंती #मणिनागेंद्रसिंहफाउंडेशन';

  const bloodPhysioHighlights =
    lang === 'hi'
      ? [
          'मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन',
          'रक्तदान शिविर — आपका एक यूनिट खून किसी की जिंदगी बचा सकता है',
          'निःशुल्क फिजियोथेरेपी परामर्श शिविर (ओम फिजियोथेरेपी क्लिनिक, गोटेगांव के सहयोग से)',
          'आयोजक: मणि नागेंद्र सिंह फाउंडेशन एवं मोनू भैया मित्र मंडल',
          'दिनांक: 28 दिसंबर 2026 (सोमवार) · समय: प्रातः 10:00 बजे से · शासकीय सामुदायिक स्वास्थ्य केंद्र, गोटेगांव',
        ]
      : [
          'Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji, Cabinet Minister, Govt. of Madhya Pradesh',
          'Blood Donation Camp — One unit of blood can save a precious life',
          'Free Physiotherapy Consultation Camp (in collaboration with Om Physiotherapy Clinic, Gotegaon)',
          'Organizers: Mani Nagendra Singh Foundation & Monu Bhaiya Mitra Mandal',
          'Date: 28 December 2026 (Monday) · Time: 10:00 AM onwards · Govt. Community Health Center, Gotegaon',
        ];

  const atalDaySchedule =
    lang === 'hi'
      ? [
          { time: 'दोपहर 3:00 बजे', title: 'युवा संवाद', venue: 'अटल पथ, नरसिंहपुर' },
          { time: 'सायं 6:00 बजे', title: 'अटल पार्क लोकार्पण', venue: 'सदर मंदिर के पीछे, नरसिंहपुर' },
          { time: 'सायं 6:30 बजे', title: 'अटल पथ लोकार्पण', venue: 'अटल पथ, नरसिंहपुर' },
          { time: 'सायं 7:00 बजे', title: 'भव्य कवि सम्मेलन', venue: 'अटल पथ, नरसिंहपुर' },
        ]
      : [
          { time: '3:00 PM', title: 'Yuva Samvad', venue: 'Atal Path, Narsinghpur' },
          { time: '6:00 PM', title: 'Atal Park Inauguration', venue: 'Behind Sadar Mandir, Narsinghpur' },
          { time: '6:30 PM', title: 'Atal Path Inauguration', venue: 'Atal Path, Narsinghpur' },
          { time: '7:00 PM', title: 'Grand Kavi Sammelan', venue: 'Atal Path, Narsinghpur' },
        ];

  const kaviShareText =
    'श्रद्धेय भारत रत्न एवं पूर्व प्रधानमंत्री स्व. श्री अटल बिहारी वाजपेयी जी की 102वीं जयंती के अवसर पर 25 दिसंबर 2026 को रात्रि में अटल पथ, नरसिंहपुर में मणिनागेंद्र सिंह फाउंडेशन द्वारा आयोजित विराट कवि सम्मेलन सफलतापूर्वक संपन्न हुआ।\n\nइस अवसर पर पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल ने शामिल होकर कवियों का सम्मान किया और उनकी ओजस्वी एवं भावपूर्ण काव्य प्रस्तुतियों का आनंद लिया। साहित्य, संस्कृति और राष्ट्रभावना से ओतप्रोत यह आयोजन अत्यंत आनंददायी एवं प्रेरणादायी रहा।\n\nसंपूर्ण रिकॉर्डिंग एवं 24 फ़ोटो देखने के लिए वेबसाइट खोलें:\n#अटल_बिहारी_वाजपेयी #मणिनागेंद्र_सिंह_फाउंडेशन';

  const bloodPhysioShareText =
    '🙏 मोनू भैया की यादें - जन्मजयंती पर शत-शत नमन 🙏\n\nमोनू भैया हमेशा कहते थे - "जीवन का असली मतलब दूसरों के काम आना है।"\nउनकी पुण्य स्मृति में *रक्तदान शिविर एवं निःशुल्क फिजियोथेरेपी परामर्श शिविर* का आयोजन (ओम फिजियोथेरेपी क्लिनिक एवं मोनू भैया मित्र मंडल के सहयोग से):\n\n⭐ मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन\n📍 स्थान: शासकीय सामुदायिक स्वास्थ्य केंद्र (शासकीय अस्पताल), गोटेगांव\n🗓️ दिनांक: 28 दिसंबर 2026 (सोमवार)\n⏰ समय: सुबह 10:00 बजे से शुभारंभ\n📌 जिला: नरसिंहपुर\n\nरक्तदान महादान — रक्तदान करें, जीवन बचाएं।\n#मोनूभैया_जन्मजयंती #मणिनागेंद्रसिंहफाउंडेशन';

  const tennisCricketHighlights =
    lang === 'hi'
      ? [
          'मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन',
          '16 टीमों का महा मुकाबला — विजेता: ₹2,00,000/- नगद पुरस्कार एवं ट्रॉफी · उपविजेता: ₹1,00,000/- नगद पुरस्कार एवं ट्रॉफी',
          'शुभारंभ: 28 दिसंबर 2026 (सोमवार), दोपहर 1:00 बजे · स्थान: नेताजी सुभाषचन्द्र बोस मिनी स्टेडियम, गोटेगांव, जिला नरसिंहपुर (म.प्र.)',
          'अनिवार्य नियम: सभी खिलाड़ियों को निर्धारित खेल किट में आना अनिवार्य है',
          'संपर्क सूत्र: 8770863566, 8103707790, 9131976900 · आयोजक: मणिनागेंद्र सिंह फाउंडेशन, सहयोग क्रीड़ा मंडल गोटेगांव एवं मोनू भैया मित्र मंडल',
          'इसी दिन प्रातः 10:00 बजे से नई शासकीय अस्पताल गोटेगांव में एक दिवसीय फिजियोथेरेपी शिविर (डॉ. नसरिन खान साहू, डॉ. ओमनारायण साहू) एवं विशाल रक्तदान शिविर भी आयोजित है',
        ]
      : [
          'Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji, Cabinet Minister, Govt. of Madhya Pradesh',
          '16-Team Grand Championship — Winner: ₹2,00,000 Cash Prize & Trophy · Runner-Up: ₹1,00,000 Cash Prize & Trophy',
          'Inauguration: 28 December 2026 (Monday), 1:00 PM · Venue: Netaji Subhash Chandra Bose Mini Stadium, Gotegaon, Dist. Narsinghpur (M.P.)',
          'Mandatory Rule: All players must arrive in proper sports kit',
          'Contacts: 8770863566, 8103707790, 9131976900 · Organizers: Mani Nagendra Singh Foundation, Sahyog Kreeda Mandal Gotegaon & Monu Bhaiya Mitra Mandal',
          'Jointly on the same day from 10:00 AM at New Govt. Hospital Gotegaon: One-day Physiotherapy Camp (Dr. Nasreen Khan Sahu, Dr. Omnarayan Sahu) & Mega Blood Donation Camp',
        ];

  const tennisCricketShareText =
    '🏏 विशाल टेनिस बॉल क्रिकेट टूर्नामेंट — आप सभी का हार्दिक स्वागत है! 🏏\n\nकीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) की जन्म जयंती के अवसर पर\n*16 टीमों का महा मुकाबला*\n\n⭐ मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन\n🏆 विजेता: ₹2,00,000/- नगद पुरस्कार एवं ट्रॉफी\n🥈 उपविजेता: ₹1,00,000/- नगद पुरस्कार एवं ट्रॉफी\n\n🗓️ शुभारंभ: 28 दिसंबर 2026 (सोमवार), दोपहर 1:00 बजे\n📍 स्थान: नेताजी सुभाषचन्द्र बोस मिनी स्टेडियम, गोटेगांव, जिला नरसिंहपुर (म.प्र.)\n👕 नोट: सभी खिलाड़ियों को किट में आना अनिवार्य है\n📞 संपर्क: 8770863566, 8103707790, 9131976900\n\nआयोजक: मणिनागेंद्र सिंह फाउंडेशन, सहयोग क्रीड़ा मंडल गोटेगांव एवं मोनू भैया मित्र मंडल\n#मोनूभैया_जन्मजयंती #मणिनागेंद्रसिंहफाउंडेशन';

  const triggerShare = async (
    key: 'monu-bhaiya-jayanti' | 'kavi-sammelan' | 'blood-physio' | 'tennis-cricket'
  ) => {
    setShareBusyKey(key);
    try {
      const payload =
        key === 'monu-bhaiya-jayanti'
          ? {
              title: 'मोनू भैया जन्म जयंती समारोह — 28 दिसंबर 2026',
              text: monuJayantiShareText,
              imageUrl: MONU_JAYANTI_SCHEDULE_POSTER,
              fileName: 'monu-bhaiya-jayanti-28-dec-2026.jpg',
              pageHash: 'monu-bhaiya-jayanti',
            }
          : key === 'kavi-sammelan'
          ? {
              title: 'विराट कवि सम्मेलन — अटल जी 102वीं जयंती (25 दिसंबर 2026)',
              text: kaviShareText,
              imageUrl: '/assets/kavi-sammelan/kavi-10.jpg',
              fileName: 'kavi-sammelan-25-dec-2026.jpg',
              pageHash: 'kavi-sammelan',
            }
          : key === 'blood-physio'
            ? {
                title: 'मोनू भैया जन्मजयंती — रक्तदान एवं फिजियोथेरेपी शिविर',
                text: bloodPhysioShareText,
                imageUrl: BLOOD_PHYSIO_POSTER,
                fileName: 'monu-bhaiya-blood-donation-28-dec-2026.jpg',
                pageHash: 'blood-physio',
              }
            : {
                title: 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट — 28 दिसंबर 2026',
                text: tennisCricketShareText,
                imageUrl: TENNIS_CRICKET_POSTER,
                fileName: 'monu-bhaiya-cricket-28-dec-2026.jpg',
                pageHash: 'tennis-cricket',
              };
      const result = await shareEventWithImage(payload);
      if (result === 'fallback') {
        setShareNotice(
          lang === 'hi'
            ? 'पोस्टर डाउनलोड हो गया है — खुले हुए WhatsApp में अटैच करके भेज दें।'
            : 'Poster downloaded — attach it inside the opened WhatsApp chat.'
        );
        window.setTimeout(() => setShareNotice(''), 5500);
      }
    } finally {
      setShareBusyKey(null);
    }
  };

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

          {/* MONU BHAIYA JANM JAYANTI SEWA SAPTAH (22–28 DECEMBER 2026) */}
          <div
            id="monu-bhaiya-sewa-saptah"
            className="mt-8 scroll-mt-24 rounded-2xl border-2 border-[#FFB300]/60 bg-gradient-to-br from-[#FFFBEB] via-[#FFFDF9] to-[#FEF2F2]/70 p-4 sm:p-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E65100]/20">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#B91C1C]">
                  <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'मोनू भैया की पावन स्मृति · 22 से 28 दिसंबर 2026'
                      : 'In Sacred Memory of Monu Bhaiya · 22–28 December 2026'}
                  </span>
                </p>
                <h3
                  className={`mt-1 text-xl sm:text-2xl font-extrabold text-[#1A237E] tracking-tight ${
                    lang === 'hi' ? 'font-devanagari' : ''
                  }`}
                >
                  {lang === 'hi'
                    ? 'मोनू भैया जन्मजयंती सेवा सप्ताह'
                    : 'Monu Bhaiya Janm Jayanti Sewa Saptah'}
                </h3>
              </div>
              <span className="inline-flex items-center self-start sm:self-auto px-3 py-1 rounded-full bg-[#1A237E] text-[#FFE082] text-xs font-bold whitespace-nowrap">
                {lang === 'hi' ? '28 दिसंबर · संपूर्ण कार्यक्रम रूपरेखा' : '28 Dec · Full Schedule & Sewa Events'}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* FEATURED FULL-DAY SCHEDULE CARD: 28 DEC 2026 MONU BHAIYA BIRTH ANNIVERSARY */}
              <article className="lg:col-span-2 bg-gradient-to-br from-[#FFFBEB] via-white to-[#FEF2F2] border-2 border-[#FFB300] ring-1 ring-[#E65100]/25 shadow-[0_10px_28px_-12px_rgba(185,28,28,0.28)] rounded-xl overflow-hidden transition-all duration-150 hover:border-[#E65100]">
                <div className="h-2 w-full bg-gradient-to-r from-[#1A237E] via-[#E65100] to-[#FFB300]" />
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        photos: [
                          {
                            src: MONU_JAYANTI_SCHEDULE_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) जन्म जयंती समारोह — 28 दिसंबर 2026 संपूर्ण कार्यक्रम'
                                : 'Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya) Birth Anniversary — 28 Dec 2026 Full Schedule',
                            subCaption:
                              lang === 'hi'
                                ? 'मुख्य अतिथि: माननीय श्री प्रहलाद सिंह पटेल जी, कैबिनेट मंत्री, मध्यप्रदेश शासन'
                                : 'Chief Guest: Hon’ble Shri Prahlad Singh Patel Ji, Cabinet Minister, Govt. of M.P.',
                            downloadName: 'monu-bhaiya-jayanti-28-dec-2026.jpg',
                          },
                          {
                            src: BLOOD_PHYSIO_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'मोनू भैया जन्मजयंती — रक्तदान एवं निःशुल्क फिजियोथेरेपी शिविर पोस्टर'
                                : 'Blood Donation & Free Physiotherapy Camp Poster',
                            downloadName: 'monu-bhaiya-blood-donation-28-dec-2026.jpg',
                          },
                          {
                            src: TENNIS_CRICKET_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट पोस्टर (दोपहर 1:00 बजे शुभारंभ)'
                                : 'Grand Tennis Ball Cricket Tournament Poster (1:00 PM Inauguration)',
                            downloadName: 'monu-bhaiya-cricket-28-dec-2026.jpg',
                          },
                        ],
                        index: 0,
                      })
                    }
                    className="lg:col-span-5 block w-full bg-[#FFFDF5] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#FFB300]/35 cursor-zoom-in flex items-center justify-center p-2"
                    aria-label={lang === 'hi' ? 'निमंत्रण पत्र बड़ा देखें' : 'Enlarge invitation poster'}
                  >
                    <img
                      src={MONU_JAYANTI_SCHEDULE_POSTER}
                      alt={
                        lang === 'hi'
                          ? 'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) जन्म जयंती समारोह — 28 दिसंबर 2026 कार्यक्रम रूपरेखा'
                          : 'Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya) Birth Anniversary — 28 Dec 2026 Schedule Poster'
                      }
                      className="w-full max-h-[520px] object-contain rounded-md hover:scale-[1.01] transition-transform duration-200"
                    />
                  </button>

                  <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span className="inline-flex items-center gap-1 font-extrabold tracking-wider text-[#B91C1C]">
                          <HeartHandshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {lang === 'hi' ? 'सादर आमंत्रण · 28 दिसंबर 2026 (सोमवार)' : 'OFFICIAL SCHEDULE · 28 DEC 2026 (MON)'}
                        </span>
                      </div>

                      <h3
                        className={`mt-2 text-xl sm:text-2xl font-extrabold text-[#1A237E] leading-snug ${
                          lang === 'hi' ? 'font-devanagari' : ''
                        }`}
                      >
                        {lang === 'hi'
                          ? 'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) जन्म जयंती समारोह'
                          : 'Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya) Birth Anniversary'}
                      </h3>

                      <p
                        className={`mt-2 text-xs sm:text-sm text-stone-700 leading-relaxed ${
                          lang === 'hi' ? 'font-devanagari' : ''
                        }`}
                      >
                        {lang === 'hi'
                          ? 'स्नेह, सेवा और संस्कारों के प्रतीक, जन-जन के लाडले मोनू भैया की जन्म जयंती के पावन अवसर पर मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में श्रद्धांजलि एवं सेवा के निम्नलिखित कार्यक्रम आयोजित किए जा रहे हैं।'
                          : 'On the sacred birth anniversary of Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya), Mani Nagendra Singh Foundation is organizing the following tribute and service programs on 28 December 2026.'}
                      </p>

                      <ul
                        className={`mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs ${
                          lang === 'hi' ? 'font-devanagari' : ''
                        }`}
                      >
                        {monuJayantiDaySchedule.map((slot) => (
                          <li
                            key={slot.time}
                            className="rounded-lg bg-white border border-[#FFB300]/55 px-3 py-2.5 shadow-2xs"
                          >
                            <p className="font-extrabold text-[#B91C1C] tabular-nums inline-flex items-center gap-1">
                              <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                              <span>{slot.time}</span>
                            </p>
                            <p className="mt-0.5 font-bold text-[#1A237E] text-sm leading-snug">
                              {slot.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-stone-600 leading-snug">
                              {slot.detail}
                            </p>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-3 text-xs font-semibold text-[#1A237E]">
                        {lang === 'hi'
                          ? 'आपकी उपस्थिति ही मोनू भैया के प्रति सच्ची श्रद्धांजलि होगी। #मोनूभैया_जन्मजयंती #मणिनागेंद्रसिंहफाउंडेशन'
                          : 'Your gracious presence will be the truest tribute to Monu Bhaiya. #MonuBhaiya_JanmJayanti'}
                      </p>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveModal('monu-bhaiya-jayanti')}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                      >
                        <CalendarDays className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'पूरा संदेश व निमंत्रण' : 'Full Message & Invite'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setBloodRegOpen(true)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                      >
                        <Droplets className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'रक्तदान रजिस्ट्रेशन' : 'Donate Blood'}</span>
                      </button>
                      <button
                        type="button"
                        disabled={shareBusyKey === 'monu-bhaiya-jayanti'}
                        onClick={() => void triggerShare('monu-bhaiya-jayanti')}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {shareBusyKey === 'monu-bhaiya-jayanti'
                            ? lang === 'hi'
                              ? 'तैयार हो रहा...'
                              : 'Preparing...'
                            : lang === 'hi'
                              ? 'पोस्टर सहित शेयर'
                              : 'Share w/ Image'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>

              {/* EVENT 1: MONU BHAIYA JANMJAYANTI BLOOD DONATION & FREE PHYSIOTHERAPY CAMP - 28 DEC 2026 */}
            <article className="lg:col-span-2 bg-gradient-to-br from-[#FEF2F2] via-white to-[#FFF7ED] border-2 border-[#DC2626]/35 ring-1 ring-[#DC2626]/15 shadow-[0_8px_24px_-12px_rgba(185,28,28,0.25)] rounded-xl overflow-hidden transition-all duration-150 hover:border-[#B91C1C]">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#B91C1C] via-[#E65100] to-[#1A237E]" />
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <button
                  type="button"
                  onClick={() => setActiveModal('blood-physio')}
                  className="lg:col-span-5 block w-full bg-[#FFF5F5] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#DC2626]/20 cursor-pointer flex items-center justify-center"
                >
                  <img
                    src={BLOOD_PHYSIO_POSTER}
                    alt={
                      lang === 'hi'
                        ? 'मोनू भैया जन्मजयंती — रक्तदान एवं निःशुल्क फिजियोथेरेपी परामर्श शिविर, 28 दिसंबर 2026'
                        : 'Monu Bhaiya Birth Anniversary — Blood Donation & Free Physiotherapy Camp, 28 December 2026'
                    }
                    className="w-full h-full max-h-[360px] object-contain hover:scale-[1.02] transition-transform duration-200"
                  />
                </button>

                <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold tracking-wider text-[#B91C1C]">
                        <HeartHandshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {lang === 'hi' ? 'पुण्य स्मृति · 28 दिसंबर 2026' : 'TRIBUTE CAMP · 28 DEC 2026'}
                      </span>
                      <span aria-hidden="true" className="text-stone-400">·</span>
                      <span className="inline-flex items-center gap-1 text-stone-600 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-[#1A237E]" aria-hidden="true" />
                        {lang === 'hi' ? 'सुबह 10:00 बजे से' : '10:00 AM onwards'}
                      </span>
                    </div>

                    <h3
                      className={`mt-2 text-xl sm:text-2xl font-bold text-[#1A237E] leading-snug ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {lang === 'hi'
                        ? 'मोनू भैया जन्मजयंती — रक्तदान एवं निःशुल्क फिजियोथेरेपी शिविर'
                        : 'Monu Bhaiya Birth Anniversary — Blood Donation & Free Physiotherapy Camp'}
                    </h3>

                    <p
                      className={`mt-1.5 text-xs font-semibold text-[#991B1B] flex items-center gap-1.5 ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'hi'
                          ? 'शासकीय सामुदायिक स्वास्थ्य केंद्र (शासकीय अस्पताल), गोटेगांव, जिला नरसिंहपुर'
                          : 'Govt. Community Health Center (Govt. Hospital), Gotegaon, Narsinghpur'}
                      </span>
                    </p>

                    <p
                      className={`mt-2.5 text-sm text-stone-700 leading-relaxed ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {lang === 'hi'
                        ? '“जीवन का असली मतलब दूसरों के काम आना है।” — आपका एक यूनिट खून किसी की जिंदगी बचा सकता है। मोनू भैया मित्र मंडल एवं ओम फिजियोथेरेपी क्लिनिक के सहयोग से आयोजित।'
                        : '“The true meaning of life is to serve others.” One unit of blood can save a life. Held in collaboration with Monu Bhaiya Mitra Mandal & Om Physiotherapy Clinic, Gotegaon.'}
                    </p>

                    <p className="mt-2 text-xs font-semibold text-[#B91C1C]">
                      {lang === 'hi'
                        ? 'Miss U भैया... आप हमेशा हमारे दिलों में रहोगे ❤️🕊️'
                        : 'Miss U Bhaiya... Always in our hearts ❤️🕊️'}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setBloodRegOpen(true)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                    >
                      <Droplets className="w-4 h-4" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'रक्तदान हेतु रजिस्ट्रेशन करें' : 'Register to Donate Blood'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModal('blood-physio')}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#1A237E] bg-white hover:bg-stone-50 border border-stone-300 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <CalendarDays className="w-4 h-4" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'पोस्टर व पूरा संदेश' : 'Poster & Tribute'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={shareBusyKey === 'blood-physio'}
                      onClick={() => void triggerShare('blood-physio')}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {shareBusyKey === 'blood-physio'
                          ? lang === 'hi'
                            ? 'तैयार हो रहा...'
                            : 'Preparing...'
                          : lang === 'hi'
                            ? 'पोस्टर सहित शेयर'
                            : 'Share w/ Image'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* EVENT 3: GRAND TENNIS BALL CRICKET TOURNAMENT - 28 DEC 2026 */}
            <article className="lg:col-span-2 bg-gradient-to-br from-[#F0FDF4] via-white to-[#FFFBEB] border-2 border-[#15803D]/40 ring-1 ring-[#FFB300]/25 shadow-[0_8px_24px_-12px_rgba(21,128,61,0.28)] rounded-xl overflow-hidden transition-all duration-150 hover:border-[#15803D]">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#15803D] via-[#FFB300] to-[#1A237E]" />
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <button
                  type="button"
                  onClick={() => setActiveModal('tennis-cricket')}
                  className="lg:col-span-5 block w-full bg-[#0F3D2E] relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#15803D]/25 cursor-pointer flex items-center justify-center"
                >
                  <img
                    src={TENNIS_CRICKET_POSTER}
                    alt={
                      lang === 'hi'
                        ? 'मोनू भैया जन्मजयंती — विशाल टेनिस बॉल क्रिकेट टूर्नामेंट, 28 दिसंबर 2026, गोटेगांव'
                        : 'Monu Bhaiya Birth Anniversary — Grand Tennis Ball Cricket Tournament, 28 Dec 2026, Gotegaon'
                    }
                    className="w-full h-full max-h-[340px] object-contain hover:scale-[1.02] transition-transform duration-200"
                  />
                </button>

                <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold tracking-wider text-[#15803D]">
                        <Trophy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {lang === 'hi'
                          ? 'विशाल क्रिकेट महामुकाबला · 28 दिसंबर 2026'
                          : 'MEGA CRICKET TOURNAMENT · 28 DEC 2026'}
                      </span>
                      <span aria-hidden="true" className="text-stone-400">·</span>
                      <span className="inline-flex items-center gap-1 text-stone-600 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-[#1A237E]" aria-hidden="true" />
                        {lang === 'hi' ? 'दोपहर 1:00 बजे से (शुभारंभ)' : '1:00 PM onwards'}
                      </span>
                    </div>

                    <h3
                      className={`mt-2 text-xl sm:text-2xl font-extrabold text-[#1A237E] leading-snug ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {lang === 'hi'
                        ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट (16 टीमों का महा मुकाबला)'
                        : 'Grand Tennis Ball Cricket Tournament (16-Team Championship)'}
                    </h3>

                    <p
                      className={`mt-1.5 text-xs font-semibold text-[#166534] flex items-center gap-1.5 ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'hi'
                          ? 'नेताजी सुभाषचन्द्र बोस मिनी स्टेडियम, गोटेगांव, जिला नरसिंहपुर (म.प्र.)'
                          : 'Netaji Subhash Chandra Bose Mini Stadium, Gotegaon, Dist. Narsinghpur (M.P.)'}
                      </span>
                    </p>

                    <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="rounded-lg bg-[#FFFBEB] border border-[#FFB300]/60 px-3.5 py-2.5">
                        <p className="text-[11px] font-bold text-[#9A3412]">
                          {lang === 'hi' ? '🏆 विजेता पुरस्कार' : '🏆 Winner Prize'}
                        </p>
                        <p className="text-base sm:text-lg font-extrabold text-[#1A237E] tabular-nums">
                          {lang === 'hi' ? '₹2,00,000/- व ट्रॉफी' : '₹2,00,000/- & Trophy'}
                        </p>
                      </div>
                      <div className="rounded-lg bg-[#EEF2FF] border border-[#1A237E]/25 px-3.5 py-2.5">
                        <p className="text-[11px] font-bold text-[#1A237E]">
                          {lang === 'hi' ? '🥈 उपविजेता पुरस्कार' : '🥈 Runner-Up Prize'}
                        </p>
                        <p className="text-base sm:text-lg font-extrabold text-[#1A237E] tabular-nums">
                          {lang === 'hi' ? '₹1,00,000/- व ट्रॉफी' : '₹1,00,000/- & Trophy'}
                        </p>
                      </div>
                    </div>

                    <p
                      className={`mt-3 text-sm text-stone-700 leading-relaxed ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {lang === 'hi'
                        ? 'कीर्तिशेष मणिनागेंद्र सिंह जी पटेल (मोनू भैया) की जन्म जयंती के अवसर पर आयोजित इस विशाल टूर्नामेंट में आप सभी का हार्दिक स्वागत है। सभी खिलाड़ियों को किट में आना अनिवार्य है।'
                        : 'A warm welcome to all at this grand tournament marking the birth anniversary of Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya). Proper sports kit is mandatory for all players.'}
                    </p>

                    <p className="mt-2 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-stone-700">
                      <span className="inline-flex items-center gap-1 text-[#15803D]">
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        {lang === 'hi' ? 'संपर्क सूत्र:' : 'Contacts:'}
                      </span>
                      <a href="tel:+918770863566" className="font-mono hover:text-[#1A237E] underline decoration-stone-300">8770863566</a>
                      <span className="text-stone-400">·</span>
                      <a href="tel:+918103707790" className="font-mono hover:text-[#1A237E] underline decoration-stone-300">8103707790</a>
                      <span className="text-stone-400">·</span>
                      <a href="tel:+919131976900" className="font-mono hover:text-[#1A237E] underline decoration-stone-300">9131976900</a>
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveModal('tennis-cricket')}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-md transition-colors cursor-pointer whitespace-nowrap shadow-xs"
                    >
                      <Trophy className="w-4 h-4" aria-hidden="true" />
                      <span>{lang === 'hi' ? 'पोस्टर व पूरा विवरण देखें' : 'View Poster & Details'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={shareBusyKey === 'tennis-cricket'}
                      onClick={() => void triggerShare('tennis-cricket')}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {shareBusyKey === 'tennis-cricket'
                          ? lang === 'hi'
                            ? 'तैयार हो रहा...'
                            : 'Preparing...'
                          : lang === 'hi'
                            ? 'पोस्टर सहित शेयर'
                            : 'Share w/ Image'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
            </div>
          </div>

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
                  ) : activeModal === 'tennis-cricket' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModal(null);
                        onVolunteerForEvent(
                          lang === 'hi'
                            ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट (28 दिसंबर 2026, गोटेगांव)'
                            : 'Grand Tennis Ball Cricket Tournament (28 Dec 2026, Gotegaon)'
                        );
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-md cursor-pointer"
                    >
                      <Trophy className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'टीम / स्वयंसेवक संपर्क' : 'Team / Event Inquiry'}
                      </span>
                    </button>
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
                  ) : activeModal === 'tennis-cricket' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModal(null);
                        onVolunteerForEvent(
                          lang === 'hi'
                            ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट (28 दिसंबर 2026, गोटेगांव)'
                            : 'Grand Tennis Ball Cricket Tournament (28 Dec 2026, Gotegaon)'
                        );
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-md cursor-pointer"
                    >
                      <Trophy className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'टीम / स्वयंसेवक संपर्क' : 'Team / Event Inquiry'}
                      </span>
                    </button>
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
                    ? '12 खेल प्रतियोगिताएं, फोटो गैलरी, लाइव फैन पोल एवं आयोजन शेड्यूल देखें।'
                    : 'Explore all 12 tournaments, HD photo gallery, live fan poll, and match schedules.'}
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

      {/* MODAL: KAVI SAMMELAN / BLOOD-PHYSIO / PRO KABADDI / HOCKEY */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="highlight-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-white rounded-xl border border-stone-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 sticky top-0 bg-white z-10">
              <span
                className={`text-xs font-bold tracking-wider ${
                  activeModal === 'blood-physio'
                    ? 'text-[#B91C1C]'
                    : activeModal === 'tennis-cricket'
                      ? 'text-[#15803D]'
                      : activeModal === 'hockey'
                        ? 'text-[#2E7D32]'
                        : 'text-[#E65100]'
                }`}
              >
                {activeModal === 'monu-bhaiya-jayanti'
                  ? lang === 'hi'
                    ? 'मोनू भैया जन्म जयंती समारोह · 28 दिसंबर 2026 (सोमवार)'
                    : 'MONU BHAIYA JAYANTI · 28 Dec 2026 (Monday)'
                  : activeModal === 'kavi-sammelan'
                  ? lang === 'hi'
                    ? 'संपन्न कार्यक्रम · 25 दिसंबर 2026 (अटल जी जन्म जयंती)'
                    : 'COMPLETED · 25 Dec 2026 (Atal Jayanti)'
                  : activeModal === 'blood-physio'
                    ? lang === 'hi'
                      ? 'मोनू भैया की जन्मजयंती · 28 दिसंबर 2026, सुबह 10:00 बजे'
                      : 'MEMORIAL CAMP · 28 Dec 2026, 10:00 AM'
                    : activeModal === 'tennis-cricket'
                      ? lang === 'hi'
                        ? 'मोनू भैया की जन्मजयंती · 28 दिसंबर 2026, सुबह 11:00 बजे'
                        : 'MEGA TOURNAMENT · 28 Dec 2026, 11:00 AM'
                      : activeModal === 'kabaddi'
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
              {activeModal === 'kavi-sammelan' && (() => {
                const liveEmbedSrc = buildLiveEmbedUrl(KAVI_SAMMELAN_LIVE_VIDEO_URL);
                if (liveEmbedSrc) {
                  return (
                    <div className="mb-5 rounded-xl overflow-hidden border-2 border-[#2E7D32] bg-black shadow-lg">
                      <div className="px-4 py-2 bg-[#1B5E20] text-white flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold tracking-wider">
                        <span className="inline-flex items-center gap-2">
                          <PlayCircle className="w-4 h-4 text-[#FFE082]" aria-hidden="true" />
                          {lang === 'hi'
                            ? 'संपन्न कार्यक्रम · रिकॉर्डिंग देखें (25 दिसंबर 2026)'
                            : 'COMPLETED · WATCH REPLAY (25 DEC 2026)'}
                        </span>
                        <button
                          type="button"
                          disabled={shareBusyKey === 'kavi-sammelan'}
                          onClick={() => void triggerShare('kavi-sammelan')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-60 text-[11px] font-bold text-white cursor-pointer"
                        >
                          <Share2 className="w-3 h-3" aria-hidden="true" />
                          <span>
                            {shareBusyKey === 'kavi-sammelan'
                              ? lang === 'hi'
                                ? 'तैयार...'
                                : 'Sharing...'
                              : lang === 'hi'
                                ? 'शेयर करें'
                                : 'Share'}
                          </span>
                        </button>
                      </div>
                      <div className="aspect-video w-full bg-black">
                        <iframe
                          src={liveEmbedSrc}
                          title={
                            lang === 'hi'
                              ? 'कवि सम्मेलन रिकॉर्डिंग'
                              : 'Kavi Sammelan Recorded Replay'
                          }
                          className="w-full h-full border-0"
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  );
                }

                return (
                  <div className="mb-5 rounded-xl overflow-hidden border-2 border-[#DC2626]/60 bg-stone-950 shadow-lg">
                    <div className="px-4 py-2.5 bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#E65100] text-white flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold tracking-wide">
                      <span className="inline-flex items-center gap-2">
                        <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#FFE082] animate-pulse" aria-hidden="true" />
                        {lang === 'hi'
                          ? 'लाइव प्रसारण · शीघ्र प्रारंभ होने वाला है'
                          : 'LIVE STREAM · STARTING SHORTLY'}
                      </span>
                      <span className="text-[#FFE082]">
                        {lang === 'hi' ? 'अटल पथ, नरसिंहपुर' : 'Atal Path, Narsinghpur'}
                      </span>
                    </div>
                    <div className="relative bg-stone-950">
                      <img
                        src={KAVI_SAMMELAN_POSTER}
                        alt={
                          lang === 'hi'
                            ? 'कवि सम्मेलन प्रारंभ होने वाला है — पोस्टर'
                            : 'Kavi Sammelan Starting Shortly — Poster'
                        }
                        className="w-full max-h-[55vh] object-contain mx-auto opacity-95"
                      />
                    </div>
                    <div className="px-5 py-4 bg-gradient-to-r from-[#1A237E] to-[#111859] text-center text-white space-y-3">
                      <div>
                        <p className="text-base sm:text-lg font-extrabold text-[#FFE082] font-devanagari">
                          {lang === 'hi'
                            ? 'कवि सम्मेलन प्रारंभ होने वाला है...'
                            : 'Kavi Sammelan is about to begin...'}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-white/90 font-devanagari">
                          {lang === 'hi'
                            ? 'थोड़ी ही देर में सीधा प्रसारण इसी वेबसाइट पर शुरू होगा। कृपया प्रतीक्षा करें!'
                            : 'The live broadcast will start right here on this website shortly. Please stay tuned!'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                        <button
                          type="button"
                          disabled={shareBusyKey === 'kavi-sammelan'}
                          onClick={() => void triggerShare('kavi-sammelan')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-xs font-bold text-white cursor-pointer transition-colors disabled:opacity-60"
                        >
                          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {shareBusyKey === 'kavi-sammelan'
                              ? lang === 'hi'
                                ? 'तैयार हो रहा...'
                                : 'Preparing...'
                              : lang === 'hi'
                                ? 'पोस्टर व लाइव लिंक शेयर करें'
                                : 'Share Poster & Live Link'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {activeModal === 'kavi-sammelan' && (
                <div className="mb-5 space-y-4">
                  <div className="rounded-xl border border-[#FFB300]/50 bg-gradient-to-br from-[#FFFBEB] via-white to-[#FFF7ED] p-4 sm:p-5 space-y-2.5">
                    <p className="text-xs font-extrabold tracking-wide text-[#B91C1C]">
                      {lang === 'hi'
                        ? 'आधिकारिक कार्यक्रम रिपोर्ट · 25 दिसंबर 2026 (102वीं जयंती)'
                        : 'Official Event Summary · 25 December 2026 (102nd Birth Anniversary)'}
                    </p>
                    <p
                      className={`text-sm text-stone-800 leading-relaxed ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {lang === 'hi'
                        ? 'श्रद्धेय भारत रत्न एवं पूर्व प्रधानमंत्री स्व. श्री अटल बिहारी वाजपेयी जी की 102वीं जयंती के अवसर पर 25 दिसंबर 2026 की रात्रि में अटल पथ, नरसिंहपुर में मणिनागेंद्र सिंह फाउंडेशन द्वारा आयोजित विराट कवि सम्मेलन में पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल शामिल हुए।'
                        : 'On 25 December 2026, marking the 102nd Birth Anniversary of Bharat Ratna and former Prime Minister Late Shri Atal Bihari Vajpayee Ji, Former Minister of State Hon’ble Shri Jalam Singh Ji Patel attended the Virat Kavi Sammelan organized by Mani Nagendra Singh Foundation at Atal Path, Narsinghpur.'}
                    </p>
                    <p
                      className={`text-sm text-stone-800 leading-relaxed ${
                        lang === 'hi' ? 'font-devanagari' : ''
                      }`}
                    >
                      {lang === 'hi'
                        ? 'इस अवसर पर उन्होंने कवियों का शॉल एवं स्मृति-चिह्न से सम्मान कर उनकी ओजस्वी एवं भावपूर्ण काव्य प्रस्तुतियों का आनंद लिया। साहित्य, संस्कृति और राष्ट्रभावना से ओतप्रोत यह आयोजन अत्यंत आनंददायी एवं प्रेरणादायी रहा।'
                        : 'He honored the invited poets with shawls and mementos and enjoyed their stirring poetic recitals. Steeped in literature, culture, and patriotism, the gathering was deeply joyful and inspiring.'}
                    </p>
                    <p className="text-xs font-semibold text-[#1A237E]">
                      #अटल_बिहारी_वाजपेयी #मणिनागेंद्र_सिंह_फाउंडेशन
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600">
                        {lang === 'hi'
                          ? `कवि सम्मेलन फोटो गैलरी (${KAVI_SAMMELAN_GALLERY.length} HD फ़ोटो)`
                          : `Kavi Sammelan Photo Gallery (${KAVI_SAMMELAN_GALLERY.length} HD Photos)`}
                      </h4>
                      <span className="text-[11px] text-stone-500">
                        {lang === 'hi' ? 'बड़ा देखने हेतु क्लिक करें' : 'Click any photo to enlarge'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {KAVI_SAMMELAN_GALLERY.map((photo, idx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => openKaviLightbox(idx)}
                          className="group relative aspect-[16/10] rounded-lg overflow-hidden border border-stone-200 bg-stone-100 hover:border-[#E65100] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                        >
                          <img
                            src={photo.src}
                            alt={lang === 'hi' ? photo.captionHi : photo.captionEn}
                            loading="lazy"
                            className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-200"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div
                className={`rounded-lg overflow-hidden border border-stone-200 mb-5 ${
                  activeModal === 'monu-bhaiya-jayanti' ||
                  activeModal === 'kavi-sammelan' ||
                  activeModal === 'blood-physio' ||
                  activeModal === 'tennis-cricket'
                    ? 'bg-stone-950/5'
                    : 'aspect-[16/9] bg-stone-100'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (activeModal === 'monu-bhaiya-jayanti') {
                      setLightboxState({
                        photos: [
                          {
                            src: MONU_JAYANTI_SCHEDULE_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'मोनू भैया जन्म जयंती समारोह — 28 दिसंबर 2026 संपूर्ण कार्यक्रम'
                                : 'Monu Bhaiya Birth Anniversary — 28 Dec 2026 Full Schedule',
                            downloadName: 'monu-bhaiya-jayanti-28-dec-2026.jpg',
                          },
                          {
                            src: BLOOD_PHYSIO_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'रक्तदान एवं निःशुल्क फिजियोथेरेपी शिविर पोस्टर'
                                : 'Blood Donation & Free Physiotherapy Camp Poster',
                            downloadName: 'monu-bhaiya-blood-donation-28-dec-2026.jpg',
                          },
                          {
                            src: TENNIS_CRICKET_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट पोस्टर'
                                : 'Grand Tennis Ball Cricket Tournament Poster',
                            downloadName: 'monu-bhaiya-cricket-28-dec-2026.jpg',
                          },
                        ],
                        index: 0,
                      });
                    } else if (activeModal === 'kavi-sammelan') {
                      openKaviLightbox(KAVI_SAMMELAN_GALLERY.length);
                    } else if (activeModal === 'blood-physio') {
                      setLightboxState({
                        photos: [
                          {
                            src: BLOOD_PHYSIO_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'मोनू भैया जन्मजयंती — रक्तदान एवं निःशुल्क फिजियोथेरेपी शिविर पोस्टर'
                                : 'Monu Bhaiya Birth Anniversary — Blood Donation & Free Physiotherapy Camp Poster',
                            subCaption:
                              lang === 'hi'
                                ? '28 दिसंबर 2026 · शासकीय अस्पताल, गोटेगांव'
                                : '28 Dec 2026 · Govt. Hospital, Gotegaon',
                            downloadName: 'monu-bhaiya-blood-donation-28-dec-2026.jpg',
                          },
                          {
                            src: TENNIS_CRICKET_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट पोस्टर (मोनू भैया जन्मजयंती)'
                                : 'Grand Tennis Ball Cricket Tournament Poster (Monu Bhaiya Birth Anniversary)',
                            subCaption:
                              lang === 'hi'
                                ? '28 दिसंबर 2026 · मिनी स्टेडियम, गोटेगांव'
                                : '28 Dec 2026 · Mini Stadium, Gotegaon',
                            downloadName: 'monu-bhaiya-cricket-28-dec-2026.jpg',
                          },
                        ],
                        index: 0,
                      });
                    } else if (activeModal === 'tennis-cricket') {
                      setLightboxState({
                        photos: [
                          {
                            src: TENNIS_CRICKET_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट पोस्टर (मोनू भैया जन्मजयंती)'
                                : 'Grand Tennis Ball Cricket Tournament Poster (Monu Bhaiya Birth Anniversary)',
                            subCaption:
                              lang === 'hi'
                                ? '28 दिसंबर 2026 · मिनी स्टेडियम, गोटेगांव'
                                : '28 Dec 2026 · Mini Stadium, Gotegaon',
                            downloadName: 'monu-bhaiya-cricket-28-dec-2026.jpg',
                          },
                          {
                            src: BLOOD_PHYSIO_POSTER,
                            caption:
                              lang === 'hi'
                                ? 'मोनू भैया जन्मजयंती — रक्तदान एवं निःशुल्क फिजियोथेरेपी शिविर पोस्टर'
                                : 'Monu Bhaiya Birth Anniversary — Blood Donation & Free Physiotherapy Camp Poster',
                            subCaption:
                              lang === 'hi'
                                ? '28 दिसंबर 2026 · शासकीय अस्पताल, गोटेगांव'
                                : '28 Dec 2026 · Govt. Hospital, Gotegaon',
                            downloadName: 'monu-bhaiya-blood-donation-28-dec-2026.jpg',
                          },
                        ],
                        index: 0,
                      });
                    } else if (activeModal === 'kabaddi') {
                      setLightboxState({
                        photos: [
                          {
                            src: FOUNDATION_IMAGES.proKabaddi,
                            caption:
                              lang === 'hi'
                                ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट (20 से 23 जनवरी)'
                                : 'National Pro Kabaddi Tournament (20th – 23rd January)',
                            downloadName: 'pro-kabaddi-gotegaon.jpg',
                          },
                        ],
                        index: 0,
                      });
                    } else {
                      setLightboxState({
                        photos: [
                          {
                            src: '/assets/aistudio/928941235_1636054541182953_7488205408113983101_n_3a1da2bb.jpg',
                            caption:
                              lang === 'hi'
                                ? 'विधायक कप राज्य स्तरीय हॉकी प्रतियोगिता'
                                : 'Vidhayak Cup State Level Hockey Tournament',
                            downloadName: 'state-hockey-narsinghpur.jpg',
                          },
                        ],
                        index: 0,
                      });
                    }
                  }}
                  aria-label={lang === 'hi' ? 'फ़ोटो बड़ा देखने हेतु क्लिक करें' : 'Click to enlarge photo'}
                  className="block w-full h-full cursor-zoom-in"
                >
                  <img
                    src={
                      activeModal === 'monu-bhaiya-jayanti'
                        ? MONU_JAYANTI_SCHEDULE_POSTER
                        : activeModal === 'kavi-sammelan'
                          ? ATAL_JAYANTI_POSTER
                          : activeModal === 'blood-physio'
                            ? BLOOD_PHYSIO_POSTER
                            : activeModal === 'tennis-cricket'
                              ? TENNIS_CRICKET_POSTER
                              : activeModal === 'kabaddi'
                                ? FOUNDATION_IMAGES.proKabaddi
                                : '/assets/aistudio/928941235_1636054541182953_7488205408113983101_n_3a1da2bb.jpg'
                    }
                    alt={
                      activeModal === 'monu-bhaiya-jayanti'
                        ? lang === 'hi'
                          ? 'मोनू भैया जन्म जयंती समारोह — 28 दिसंबर 2026 निमंत्रण पत्र'
                          : 'Monu Bhaiya Birth Anniversary — 28 Dec 2026 Invitation Poster'
                        : activeModal === 'kavi-sammelan'
                          ? lang === 'hi'
                            ? 'श्रद्धेय अटल बिहारी वाजपेयी जी जन्म जयंती समारोह पोस्टर'
                            : 'Atal Bihari Vajpayee Ji Birth Anniversary Schedule Poster'
                          : activeModal === 'blood-physio'
                            ? lang === 'hi'
                              ? 'मोनू भैया जन्मजयंती रक्तदान एवं निःशुल्क फिजियोथेरेपी शिविर पोस्टर'
                              : 'Monu Bhaiya Blood Donation & Free Physiotherapy Camp Poster'
                            : activeModal === 'tennis-cricket'
                              ? lang === 'hi'
                                ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट पोस्टर'
                                : 'Grand Tennis Ball Cricket Tournament Poster'
                              : activeModal === 'kabaddi'
                                ? lang === 'hi'
                                  ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट'
                                  : 'National Pro Kabaddi Tournament'
                                : lang === 'hi'
                                  ? 'विधायक कप राज्य स्तरीय हॉकी प्रतियोगिता'
                                  : 'Vidhayak Cup State Level Hockey Tournament'
                    }
                    referrerPolicy="no-referrer"
                    className={
                      activeModal === 'monu-bhaiya-jayanti' ||
                      activeModal === 'kavi-sammelan' ||
                      activeModal === 'blood-physio' ||
                      activeModal === 'tennis-cricket'
                        ? 'w-full max-h-[65vh] object-contain mx-auto'
                        : 'w-full h-full object-cover object-top'
                    }
                  />
                </button>
              </div>

              {activeModal === 'kavi-sammelan' &&
                Boolean(buildLiveEmbedUrl(KAVI_SAMMELAN_LIVE_VIDEO_URL)) && (
                <div className="rounded-lg overflow-hidden border border-stone-200 mb-5 bg-stone-950/5">
                  <button
                    type="button"
                    onClick={() => openKaviLightbox(KAVI_SAMMELAN_GALLERY.length + 1)}
                    aria-label={lang === 'hi' ? 'पोस्टर बड़ा देखें' : 'Enlarge poster'}
                    className="block w-full cursor-zoom-in"
                  >
                    <img
                      src={KAVI_SAMMELAN_POSTER}
                      alt={
                        lang === 'hi'
                          ? 'अखिल भारतीय विराट कवि सम्मेलन — आमंत्रित कविगण पोस्टर'
                          : 'Akhil Bhartiya Virat Kavi Sammelan — Invited Poets Poster'
                      }
                      className="w-full max-h-[55vh] object-contain mx-auto"
                    />
                  </button>
                </div>
              )}

              <h3
                id="highlight-modal-title"
                className={`text-xl font-bold text-[#1A237E] ${
                  lang === 'hi' ? 'font-devanagari' : ''
                }`}
              >
                {activeModal === 'monu-bhaiya-jayanti'
                  ? lang === 'hi'
                    ? 'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) जन्म जयंती समारोह'
                    : 'Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya) Birth Anniversary'
                  : activeModal === 'kavi-sammelan'
                    ? lang === 'hi'
                      ? 'भारत रत्न अटल बिहारी वाजपेयी जी की जन्म जयंती: विभिन्न लोकार्पण एवं कवि सम्मेलन'
                      : 'Atal Bihari Vajpayee Ji Birth Anniversary: Inaugurations & Grand Kavi Sammelan'
                    : activeModal === 'blood-physio'
                      ? lang === 'hi'
                        ? '🙏 मोनू भैया की यादें - जन्मजयंती पर शत-शत नमन 🙏'
                        : 'Monu Bhaiya Birth Anniversary — Blood Donation & Free Physiotherapy Camp'
                      : activeModal === 'tennis-cricket'
                        ? lang === 'hi'
                          ? '🏏 विशाल टेनिस बॉल क्रिकेट टूर्नामेंट (मोनू भैया जन्मजयंती)'
                          : 'Grand Tennis Ball Cricket Tournament (Monu Bhaiya Birth Anniversary)'
                        : activeModal === 'kabaddi'
                          ? lang === 'hi'
                            ? 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट (20 से 23 जनवरी)'
                            : 'National Pro Kabaddi Tournament (20th – 23rd January)'
                          : lang === 'hi'
                            ? 'विधायक कप राज्य स्तरीय हॉकी प्रतियोगिता'
                            : 'Vidhayak Cup State Level Hockey Tournament'}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-stone-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E65100]" aria-hidden="true" />
                  <span>
                    {activeModal === 'monu-bhaiya-jayanti'
                      ? lang === 'hi'
                        ? 'गोटेगांव, जिला नरसिंहपुर (म.प्र.)'
                        : 'Gotegaon, Dist. Narsinghpur (M.P.)'
                      : activeModal === 'kavi-sammelan'
                        ? lang === 'hi'
                          ? 'अटल पथ, नरसिंहपुर (म.प्र.)'
                          : 'Atal Path, Narsinghpur (M.P.)'
                        : activeModal === 'blood-physio'
                          ? lang === 'hi'
                            ? 'शासकीय सामुदायिक स्वास्थ्य केंद्र (शासकीय अस्पताल), गोटेगांव, जिला नरसिंहपुर'
                            : 'Govt. Community Health Center (Govt. Hospital), Gotegaon, Dist. Narsinghpur'
                          : activeModal === 'tennis-cricket'
                            ? lang === 'hi'
                              ? 'नेताजी सुभाषचन्द्र बोस मिनी स्टेडियम, गोटेगांव, जिला नरसिंहपुर (म.प्र.)'
                              : 'Netaji Subhash Chandra Bose Mini Stadium, Gotegaon, Dist. Narsinghpur (M.P.)'
                            : activeModal === 'kabaddi'
                              ? lang === 'hi'
                                ? 'सहयोग क्रीड़ा मंडल, गोटेगांव (जिला नरसिंहपुर)'
                                : 'Sahyog Kreeda Mandal, Gotegaon (Dist. Narsinghpur)'
                              : lang === 'hi'
                                ? 'जिला मुख्यालय, नरसिंहपुर, मध्य प्रदेश'
                                : 'District HQ, Narsinghpur, Madhya Pradesh'}
                  </span>
                </span>
                {(activeModal === 'monu-bhaiya-jayanti' ||
                  activeModal === 'kavi-sammelan' ||
                  activeModal === 'blood-physio' ||
                  activeModal === 'tennis-cricket') && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1A237E]" aria-hidden="true" />
                    <span>
                      {activeModal === 'monu-bhaiya-jayanti'
                        ? lang === 'hi'
                          ? '28 दिसम्बर 2026 (सोमवार) · प्रातः 9:00 से दोपहर 1:00 बजे तक'
                          : '28 December 2026 (Monday) · 9:00 AM – 1:00 PM'
                        : activeModal === 'kavi-sammelan'
                          ? lang === 'hi'
                            ? '25 दिसम्बर 2026 (शुक्रवार) · दोपहर 3:00 से सायं 7:00 बजे तक'
                            : '25 December 2026 (Friday) · 3:00 PM – 7:00 PM onwards'
                          : activeModal === 'blood-physio'
                            ? lang === 'hi'
                              ? '28 दिसम्बर 2026 (सोमवार) · सुबह 10:00 बजे से'
                              : '28 December 2026 (Monday) · 10:00 AM onwards'
                            : lang === 'hi'
                              ? '28 दिसम्बर 2026 (सोमवार) · दोपहर 1:00 बजे से'
                              : '28 December 2026 (Monday) · 1:00 PM onwards'}
                    </span>
                  </span>
                )}
              </div>

              {activeModal === 'monu-bhaiya-jayanti' ? (
                <div className="mt-4 space-y-2.5 text-sm text-stone-700 leading-relaxed font-devanagari">
                  {lang === 'hi' ? (
                    <>
                      <p className="font-semibold text-[#B91C1C]">
                        स्नेह, सेवा और संस्कारों के प्रतीक, जन-जन के लाडले मोनू भैया की जन्म जयंती पर सादर नमन।
                      </p>
                      <p>
                        कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) की जन्म जयंती के पावन अवसर पर दिनांक{' '}
                        <strong>28 दिसंबर 2026 (सोमवार)</strong> को मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में
                        श्रद्धांजलि एवं सेवा के विभिन्न कार्यक्रम आयोजित किए जा रहे हैं।
                      </p>
                      <p>
                        आइए, मोनू भैया की पावन स्मृतियों को नमन करते हुए उनके स्नेह, सेवा और आदर्शों को अपने
                        जीवन में आत्मसात करें तथा सेवा के इस पुनीत संकल्प में सहभागी बनें।
                      </p>
                      <p className="font-bold text-[#1A237E]">
                        आपकी उपस्थिति ही मोनू भैया के प्रति सच्ची श्रद्धांजलि होगी। #मोनूभैया_जन्मजयंती #मणिनागेंद्रसिंहफाउंडेशन
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-[#B91C1C]">
                        Heartfelt tribute on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya).
                      </p>
                      <p>
                        On <strong>28 December 2026 (Monday)</strong>, Mani Nagendra Singh Foundation is
                        organizing tribute and selfless service programs across Gotegaon, graced by
                        Chief Guest <strong>Hon’ble Shri Prahlad Singh Patel Ji</strong> (Cabinet Minister,
                        Govt. of Madhya Pradesh).
                      </p>
                      <p className="font-bold text-[#1A237E]">
                        Your gracious presence will be the truest tribute to Monu Bhaiya.
                      </p>
                    </>
                  )}

                  <div className="mt-4 pt-4 border-t border-stone-200 space-y-3">
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-2">
                      {lang === 'hi' ? (
                        <>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                            स्मृति स्थल श्रद्धांजलि अपडेट · 28 दिसंबर 2026
                          </p>
                          <p>
                            दिनांक <strong>28 दिसंबर 2026</strong> को कीर्तिशेष{' '}
                            <strong>श्री मणिनागेंद्र सिंह जी पटेल ('मोनू भैया')</strong> की जन्म जयंती के
                            पावन अवसर पर स्मृति स्थल पर श्रद्धांजलि कार्यक्रम सम्पन्न हुआ। कार्यक्रम में{' '}
                            <strong>इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन)</strong>, परिवारजन एवं
                            गणमान्यजनों ने पुष्पांजलि अर्पित कर भावपूर्ण नमन किया।
                          </p>
                          <p>
                            मोनू भैया की स्मृतियाँ, उनका स्नेह और जनमानस के हृदय में बसा उनका स्थान सदैव
                            अमर रहेगा। भावपूर्ण श्रद्धांजलि एवं शत्-शत् नमन।
                          </p>
                          <p className="font-bold text-[#1A237E] text-xs">
                            #मोनूभैया_अमररहें #जन्मजयंती_श्रद्धांजलि
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                            Smriti Sthal Tribute Update · 28 Dec 2026
                          </p>
                          <p>
                            On <strong>28 December 2026</strong>, a heartfelt tribute program was held at
                            the Smriti Sthal on the birth anniversary of{' '}
                            <strong>Shri Mani Nagendra Singh Ji Patel ('Monu Bhaiya')</strong>.{' '}
                            <strong>Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation)</strong>,
                            family members, and dignitaries offered floral tributes in solemn remembrance.
                          </p>
                          <p>
                            Monu Bhaiya’s memories, affection, and place in the hearts of the people will
                            remain immortal forever.
                          </p>
                        </>
                      )}
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-600">
                          {lang === 'hi'
                            ? `स्मृति स्थल श्रद्धांजलि गैलरी (${JAYANTI_TRIBUTE_GALLERY.length} फ़ोटो)`
                            : `Smriti Sthal Tribute Gallery (${JAYANTI_TRIBUTE_GALLERY.length} Photos)`}
                        </h4>
                        <span className="text-[11px] text-stone-500">
                          {lang === 'hi' ? 'बड़ा देखने हेतु क्लिक करें' : 'Click any photo to enlarge'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {JAYANTI_TRIBUTE_GALLERY.map((photo, idx) => (
                          <button
                            key={photo.src}
                            type="button"
                            onClick={() => openJayantiLightbox(idx)}
                            className="group relative aspect-[16/10] rounded-lg overflow-hidden border border-stone-200 bg-stone-100 hover:border-[#B91C1C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]"
                          >
                            <img
                              src={photo.src}
                              alt={lang === 'hi' ? photo.captionHi : photo.captionEn}
                              loading="lazy"
                              className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-200"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : activeModal === 'blood-physio' ? (
                <div className="mt-4 space-y-2.5 text-sm text-stone-700 leading-relaxed font-devanagari">
                  {lang === 'hi' ? (
                    <>
                      <p>
                        हमारे प्यारे मोनू भैया की जन्मजयंती 28 दिसंबर में है। भैया आज हमारे बीच नहीं हैं,
                        लेकिन उनकी यादें, उनका प्यार और सबकी मदद करने वाला स्वभाव आज भी हमारे दिलों में जिंदा है।
                      </p>
                      <blockquote className="pl-3.5 border-l-3 border-[#B91C1C] italic font-semibold text-[#991B1B]">
                        भैया हमेशा कहते थे — “जीवन का असली मतलब दूसरों के काम आना है।”
                      </blockquote>
                      <p>
                        इसीलिए उनकी पुण्य स्मृति में हम सब मिलकर <strong>रक्तदान शिविर</strong> और{' '}
                        <strong>निःशुल्क फिजियोथेरेपी परामर्श शिविर</strong> का आयोजन कर रहे हैं। आपका
                        एक यूनिट खून किसी की जिंदगी बचा सकता है। आइए, भैया की याद को एक अच्छे काम से अमर बनाएं।
                      </p>
                      <p>
                        आप सभी से हाथ जोड़कर निवेदन है, इस पुण्य कार्य में बढ़-चढ़कर सहयोग करें और भैया को सच्ची श्रद्धांजलि दें।
                      </p>
                      <p className="font-bold text-[#B91C1C]">
                        Miss U भैया... आप हमेशा हमारे दिलों में रहोगे ❤️🕊️
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        On the birth anniversary of our beloved Monu Bhaiya (28 December), his memories,
                        affection, and spirit of selfless service continue to live in our hearts.
                      </p>
                      <blockquote className="pl-3.5 border-l-3 border-[#B91C1C] italic font-semibold text-[#991B1B]">
                        He always said — “The true meaning of life is to be of service to others.”
                      </blockquote>
                      <p>
                        In his sacred memory, we are organizing a <strong>Blood Donation Camp</strong> and{' '}
                        <strong>Free Physiotherapy Consultation Camp</strong> in collaboration with Om
                        Physiotherapy Clinic, Gotegaon and Monu Bhaiya Mitra Mandal. One unit of your
                        blood can save a life. Please join us in paying a heartfelt tribute through service.
                      </p>
                      <p className="font-bold text-[#B91C1C]">
                        Miss U Bhaiya... Always in our hearts ❤️🕊️
                      </p>
                    </>
                  )}
                </div>
              ) : (
                <p className="mt-4 text-sm text-stone-700 leading-relaxed">
                  {activeModal === 'kavi-sammelan'
                    ? lang === 'hi'
                      ? 'दिनांक 25 दिसंबर 2026 को भारत रत्न, पूर्व प्रधानमंत्री स्व. श्री अटल बिहारी वाजपेयी जी की जन्म जयंती के अवसर पर नरसिंहपुर में विभिन्न विकास कार्यों के लोकार्पण एवं मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में भव्य कवि सम्मेलन सफलतापूर्वक संपन्न हुआ। कार्यक्रम की संपूर्ण रिकॉर्डिंग ऊपर उपलब्ध है।'
                      : 'On 25 December 2026, marking the birth anniversary of Bharat Ratna, former Prime Minister Late Shri Atal Bihari Vajpayee Ji, various development inaugurals and a Grand Kavi Sammelan under Mani Nagendra Singh Foundation successfully concluded in Narsinghpur. The complete replay is available above.'
                    : activeModal === 'tennis-cricket'
                      ? lang === 'hi'
                        ? 'कीर्तिशेष मणिनागेंद्र सिंह जी पटेल (मोनू भैया) की जन्म जयंती के अवसर पर नेताजी सुभाषचन्द्र बोस मिनी स्टेडियम, गोटेगांव में 16 टीमों का विशाल टेनिस बॉल क्रिकेट टूर्नामेंट आयोजित किया जा रहा है। आप सभी का हार्दिक स्वागत है!'
                        : 'A grand 16-team Tennis Ball Cricket Tournament is being organized at Netaji Subhash Chandra Bose Mini Stadium, Gotegaon marking the birth anniversary of Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya). Everyone is warmly invited!'
                      : activeModal === 'kabaddi'
                        ? lang === 'hi'
                          ? 'सहयोग क्रीड़ा मंडल, गोटेगांव द्वारा आयोजित। देशभर की शीर्ष टीमों और प्रो कबड्डी के स्टार खिलाड़ियों का रोमांचक महामुकाबला।'
                          : 'Organized by Sahyog Kreeda Mandal, Gotegaon. Witness thrilling action as Pro Kabaddi star players and top teams from across India compete on one grand stage.'
                        : lang === 'hi'
                          ? 'नरसिंहपुर में खेल भावना और क्षेत्रीय प्रतिभा का भव्य उत्सव, जिसमें प्रदेश की प्रमुख हॉकी टीमों और खेल प्रेमियों ने उत्साहपूर्वक भाग लिया।'
                          : 'A grand celebration of sportsmanship and regional talent, bringing together premier hockey teams and enthusiastic spectators in Narsinghpur.'}
                </p>
              )}

              {activeModal === 'kavi-sammelan' && (
                <div className="mt-5 pt-5 border-t border-stone-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    {lang === 'hi' ? 'कार्यक्रम की रूपरेखा (25 दिसंबर 2026)' : 'Program Schedule (25 December 2026)'}
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                    {atalDaySchedule.map((slot) => (
                      <li
                        key={slot.time}
                        className="rounded-lg bg-[#FFFBEB] border border-[#FFB300]/50 px-3.5 py-2.5"
                      >
                        <p className="text-xs font-extrabold text-[#B91C1C] tabular-nums">
                          {slot.time}
                        </p>
                        <p className="font-bold text-[#1A237E] leading-snug">{slot.title}</p>
                        <p className="text-xs text-stone-600 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#E65100] shrink-0" aria-hidden="true" />
                          <span>{slot.venue}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 pt-5 border-t border-stone-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {activeModal === 'monu-bhaiya-jayanti'
                    ? lang === 'hi'
                      ? 'कार्यक्रम विवरण (28 दिसंबर 2026, सोमवार)'
                      : 'Program Schedule (28 December 2026, Monday)'
                    : activeModal === 'kavi-sammelan'
                      ? lang === 'hi'
                        ? 'आमंत्रित कविगण (सायं 7:00 बजे से)'
                        : 'Invited Poets (7:00 PM onwards)'
                      : activeModal === 'blood-physio'
                        ? lang === 'hi'
                          ? 'शिविर विवरण एवं सहयोग'
                          : 'Camp Details & Collaboration'
                        : activeModal === 'tennis-cricket'
                          ? lang === 'hi'
                            ? 'पुरस्कार, नियम, संपर्क व सह-आयोजन'
                            : 'Prizes, Rules, Contacts & Joint Camps'
                          : activeModal === 'kabaddi'
                            ? lang === 'hi'
                              ? 'प्रस्तावित कार्यक्रम रूपरेखा'
                              : 'Tournament Schedule Overview'
                            : lang === 'hi'
                              ? 'प्रतियोगिता की प्रमुख झलकियाँ'
                              : 'Key Tournament Highlights'}
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-800">
                  {(activeModal === 'monu-bhaiya-jayanti'
                    ? monuJayantiHighlights
                    : activeModal === 'kavi-sammelan'
                      ? kaviPoets
                      : activeModal === 'blood-physio'
                        ? bloodPhysioHighlights
                        : activeModal === 'tennis-cricket'
                          ? tennisCricketHighlights
                          : activeModal === 'kabaddi'
                            ? kabaddiSchedule
                            : hockeyHighlights
                  ).map((point, idx) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#E65100] mt-0.5 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                {(activeModal === 'monu-bhaiya-jayanti' ||
                  activeModal === 'kavi-sammelan' ||
                  activeModal === 'blood-physio' ||
                  activeModal === 'tennis-cricket') ? (
                  <button
                    type="button"
                    disabled={shareBusyKey === activeModal}
                    onClick={() => void triggerShare(activeModal)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#166534] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Share2 className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {shareBusyKey === activeModal
                        ? lang === 'hi'
                          ? 'तैयार हो रहा...'
                          : 'Preparing...'
                        : lang === 'hi'
                          ? 'पोस्टर सहित व्हाट्सएप शेयर'
                          : 'Share Image on WhatsApp'}
                    </span>
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-md cursor-pointer"
                  >
                    {lang === 'hi' ? 'बंद करें' : 'Close'}
                  </button>
                  {activeModal === 'hockey' ? (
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
                  ) : activeModal === 'monu-bhaiya-jayanti' || activeModal === 'blood-physio' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModal(null);
                        setBloodRegOpen(true);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-md cursor-pointer"
                    >
                      <Droplets className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'रक्तदान हेतु रजिस्ट्रेशन करें' : 'Register to Donate Blood'}
                      </span>
                    </button>
                  ) : activeModal === 'tennis-cricket' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModal(null);
                        onVolunteerForEvent(
                          lang === 'hi'
                            ? 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट (28 दिसंबर 2026, गोटेगांव)'
                            : 'Grand Tennis Ball Cricket Tournament (28 Dec 2026, Gotegaon)'
                        );
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-md cursor-pointer"
                    >
                      <Trophy className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'टीम / स्वयंसेवक संपर्क' : 'Team / Event Inquiry'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        const title =
                          activeModal === 'kavi-sammelan'
                            ? lang === 'hi'
                              ? 'अखिल भारतीय विराट कवि सम्मेलन (25 दिसंबर 2026, अटल पथ नरसिंहपुर)'
                              : 'Akhil Bhartiya Virat Kavi Sammelan (25 Dec 2026, Atal Path Narsinghpur)'
                            : lang === 'hi'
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
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <PhotoLightbox
        photos={lightboxState?.photos ?? []}
        index={lightboxState?.index ?? null}
        lang={lang}
        onChangeIndex={(next) =>
          setLightboxState((prev) => (prev ? { ...prev, index: next } : null))
        }
        onClose={() => setLightboxState(null)}
      />

      <BloodDonationModal
        isOpen={bloodRegOpen}
        lang={lang}
        onClose={() => setBloodRegOpen(false)}
      />

      {shareNotice && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[70] max-w-md w-[92vw] px-4 py-3 rounded-xl bg-[#1A237E] text-white text-xs sm:text-sm font-semibold shadow-xl text-center border border-[#FFB300]/50"
        >
          {shareNotice}
        </div>
      )}
    </>
  );
}
