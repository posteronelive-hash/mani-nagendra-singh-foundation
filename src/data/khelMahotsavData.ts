import { FOUNDATION_IMAGES, ORGANIZATION_INFO } from './foundationData.ts';

export type TournamentStatus = 'completed' | 'ongoing' | 'upcoming';

export type ModalDetailType =
  | 'winners'
  | 'gallery'
  | 'results'
  | 'schedule'
  | 'scoreboard'
  | 'fixture'
  | 'players'
  | 'rules'
  | 'rounds'
  | 'details'
  | 'timetable';

export interface TournamentAction {
  labelHi: string;
  labelEn: string;
  modalType: ModalDetailType;
  variant: 'primary' | 'secondary';
}

export interface KhelTournament {
  id: string;
  serialNo: number;
  titleHi: string;
  titleEn: string;
  dateHi: string;
  dateEn: string;
  levelHi: string;
  levelEn: string;
  participationHi: string;
  participationEn: string;
  venueHi: string;
  venueEn: string;
  /** Optional ISO calendar date (YYYY-MM-DD, IST) when this tournament starts; marks it 'ongoing' between startDate and endDate */
  startDate?: string;
  /** ISO calendar date (YYYY-MM-DD, IST) when this tournament concludes */
  endDate: string;
  /** Hour in 24h IST (0-23) on endDate after which it auto-moves to completed (default 18 = 6 PM) */
  endHourIst?: number;
  status: TournamentStatus;
  actions: TournamentAction[];
  modalHeadingHi: string;
  modalHeadingEn: string;
  modalIntroHi: string;
  modalIntroEn: string;
  highlightsHi: string[];
  highlightsEn: string[];
  tableHeadersHi?: string[];
  tableHeadersEn?: string[];
  tableRowsHi?: string[][];
  tableRowsEn?: string[][];
}

export interface FanPollOption {
  id: string;
  labelHi: string;
  labelEn: string;
  subtitleHi: string;
  subtitleEn: string;
  initialVotes: number;
}

export interface KhelGalleryPhoto {
  id: string;
  src: string;
  category?: 'dangal' | 'khokho' | 'table-tennis' | 'badminton' | 'hockey' | 'khel';
  isPortrait?: boolean;
  titleHi: string;
  titleEn: string;
  eventHi: string;
  eventEn: string;
  dateHi: string;
  dateEn: string;
}

export const DANGAL_OFFICIAL_POST = {
  taglineHi: 'पारंपरिक कुश्ती संस्कृति · 87 जोड़े पहलवानों का महादंगल',
  taglineEn: 'Traditional Wrestling Heritage · 87 Wrestler Bouts',
  headlineHi: 'विशाल ईनामी दंगल — शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर',
  headlineEn: 'Vishal Inami Dangal — Shivaji Ground (Church Ground), Narsinghpur',
  dateHi: '7 दिसंबर 2026',
  dateEn: '7 December 2026',
  openerHi: '“अरे, भेड़ की हाहाकार के बदले शेर की एक दहाड़ है, प्यारे दंगल-दंगल...”',
  openerEn: '“Instead of a timid clamor, one lion’s roar echoes across the arena — Dangal!”',
  elderQuoteHi:
    '“बुजुर्ग आज भी कहते हैं कि पहलवान केवल शरीर से बलवान नहीं होता, वह संस्कार और मर्यादा का भी धनी होता है।”',
  elderQuoteEn:
    '“Our elders rightly say that a true wrestler is not strong in body alone, but rich in values, discipline, and dignity.”',
  paragraphsHi: [
    'एक समय था, जब गाँव की चौपालों और मेलों की शान दंगल हुआ करते थे। शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर में मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में नरसिंह खेल महोत्सव 2026 के अंतर्गत आयोजित विशाल ईनामी दंगल में देश के विभिन्न शहरों से पधारे पहलवानों का उत्साहवर्धन किया गया।',
    'इस भव्य दंगल में मथुरा, जबलपुर, कटनी, बालाघाट, सिवनी, दिल्ली, सीहोर सहित देश के अनेक शहरों से आए पहलवानों ने अपनी कुश्ती कला एवं दमखम का शानदार प्रदर्शन किया। प्रतियोगिता में कुल 87 जोड़े पहलवानों के बीच रोमांचक मुकाबले संपन्न हुए।',
    'समापन अवसर पर विजेता एवं उपविजेता पहलवानों को शील्ड, मेडल एवं ट्रॉफी प्रदान कर हार्दिक बधाई व शुभकामनाएं दी गईं। साथ ही इस वर्ष की भाँति अब प्रतिवर्ष मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में विशाल ईनामी दंगल आयोजित करने का संकल्प लिया गया, ताकि हमारी पारंपरिक कुश्ती संस्कृति और अखाड़ों की गौरवशाली परंपरा निरंतर आगे बढ़ती रहे।',
  ],
  paragraphsEn: [
    'There was a time when traditional Dangals were the pride of village chaupals and regional fairs. Under Narasingh Khel Mahotsav 2026 organized by Mani Nagendra Singh Foundation at Shivaji Ground (Church Ground), Narsinghpur, wrestlers from cities across India received enthusiastic applause and encouragement.',
    'Grapplers arriving from Mathura, Jabalpur, Katni, Balaghat, Seoni, Delhi, Sehore, and beyond showcased extraordinary traditional mat technique and strength across 87 thrilling wrestler bouts (pairs).',
    'Winning and runner-up wrestlers were honored with official shields, medals, ceremonial mace (Gada), and championship trophies. Mani Nagendra Singh Foundation also resolved to organize this Grand Prize Dangal every year going forward so India’s glorious akhada and wrestling heritage continues to thrive.',
  ],
  hashtags: '#नरसिंहखेलमहोत्सव2026 #मणिनागेंद्रसिंहफाउंडेशन #विशालईनामीदंगल',
} as const;

export const KHOKHO_OFFICIAL_POST = {
  taglineHi: 'विधायक कप खो-खो प्रतियोगिता 2026-27 · भव्य समापन झलकियाँ',
  taglineEn: 'Vidhayak Cup Kho-Kho Tournament 2026-27 · Grand Finale Highlights',
  headlineHi: 'जिला स्तरीय बालक एवं बालिका खो-खो प्रतियोगिता — यूनिटी क्लब, नरसिंहपुर',
  headlineEn: 'District Level Boys & Girls Kho-Kho Tournament — Unity Club, Narsinghpur',
  dateHi: '20 दिसंबर 2026',
  dateEn: '20 December 2026',
  openerHi: 'विधायक कप खो-खो प्रतियोगिता 2026-27 के भव्य समापन की कुछ झलकियां।',
  openerEn: 'Highlights from the grand finale of Vidhayak Cup Kho-Kho Tournament 2026-27.',
  introHi:
    'मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में आयोजित जिला स्तरीय खो-खो प्रतियोगिता का समापन उत्साह एवं खेल भावना के साथ संपन्न हुआ।',
  introEn:
    'The District Level Kho-Kho Tournament organized under the aegis of Mani Nagendra Singh Foundation concluded with great enthusiasm and true sportsmanship.',
  winnersHeadingHi: 'प्रतियोगिता के विजेता एवं उपविजेता दल :',
  winnersHeadingEn: 'Winners & Runners-Up Teams:',
  winnersHi: [
    'बालिका वर्ग विजेता – शिवाजी क्लब बरमान',
    'बालिका वर्ग उपविजेता – यूनिटी क्लब',
    'बालक वर्ग विजेता – सीनियर यूनिटी क्लब नरसिंहपुर',
    'बालक वर्ग उपविजेता – जूनियर यूनिटी क्लब नरसिंहपुर',
  ],
  winnersEn: [
    'Girls Division Winner – Shivaji Club Barman',
    'Girls Division Runner-Up – Unity Club',
    'Boys Division Winner – Senior Unity Club Narsinghpur',
    'Boys Division Runner-Up – Junior Unity Club Narsinghpur',
  ],
  closingHi:
    'आयोजन के समापन पर खिलाड़ियों के बीच जश्न और उत्साह का माहौल रहा। सभी विजेता एवं प्रतिभागी खिलाड़ियों को हार्दिक बधाई एवं उज्ज्वल भविष्य की शुभकामनाएं।',
  closingEn:
    'The closing ceremony witnessed celebration and excitement among all athletes. Heartfelt congratulations and best wishes for a bright future to all winners and participating players.',
  hashtags: '#नरसिंहखेलमहोत्सव2026 #मणिनागेंद्रसिंहफाउंडेशन #विधायककप #खोखोप्रतियोगिता',
} as const;

export const TABLE_TENNIS_OFFICIAL_POST = {
  taglineHi: 'विधायक कप टेबल टेनिस (सीजन 02) · भव्य समापन झलकियाँ',
  taglineEn: 'Vidhayak Cup Table Tennis (Season 02) · Grand Finale Highlights',
  headlineHi: 'राज्य स्तरीय टेबल टेनिस प्रतियोगिता (सीजन 02) — चर्च ग्राउंड न्यू इंडोर हॉल, नरसिंहपुर',
  headlineEn: 'State Open Table Tennis Tournament (Season 02) — Church Ground New Indoor Hall, Narsinghpur',
  dateHi: '20 दिसंबर 2026',
  dateEn: '20 December 2026',
  openerHi: 'विधायक कप टेबल टेनिस प्रतियोगिता का भव्य समापन सफलतापूर्वक संपन्न।',
  openerEn: 'Vidhayak Cup Table Tennis Tournament concluded successfully on 20 December 2026.',
  introHi:
    '20 दिसंबर 2026 को मणिनागेंद्र सिंह फाउंडेशन एवं सहयोग क्रीड़ा मंडल, गोटेगांव के संयुक्त तत्वावधान में चर्च ग्राउंड न्यू इंडोर हॉल, नरसिंहपुर में आयोजित टेबल टेनिस प्रतियोगिता सफलतापूर्वक संपन्न हुई। इस प्रतियोगिता में नरसिंहपुर, गाडरवारा, करेली, बरमान और गोटेगांव (सर्रा) की टीमों ने उत्साहपूर्वक भाग लिया और शानदार खेल का प्रदर्शन किया।',
  introEn:
    'Organized jointly by Mani Nagendra Singh Foundation and Sahyog Kreeda Mandal, Gotegaon at Church Ground New Indoor Hall, Narsinghpur on 20 December 2026, the Table Tennis Tournament concluded with great enthusiasm. Teams from Narsinghpur, Gadarwara, Kareli, Barman, and Gotegaon (Sarra) participated and showcased outstanding sportsmanship.',
  pendingNoteHi: 'विजेता एवं उपविजेता परिणाम की आधिकारिक सूची शीघ्र ही अपडेट की जाएगी।',
  pendingNoteEn: 'Official list of winners and runners-up will be updated shortly.',
  closingHi:
    'सभी विजेता, उपविजेता और प्रतिभागी खिलाड़ियों व टीमों को हार्दिक बधाई एवं उज्ज्वल भविष्य की शुभकामनाएँ!',
  closingEn:
    'Heartfelt congratulations and best wishes for a bright future to all winners, runners-up, and participating players and teams!',
  hashtags: '#नरसिंहखेलमहोत्सव2026 #मणिनागेंद्रसिंहफाउंडेशन #विधायककप #टेबलटेनिस',
} as const;

export const BADMINTON_OFFICIAL_POST = {
  taglineHi: 'विधायक कप संभाग स्तरीय बैडमिंटन प्रतियोगिता · मुख्य झलकियाँ',
  taglineEn: 'Vidhayak Cup Division Level Badminton · Official Highlights',
  headlineHi:
    'संभाग स्तरीय बैडमिंटन प्रतियोगिता — बैडमिंटन हॉल (खेल विभाग), शिवाजी क्रिकेट स्टेडियम, नरसिंहपुर',
  headlineEn:
    'Division Level Badminton Championship — Badminton Hall (Sports Dept.), Shivaji Cricket Stadium, Narsinghpur',
  dateHi: '25 दिसंबर 2026',
  dateEn: '25 December 2026',
  openerHi:
    'खेल प्रतिभाओं को प्रोत्साहन देना और युवाओं को खेलों के प्रति प्रेरित करना हमारी प्राथमिकता है।',
  openerEn:
    'Encouraging sporting talent and inspiring youth toward athletics is our priority.',
  introHi:
    '25 दिसंबर 2026 को शिवाजी क्रिकेट स्टेडियम, नरसिंहपुर बैडमिंटन हॉल (खेल विभाग) में मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में आयोजित विधायक कप संभाग स्तरीय बैडमिंटन प्रतियोगिता में पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल ने शामिल होकर प्रतिभागी खिलाड़ियों से परिचय प्राप्त किया एवं उनका उत्साहवर्धन किया।',
  introEn:
    'On 25 December 2026 at the Badminton Hall (Sports Dept.), Shivaji Cricket Stadium, Narsinghpur, Former Minister of State Hon’ble Shri Jalam Singh Ji Patel graced the Vidhayak Cup Division Level Badminton Championship organized under the aegis of Mani Nagendra Singh Foundation, introduced himself to the participating players, and encouraged them.',
  pendingNoteHi: 'विजेता एवं उपविजेता परिणाम की आधिकारिक सूची शीघ्र ही अपडेट की जाएगी।',
  pendingNoteEn: 'Official list of winners and runners-up will be updated shortly.',
  closingHi:
    'सभी प्रतिभागी खिलाड़ियों एवं सहयोगी संस्थाओं को हार्दिक शुभकामनाएँ एवं उज्ज्वल भविष्य की मंगलकामनाएँ!',
  closingEn:
    'Warm best wishes to all participating players and partner associations for a bright sporting future!',
  hashtags: '#विधायक_कप #खेल_प्रतिभा #नरसिंहखेलमहोत्सव2026 #मणिनागेंद्रसिंहफाउंडेशन',
} as const;

export interface LiveBroadcastSlot {
  id: string;
  matchHi: string;
  matchEn: string;
  scheduleHi: string;
  scheduleEn: string;
  channelStatusHi: string;
  channelStatusEn: string;
  youtubeUrl: string;
}

export const KHEL_VENUE_INFO = {
  titleHi: 'नरसिंह खेल महोत्सव 2026-27',
  titleEn: 'Narsingh Khel Mahotsav 2026-27',
  themeHi: 'युवाओं की शक्ति – नशामुक्ति',
  themeEn: 'Youth Power – Addiction-Free Society (Nasha Mukti)',
  subtitleHi:
    'मणिनागेंद्र सिंह फाउंडेशन (मुख्य कार्यालय: गोटेगांव, जिला नरसिंहपुर, म.प्र.) द्वारा “युवाओं की शक्ति – नशामुक्ति” अभियान के अंतर्गत जिला मुख्यालय नरसिंहपुर में आयोजित भव्य खेल महाकुंभ।',
  subtitleEn:
    'A grand district & state sports festival in Narsinghpur (M.P.) organized by Mani Nagendra Singh Foundation (Head Office: Gotegaon) under the “Youth Power – Addiction-Free Society” campaign.',
  venueStripHi: 'मुख्य थीम: युवाओं की शक्ति – नशामुक्ति · आयोजन स्थल: नरसिंहपुर (म.प्र.) | गोटेगांव',
  venueStripEn: 'Theme: Youth Power – Nasha Mukti · Venues: Narsinghpur (M.P.) | Gotegaon',
  stadiumNameHi: 'स्टेडियम ग्राउंड एवं मुख्य खेल परिसर, जिला मुख्यालय, नरसिंहपुर (म.प्र.)',
  stadiumNameEn: 'Stadium Ground & Main Sports Complex, District HQ, Narsinghpur (M.P.)',
  headOfficeHi: ORGANIZATION_INFO.addressHi,
  headOfficeEn: ORGANIZATION_INFO.address,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Stadium+Ground+Narsinghpur+Madhya+Pradesh',
  helplines: [
    {
      labelHi: 'मुख्य नियंत्रण कक्ष (गोटेगांव / नरसिंहपुर)',
      labelEn: 'Central Control Desk (Gotegaon / Narsinghpur)',
      phone: '+91 9425467999',
    },
    {
      labelHi: 'टीम पंजीकरण एवं आवास सहायता',
      labelEn: 'Team Registration & Accommodation Desk',
      phone: '+91 7723888999',
    },
    {
      labelHi: 'मीडिया, स्कोरबोर्ड व फोटो गैलरी हेल्पलाइन',
      labelEn: 'Media, Scoreboard & Photo Gallery Helpline',
      phone: '+91 8359807175',
    },
  ],
  youtubeChannelUrl: ORGANIZATION_INFO.facebookUrl,
} as const;

export const KHEL_TOURNAMENTS: KhelTournament[] = [
  // COMPLETED EVENTS (संपन्न हो चुके मुकाबले)
  {
    id: 'state-dangal',
    serialNo: 1,
    titleHi: 'विशाल ईनामी दंगल (नरसिंह खेल महोत्सव 2026)',
    titleEn: 'Grand Prize Wrestling — Vishal Inami Dangal 2026',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 December 2026',
    levelHi: 'राष्ट्रीय / अंतर-शहरी स्तर',
    levelEn: 'Inter-City / National Showcase',
    participationHi: 'कुल 87 जोड़े पहलवान (मथुरा, दिल्ली, जबलपुर, कटनी, बालाघाट, सिवनी, सीहोर)',
    participationEn: '87 Wrestler Bouts (Mathura, Delhi, Jabalpur, Katni, Balaghat, Seoni, Sehore)',
    venueHi: 'शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर (म.प्र.)',
    venueEn: 'Shivaji Ground (Church Ground), Narsinghpur (M.P.)',
    endDate: '2026-12-07',
    status: 'completed',
    actions: [
      { labelHi: 'संपूर्ण विवरण व पोस्ट', labelEn: 'Full Post & Details', modalType: 'winners', variant: 'primary' },
      { labelHi: 'फोटो गैलरी (14)', labelEn: 'Photo Gallery (14)', modalType: 'gallery', variant: 'secondary' },
    ],
    modalHeadingHi: 'विशाल ईनामी दंगल — शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर',
    modalHeadingEn: 'Vishal Inami Dangal — Shivaji Ground (Church Ground), Narsinghpur',
    modalIntroHi:
      '“अरे, भेड़ की हाहाकार के बदले शेर की एक दहाड़ है, प्यारे दंगल-दंगल...” — 7 दिसंबर 2026 को शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर में मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में नरसिंह खेल महोत्सव 2026 के अंतर्गत विशाल ईनामी दंगल सफलतापूर्वक संपन्न हुआ, जिसमें मथुरा, जबलपुर, कटनी, बालाघाट, सिवनी, दिल्ली और सीहोर सहित देश के विभिन्न शहरों से आए पहलवानों के बीच कुल 87 जोड़े रोमांचक मुकाबले हुए।',
    modalIntroEn:
      'Concluded on 7 December 2026 at Shivaji Ground (Church Ground), Narsinghpur under Narsingh Khel Mahotsav 2026. Wrestlers from Mathura, Jabalpur, Katni, Balaghat, Seoni, Delhi, and Sehore competed across 87 thrilling bouts before thousands of spectators.',
    highlightsHi: [
      'शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर में कुल 87 जोड़े पहलवानों के बीच रोमांचक कुश्ती मुकाबले संपन्न',
      'मथुरा, दिल्ली, जबलपुर, कटनी, बालाघाट, सिवनी एवं सीहोर सहित अनेक शहरों के पहलवानों की सहभागिता',
      'विजेता एवं उपविजेता पहलवानों को शील्ड, मेडल, गदा एवं भव्य ट्रॉफी प्रदान कर सम्मानित किया गया',
      'अब प्रतिवर्ष मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में विशाल ईनामी दंगल आयोजित करने का संकल्प (#नरसिंहखेलमहोत्सव2026)',
    ],
    highlightsEn: [
      '87 total wrestler pairs competed in traditional clay akhada bouts at Shivaji Ground (Church Ground)',
      'Representing akhadas from Mathura, Delhi, Jabalpur, Katni, Balaghat, Seoni, Sehore, and regional centers',
      'Champion and runner-up wrestlers honored with official shields, medals, ceremonial mace (Gada), and trophies',
      'Foundation announced annual continuation of the Grand Prize Dangal to preserve akhada wrestling culture',
    ],
    tableHeadersHi: ['आयोजन विवरण', 'मुख्य आँकड़े / तथ्य', 'प्रमुख शहर / सहभागिता', 'सम्मान एवं संकल्प'],
    tableHeadersEn: ['Event Detail', 'Verified Scale / Facts', 'Participating Cities', 'Awards & Pledge'],
    tableRowsHi: [
      ['मुख्य दंगल आयोजन', 'कुल 87 जोड़े पहलवान', 'मथुरा, दिल्ली, सीहोर', 'विशाल ईनामी दंगल 2026 ट्रॉफी'],
      ['आयोजन स्थल व तिथि', 'शिवाजी मैदान (चर्च ग्राउंड), 7 दिसम्बर 2026', 'जबलपुर, कटनी, बालाघाट, सिवनी', 'विजेता व उपविजेता शील्ड व मेडल'],
      ['वार्षिक परंपरा संकल्प', 'प्रतिवर्ष निरंतर आयोजन', 'नरसिंहपुर एवं देशभर के अखाड़े', 'पारंपरिक कुश्ती संस्कृति संवर्धन'],
    ],
    tableRowsEn: [
      ['Main Dangal Bouts', '87 Wrestler Pairs Total', 'Mathura, Delhi, Sehore', 'Vishal Inami Dangal 2026 Trophy'],
      ['Venue & Date', 'Shivaji Ground (Church Ground), 7 Dec 2026', 'Jabalpur, Katni, Balaghat, Seoni', 'Official Shields, Medals & Gada'],
      ['Annual Commitment', 'Confirmed Annual Tradition', 'Narsinghpur & National Akhadas', 'Preserving Traditional Akhada Heritage'],
    ],
  },
  {
    id: 'state-hockey',
    serialNo: 2,
    titleHi: 'राज्य स्तरीय हॉकी टूर्नामेंट',
    titleEn: 'State Level Hockey Tournament',
    dateHi: '9 से 13 दिसंबर 2026',
    dateEn: '9 – 13 December 2026',
    levelHi: 'राज्य स्तरीय',
    levelEn: 'State Level',
    participationHi: '8 महिला एवं 12 पुरुष टीमें',
    participationEn: '8 Women & 12 Men Teams',
    venueHi: 'स्टेडियम ग्राउंड, जिला मुख्यालय नरसिंहपुर',
    venueEn: 'Stadium Ground, District HQ Narsinghpur',
    endDate: '2026-12-13',
    status: 'completed',
    actions: [
      { labelHi: 'परिणाम एवं स्कोर', labelEn: 'Results & Scores', modalType: 'results', variant: 'primary' },
      { labelHi: 'फोटो गैलरी', labelEn: 'Photo Gallery', modalType: 'gallery', variant: 'secondary' },
    ],
    modalHeadingHi: 'राज्य स्तरीय हॉकी टूर्नामेंट — अंतिम परिणाम एवं स्कोरकार्ड',
    modalHeadingEn: 'State Level Hockey Tournament — Final Results & Scorecard',
    modalIntroHi:
      '9 से 13 दिसंबर 2026 तक आयोजित पांच दिवसीय राज्य स्तरीय हॉकी प्रतियोगिता में 8 महिला एवं 12 पुरुष टीमों ने शानदार खेल भावना का परिचय दिया।',
    modalIntroEn:
      'Held from 9 to 13 December 2026 at Narsinghpur Stadium Ground featuring 8 Women and 12 Men teams from across Madhya Pradesh.',
    highlightsHi: [
      'कुल 20 टीमों (8 महिला + 12 पुरुष) के बीच लीग एवं नॉकआउट मुकाबले संपन्न',
      'पुरुष एवं महिला दोनों वर्गों में सर्वश्रेष्ठ खिलाड़ी, सर्वश्रेष्ठ गोलकीपर व टॉप स्कोरर सम्मान',
      'सभी प्रतिभागी खिलाड़ी नीचे फोटो गैलरी से टूर्नामेंट की यादगार झलकियाँ देख व डाउनलोड कर सकते हैं',
    ],
    highlightsEn: [
      '20 total teams (8 Women + 12 Men) competed across 5 action-packed days',
      'Best Player, Best Goalkeeper, and Top Scorer awards presented in both divisions',
      'Participating athletes and spectators can browse and download tournament photos in the Photo Gallery below',
    ],
    tableHeadersHi: ['प्रतियोगिता वर्ग', 'टीम संख्या एवं स्वरूप', 'आयोजन स्थल व अवधि', 'प्रमुख सम्मान एवं परिणाम'],
    tableHeadersEn: ['Division', 'Teams & Format', 'Venue & Dates', 'Awards & Summary'],
    tableRowsHi: [
      ['पुरुष वर्ग (सीनियर)', '12 पुरुष टीमें (लीग एवं नॉकआउट)', 'स्टेडियम ग्राउंड, नरसिंहपुर · 9–13 दिसंबर', 'विजेता व उपविजेता ट्रॉफी + सर्वश्रेष्ठ खिलाड़ी व गोलकीपर'],
      ['महिला वर्ग (सीनियर)', '8 महिला टीमें (लीग एवं नॉकआउट)', 'स्टेडियम ग्राउंड, नरसिंहपुर · 9–13 दिसंबर', 'विजेता व उपविजेता ट्रॉफी + टॉप स्कोरर सम्मान'],
      ['खिलाड़ी एवं टीम गैलरी', 'सभी 20 प्रतिभागी टीमें एवं निर्णायक मंडल', 'नरसिंहपुर डिजिटल पोर्टल', 'आधिकारिक फोटो गैलरी उपलब्ध'],
    ],
    tableRowsEn: [
      ['Men Division (Senior)', '12 Men Teams (League & Knockout)', 'Stadium Ground, Narsinghpur · 9–13 Dec', 'Champion & Runner-Up Trophies + Best Player & Goalkeeper'],
      ['Women Division (Senior)', '8 Women Teams (League & Knockout)', 'Stadium Ground, Narsinghpur · 9–13 Dec', 'Champion & Runner-Up Trophies + Top Scorer Honor'],
      ['Participant Highlights', 'All 20 Competing Squads & Match Officials', 'Digital Media Hub', 'Official HD Photo Gallery Available'],
    ],
  },

  // UPCOMING EVENTS (आगामी महामुकाबले - Dec 2026 & Jan 2027)
  {
    id: 'district-khokho',
    serialNo: 3,
    titleHi: 'जिला स्तरीय बालक एवं बालिका खो-खो प्रतियोगिता (विधायक कप)',
    titleEn: 'District Level Boys & Girls Kho-Kho Tournament (Vidhayak Cup)',
    dateHi: '20 दिसंबर 2026 (संपन्न)',
    dateEn: '20 December 2026 (Completed)',
    levelHi: 'जिला स्तरीय (विधायक कप)',
    levelEn: 'District Level (Vidhayak Cup)',
    participationHi: 'बालक एवं बालिका वर्ग · विजेता: सीनियर यूनिटी क्लब / शिवाजी क्लब बरमान',
    participationEn: 'Boys & Girls · Winners: Senior Unity Club / Shivaji Club Barman',
    venueHi: 'असेंबली हॉल, यूनिटी क्लब (U-CLUB), नरसिंहपुर (म.प्र.)',
    venueEn: 'Assembly Hall, Unity Club (U-CLUB), Narsinghpur (M.P.)',
    endDate: '2026-12-20',
    endHourIst: 18,
    status: 'completed',
    actions: [
      { labelHi: 'विजेता व संपूर्ण विवरण', labelEn: 'Winners & Details', modalType: 'winners', variant: 'primary' },
      { labelHi: 'फोटो गैलरी (9)', labelEn: 'Photo Gallery (9)', modalType: 'gallery', variant: 'secondary' },
    ],
    modalHeadingHi: 'विधायक कप खो-खो प्रतियोगिता 2026-27 — विजेता एवं भव्य समापन',
    modalHeadingEn: 'Vidhayak Cup Kho-Kho Tournament 2026-27 — Winners & Grand Finale',
    modalIntroHi:
      'विधायक कप खो-खो प्रतियोगिता 2026-27 के भव्य समापन की कुछ झलकियां। मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में आयोजित जिला स्तरीय खो-खो प्रतियोगिता का समापन उत्साह एवं खेल भावना के साथ असेंबली हॉल, यूनिटी क्लब, नरसिंहपुर में संपन्न हुआ।',
    modalIntroEn:
      'Organized under the aegis of Mani Nagendra Singh Foundation at Assembly Hall, Unity Club, Narsinghpur on 20 December 2026, the District Level Boys & Girls Kho-Kho Tournament (Vidhayak Cup 2026-27) concluded with great enthusiasm and sportsmanship.',
    highlightsHi: [
      'बालिका वर्ग विजेता – शिवाजी क्लब बरमान | बालिका वर्ग उपविजेता – यूनिटी क्लब',
      'बालक वर्ग विजेता – सीनियर यूनिटी क्लब नरसिंहपुर | बालक वर्ग उपविजेता – जूनियर यूनिटी क्लब नरसिंहपुर',
      'आयोजन के समापन पर खिलाड़ियों के बीच जश्न और उत्साह का माहौल रहा तथा विजेता व उपविजेता दलों को ट्रॉफी व स्मृति-चिह्न से सम्मानित किया गया',
      'सभी विजेता एवं प्रतिभागी खिलाड़ियों को हार्दिक बधाई एवं उज्ज्वल भविष्य की शुभकामनाएं',
    ],
    highlightsEn: [
      'Girls Division Winner – Shivaji Club Barman | Runner-Up – Unity Club',
      'Boys Division Winner – Senior Unity Club Narsinghpur | Runner-Up – Junior Unity Club Narsinghpur',
      'Celebratory closing ceremony featuring trophies, memento shields, and felicitations for players and guests',
      'Heartfelt congratulations and best wishes to all winners and participating players',
    ],
    tableHeadersHi: ['प्रतियोगिता वर्ग', 'विजेता दल', 'उपविजेता दल'],
    tableHeadersEn: ['Division', 'Winner Team', 'Runner-Up Team'],
    tableRowsHi: [
      ['बालिका वर्ग', 'शिवाजी क्लब बरमान (₹11,000 + ट्रॉफी)', 'यूनिटी क्लब (₹9,000 + ट्रॉफी)'],
      ['बालक वर्ग', 'सीनियर यूनिटी क्लब नरसिंहपुर (₹11,000 + ट्रॉफी)', 'जूनियर यूनिटी क्लब नरसिंहपुर (₹9,000 + ट्रॉफी)'],
    ],
    tableRowsEn: [
      ['Girls Division', 'Shivaji Club Barman (₹11,000 + Trophy)', 'Unity Club (₹9,000 + Trophy)'],
      ['Boys Division', 'Senior Unity Club Narsinghpur (₹11,000 + Trophy)', 'Junior Unity Club Narsinghpur (₹9,000 + Trophy)'],
    ],
  },
  {
    id: 'state-table-tennis',
    serialNo: 4,
    titleHi: 'राज्य स्तरीय टेबल टेनिस प्रतियोगिता (सीजन 02 — विधायक कप)',
    titleEn: 'State Open Table Tennis Tournament (Season 02 — Vidhayak Cup)',
    dateHi: '20 दिसंबर 2026 (संपन्न)',
    dateEn: '20 December 2026 (Completed)',
    levelHi: 'राज्य स्तरीय (सीजन 02 — विधायक कप)',
    levelEn: 'State Level (State Open — Season 02)',
    participationHi: 'नरसिंहपुर, गाडरवारा, करेली, बरमान व गोटेगांव (सर्रा) की टीमें',
    participationEn: 'Teams from Narsinghpur, Gadarwara, Kareli, Barman & Gotegaon (Sarra)',
    venueHi: 'चर्च ग्राउंड न्यू इंडोर हॉल, नरसिंहपुर (म.प्र.)',
    venueEn: 'Church Ground New Indoor Hall, Narsinghpur (M.P.)',
    endDate: '2026-12-20',
    endHourIst: 18,
    status: 'completed',
    actions: [
      {
        labelHi: 'समापन विवरण व श्रेणियाँ',
        labelEn: 'Closing Details & Categories',
        modalType: 'winners',
        variant: 'primary',
      },
      {
        labelHi: 'फोटो गैलरी (6)',
        labelEn: 'Photo Gallery (6)',
        modalType: 'gallery',
        variant: 'secondary',
      },
    ],
    modalHeadingHi: 'विधायक कप टेबल टेनिस प्रतियोगिता (सीजन 02) — भव्य समापन',
    modalHeadingEn: 'Vidhayak Cup Table Tennis Tournament (Season 02) — Grand Finale',
    modalIntroHi:
      '20 दिसंबर 2026 को चर्च ग्राउंड न्यू इंडोर हॉल, नरसिंहपुर में आयोजित टेबल टेनिस प्रतियोगिता सफलतापूर्वक संपन्न हुई। इस प्रतियोगिता में नरसिंहपुर, गाडरवारा, करेली, बरमान और गोटेगांव (सर्रा) की टीमों ने उत्साहपूर्वक भाग लिया और शानदार खेल का प्रदर्शन किया।',
    modalIntroEn:
      'Concluded successfully on 20 December 2026 at Church Ground New Indoor Hall, Narsinghpur, featuring enthusiastic participation and spirited matches from teams representing Narsinghpur, Gadarwara, Kareli, Barman, and Gotegaon (Sarra).',
    highlightsHi: [
      'आयोजक: मणिनागेंद्र सिंह फाउंडेशन एवं सहयोग क्रीड़ा मंडल, गोटेगांव (चर्च ग्राउंड न्यू इंडोर हॉल, नरसिंहपुर)',
      'सहभागी क्षेत्र: नरसिंहपुर, गाडरवारा, करेली, बरमान एवं गोटेगांव (सर्रा) की टीमें',
      'विजेता एवं उपविजेता परिणाम की आधिकारिक सूची शीघ्र अपडेट की जाएगी',
      'सभी विजेता, उपविजेता और प्रतिभागी खिलाड़ियों व टीमों को हार्दिक बधाई एवं उज्ज्वल भविष्य की शुभकामनाएँ!',
    ],
    highlightsEn: [
      'Organized by Mani Nagendra Singh Foundation & Sahyog Kreeda Mandal, Gotegaon at Church Ground New Indoor Hall, Narsinghpur',
      'Participating Teams: Narsinghpur, Gadarwara, Kareli, Barman & Gotegaon (Sarra)',
      'Official winners and runners-up list will be updated shortly',
      'Heartfelt congratulations and best wishes to all winners, runners-up, and participating players!',
    ],
    tableHeadersHi: ['क्रमांक', 'प्रतियोगिता श्रेणी', 'विवरण / नियम'],
    tableHeadersEn: ['S.No.', 'Tournament Category', 'Details / Eligibility'],
    tableRowsHi: [
      ['01', "Men's Team", 'न्यूनतम एवं अधिकतम 3 खिलाड़ी'],
      ['02', "Men's Single", 'पुरुष एकल वर्ग'],
      ['03', "Men's 45+", 'पुरुष 45 वर्ष से अधिक श्रेणी'],
      ['04', "Women's Singles", 'महिला एकल वर्ग'],
    ],
    tableRowsEn: [
      ['01', "Men's Team", 'Minimum & Maximum 3 Players'],
      ['02', "Men's Single", 'Men Open Singles'],
      ['03', "Men's 45+", 'Men 45+ Veteran Category'],
      ['04', "Women's Singles", 'Women Open Singles'],
    ],
  },
  {
    id: 'division-badminton',
    serialNo: 5,
    titleHi: 'संभाग स्तरीय बैडमिंटन प्रतियोगिता (विधायक कप)',
    titleEn: 'Division Level Badminton Championship (Vidhayak Cup)',
    dateHi: '25 से 27 दिसंबर 2026',
    dateEn: '25 – 27 December 2026',
    levelHi: 'संभाग स्तरीय (विधायक कप)',
    levelEn: 'Division Level (Vidhayak Cup)',
    participationHi: 'अंडर-15, 17, 19, ओपन व वेटरन्स (40+ से 55+) · निःशुल्क प्रवेश',
    participationEn: 'U-15, U-17, U-19, Open & Veterans (40+–55+) · Free Entry',
    venueHi: 'बैडमिंटन हॉल (खेल विभाग), शिवाजी क्रिकेट स्टेडियम, नरसिंहपुर',
    venueEn: 'Badminton Hall (Sports Dept.), Shivaji Cricket Stadium, Narsinghpur',
    startDate: '2026-12-25',
    endDate: '2026-12-27',
    endHourIst: 18,
    status: 'ongoing',
    actions: [
      {
        labelHi: 'संपूर्ण विवरण व पोस्ट',
        labelEn: 'Full Post & Details',
        modalType: 'winners',
        variant: 'primary',
      },
      {
        labelHi: 'फोटो गैलरी (9)',
        labelEn: 'Photo Gallery (9)',
        modalType: 'gallery',
        variant: 'secondary',
      },
    ],
    modalHeadingHi: 'संभाग स्तरीय बैडमिंटन प्रतियोगिता — विधायक कप (25–27 दिसंबर 2026)',
    modalHeadingEn: 'Division Level Badminton Championship — Vidhayak Cup (25–27 Dec 2026)',
    modalIntroHi:
      'मणिनागेंद्र सिंह फाउंडेशन एवं सहयोगी संस्था नरसिंहपुर जिला बैडमिंटन वेलफेयर एसोसिएशन के संयुक्त तत्वावधान में 25 से 27 दिसंबर 2026 तक बैडमिंटन हॉल (खेल विभाग), शिवाजी क्रिकेट स्टेडियम, नरसिंहपुर में संभाग स्तरीय बैडमिंटन प्रतियोगिता (महिला एवं पुरुष) आयोजित हो रही है। 25 दिसंबर को पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल ने प्रतिभागी खिलाड़ियों से परिचय प्राप्त कर उनका उत्साहवर्धन किया। अंतिम विजेता एवं उपविजेता परिणाम प्रतियोगिता समापन पर अपडेट किए जाएंगे।',
    modalIntroEn:
      'Organized by Mani Nagendra Singh Foundation in association with Narsinghpur District Badminton Welfare Association from 25 to 27 December 2026 at the Badminton Hall (Sports Dept.), Shivaji Cricket Stadium, Narsinghpur. On 25 December, Former Minister of State Hon’ble Shri Jalam Singh Ji Patel met and encouraged the participating players. Final winners and runners-up results will be updated upon conclusion.',
    highlightsHi: [
      'खेल प्रतिभाओं को प्रोत्साहन देना और युवाओं को खेलों के प्रति प्रेरित करना हमारी प्राथमिकता है (#विधायक_कप #खेल_प्रतिभा)',
      'पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल ने शिवाजी क्रिकेट स्टेडियम बैडमिंटन हॉल (खेल विभाग) में प्रतिभागी खिलाड़ियों से परिचय प्राप्त कर उत्साहवर्धन किया',
      'प्रवेश शुल्क: पूर्णतः निःशुल्क · अंडर-15, अंडर-17, अंडर-19, ओपन (एकल व युगल) एवं वेटरन्स (40+, 45+, 50+, 55+ युगल)',
      'संपर्क सूत्र: हरभजन सिंह खनूजा (9425168523), अम्बरीश शर्मा (8770673736), विनोद वर्मा (9926409229)',
    ],
    highlightsEn: [
      'Encouraging sporting talent and inspiring youth toward athletics is our priority (#VidhayakCup)',
      'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel met and encouraged participating players at Shivaji Cricket Stadium Badminton Hall (Sports Dept.)',
      'Free Entry · U-15, U-17, U-19, Open (Singles & Doubles) and Veterans (40+, 45+, 50+, 55+ Doubles)',
      'Official Contacts: Harbhajan Singh Khanuja (9425168523), Ambrish Sharma (8770673736), Vinod Verma (9926409229)',
    ],
    tableHeadersHi: ['क्रमांक', 'प्रतियोगिता श्रेणी', 'प्रतिभागी एवं प्रारूप'],
    tableHeadersEn: ['S.No.', 'Category', 'Participants & Format'],
    tableRowsHi: [
      ['01', 'अंडर-15', 'बालक / बालिका (एकल एवं युगल)'],
      ['02', 'अंडर-17', 'बालक / बालिका (एकल एवं युगल)'],
      ['03', 'अंडर-19', 'बालक / बालिका (एकल एवं युगल)'],
      ['04', 'ओपन वर्ग', 'पुरुष / महिला (एकल एवं युगल)'],
      ['05', 'वेटरन्स (40+, 45+, 50+, 55+)', 'केवल युगल मुकाबला'],
    ],
    tableRowsEn: [
      ['01', 'Under-15', 'Boys / Girls (Singles & Doubles)'],
      ['02', 'Under-17', 'Boys / Girls (Singles & Doubles)'],
      ['03', 'Under-19', 'Boys / Girls (Singles & Doubles)'],
      ['04', 'Open Category', 'Men / Women (Singles & Doubles)'],
      ['05', 'Veterans (40+, 45+, 50+, 55+)', 'Doubles Only'],
    ],
  },
  {
    id: 'district-judo',
    serialNo: 6,
    titleHi: 'जिला स्तरीय जूडो प्रतियोगिता',
    titleEn: 'District Level Judo Competition',
    dateHi: '31 दिसंबर 2026',
    dateEn: '31 December 2026',
    levelHi: 'जिला स्तरीय',
    levelEn: 'District Level',
    participationHi: 'लगभग 90 बालक-बालिका खिलाड़ी',
    participationEn: 'Approx. 90 Boys & Girls Players',
    venueHi: 'असेंबली हॉल, नरसिंहपुर',
    venueEn: 'Assembly Hall, Narsinghpur',
    startDate: '2026-12-31',
    endDate: '2026-12-31',
    endHourIst: 18,
    status: 'completed',
    actions: [
      { labelHi: 'रिपोर्ट व झलकियाँ', labelEn: 'Report & Highlights', modalType: 'rules', variant: 'primary' },
    ],
    modalHeadingHi: 'जिला स्तरीय बालक-बालिका जूडो प्रतियोगिता 2026-27 (संपन्न · 31 दिसंबर 2026)',
    modalHeadingEn: 'District Level Judo Competition 2026-27 (Completed · 31 December 2026)',
    modalIntroHi:
      '31 दिसंबर 2026 को असेंबली हॉल, नरसिंहपुर में मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में आयोजित जिला स्तरीय बालक-बालिका जूडो प्रतियोगिता 2026-27 में लगभग 90 खिलाड़ियों ने उत्साहपूर्वक सहभागिता की। पुरस्कार वितरण समारोह में सभी विजेता एवं उपविजेता खिलाड़ियों तथा सभी कोचों को स्मृति चिन्ह भेंट कर सम्मानित किया गया।',
    modalIntroEn:
      'Completed on 31 December 2026 at Assembly Hall, Narsinghpur under Mani Nagendra Singh Foundation with approximately 90 boys and girls participating enthusiastically. All winners, runners-up, and coaches were honored with mementos during the award ceremony.',
    highlightsHi: [
      'लगभग 90 बालक-बालिका खिलाड़ियों की उत्साहपूर्ण सहभागिता',
      'सभी विजेता, उपविजेता खिलाड़ियों एवं समस्त कोचों को स्मृति चिन्ह भेंट कर सम्मान',
      'उपस्थिति: डॉ. अनंत दुबे जी (चेयरमैन, रेडक्रॉस सोसायटी), इंजी. सुनील कोठारी जी, देवेंद्र दुबे जी, मनीष कटारे जी, अर्पित सक्सेना जी, अशोक नामदेव जी, श्रीमती प्रीति कौरव जी, श्रीमती नीतू श्रीवास्तव जी, सुश्री दीपिका धानक जी, श्रीमती राधा चौधरी जी, श्रीमती विजयश्री विश्वकर्मा जी, सुश्री निशा मिश्रा जी, श्रीमती जीजी बाई लोधी जी, सुश्री शिवानी मेहरा जी, सुश्री काजल वर्मा जी, सुश्री राधा नोरिया जी एवं सुश्री रागिनी राजपूत जी',
    ],
    highlightsEn: [
      'Approx. 90 boys and girls participated enthusiastically at Assembly Hall, Narsinghpur',
      'All winners, runners-up, and coaches honored with mementos by Mani Nagendra Singh Foundation',
      'Dignitaries present: Dr. Anant Dubey Ji (Chairman, Red Cross Society), Eng. Sunil Kothari Ji, Devendra Dubey Ji, Manish Katare Ji, Arpit Saxena Ji, Ashok Namdev Ji, Smt. Preeti Kaurav Ji, Smt. Neetu Shrivastava Ji, Ms. Deepika Dhanak Ji, Smt. Radha Choudhary Ji, Smt. Vijayshree Vishwakarma Ji, Ms. Nisha Mishra Ji, Smt. Jiji Bai Lodhi Ji, Ms. Shivani Mehra Ji, Ms. Kajal Verma Ji, Ms. Radha Noriya Ji & Ms. Ragini Rajput Ji',
    ],
    tableHeadersHi: ['वर्ग', 'अनुमानित खिलाड़ी', 'प्रमुख भार वर्ग', 'अवधि'],
    tableHeadersEn: ['Division', 'Expected Athletes', 'Weight Classes', 'Bout Duration'],
    tableRowsHi: [
      ['बालिका वर्ग', 'लगभग 50 बालिकाएं', '36, 40, 44, 48, 52, +57 किग्रा', '3 मिनट'],
      ['बालक वर्ग', 'लगभग 30 बालक', '40, 45, 50, 55, 60, +66 किग्रा', '3 मिनट'],
    ],
    tableRowsEn: [
      ['Girls Division', 'Approx. 50 Girls', '36, 40, 44, 48, 52, +57 kg', '3 Minutes'],
      ['Boys Division', 'Approx. 30 Boys', '40, 45, 50, 55, 60, +66 kg', '3 Minutes'],
    ],
  },
  {
    id: 'state-volleyball',
    serialNo: 7,
    titleHi: 'राज्य स्तरीय सीनियर पुरुष / महिला वॉलीबॉल',
    titleEn: 'State Level Senior Men & Women Volleyball',
    dateHi: '2 से 4 जनवरी 2027',
    dateEn: '2 – 4 January 2027',
    levelHi: 'राज्य स्तरीय',
    levelEn: 'State Level',
    participationHi: '13 महिला एवं 13 पुरुष टीमें',
    participationEn: '13 Women & 13 Men Teams',
    venueHi: 'वॉलीबॉल कोर्ट, स्टेडियम ग्राउंड नरसिंहपुर',
    venueEn: 'Volleyball Courts, Stadium Ground Narsinghpur',
    startDate: '2027-01-02',
    endDate: '2027-01-04',
    endHourIst: 18,
    status: 'upcoming',
    actions: [
      { labelHi: 'मैच शेड्यूल / लाइव स्कोर', labelEn: 'Match Schedule / Live Score', modalType: 'schedule', variant: 'primary' },
    ],
    modalHeadingHi: 'राज्य स्तरीय सीनियर वॉलीबॉल — मैच शेड्यूल एवं लाइव स्कोर सेंटर',
    modalHeadingEn: 'State Level Senior Volleyball — Match Schedule & Live Score Center',
    modalIntroHi:
      '2 से 4 जनवरी 2027 तक नरसिंहपुर में 13 महिला एवं 13 पुरुष टीमों के बीच डे-नाइट फ्लडलाइट वॉलीबॉल महामुकाबले आयोजित होंगे।',
    modalIntroEn:
      'Scheduled from 2 to 4 January 2027 featuring 13 Women and 13 Men senior teams competing across floodlit courts in Narsinghpur.',
    highlightsHi: [
      '2 जनवरी: प्रातः 9:00 बजे टीम रिपोर्टिंग, उद्घाटन समारोह एवं पूल-अ/ब लीग मैच',
      '3 जनवरी: क्वार्टर फाइनल एवं महिला/पुरुष प्री-सेमीफाइनल मुकाबले (फ्लडलाइट)',
      '4 जनवरी: सेमीफाइनल, भव्य फाइनल एवं पुरस्कार वितरण समारोह',
    ],
    highlightsEn: [
      '2 Jan: 9:00 AM team check-in, inauguration, and Pool A/B league matches',
      '3 Jan: Quarter-finals and evening floodlit knockout fixtures',
      '4 Jan: Semi-finals, Grand Finals, and Championship Prize Distribution',
    ],
    tableHeadersHi: ['दिनांक', 'सत्र / कोर्ट', 'मुकाबला चरण', 'स्थिति'],
    tableHeadersEn: ['Date', 'Session / Court', 'Stage', 'Status'],
    tableRowsHi: [
      ['2 जनवरी 2027', 'प्रातः 10:00 · कोर्ट 1 व 2', 'उद्घाटन एवं पूल लीग मैच (महिला/पुरुष)', 'आगामी'],
      ['3 जनवरी 2027', 'अपराह्न 02:00 · कोर्ट 1 व 2', 'पूल निर्णायक व क्वार्टर फाइनल', 'आगामी'],
      ['4 जनवरी 2027', 'प्रातः 10:00 · मुख्य कोर्ट', 'सेमीफाइनल मुकाबले', 'आगामी'],
      ['4 जनवरी 2027', 'सायं 05:30 · मुख्य कोर्ट', 'महिला व पुरुष ग्रैंड फाइनल', 'आगामी'],
    ],
    tableRowsEn: [
      ['2 Jan 2027', '10:00 AM · Courts 1 & 2', 'Inauguration & Pool League Matches', 'Upcoming'],
      ['3 Jan 2027', '02:00 PM · Courts 1 & 2', 'Pool Deciders & Quarter-Finals', 'Upcoming'],
      ['4 Jan 2027', '10:00 AM · Center Court', 'Men & Women Semi-Finals', 'Upcoming'],
      ['4 Jan 2027', '05:30 PM · Center Court', 'Grand Finals & Award Ceremony', 'Upcoming'],
    ],
  },
  {
    id: 'state-women-cricket',
    serialNo: 8,
    titleHi: 'राज्य स्तरीय लेदर बॉल महिला क्रिकेट',
    titleEn: 'State Level Women Leather Ball Cricket',
    dateHi: '6 से 10 जनवरी 2027',
    dateEn: '6 – 10 January 2027',
    levelHi: 'राज्य स्तरीय',
    levelEn: 'State Level',
    participationHi: '4 महिला टीमें',
    participationEn: '4 Women Teams',
    venueHi: 'मुख्य क्रिकेट ग्राउंड, जिला मुख्यालय नरसिंहपुर',
    venueEn: 'Main Cricket Ground, District HQ Narsinghpur',
    startDate: '2027-01-06',
    endDate: '2027-01-10',
    endHourIst: 18,
    status: 'upcoming',
    actions: [
      { labelHi: 'मैच शेड्यूल देखें', labelEn: 'View Schedule', modalType: 'schedule', variant: 'primary' },
    ],
    modalHeadingHi: 'राज्य स्तरीय लेदर बॉल महिला क्रिकेट — 6 से 10 जनवरी 2027',
    modalHeadingEn: 'State Level Women Leather Ball Cricket — 6–10 January 2027',
    modalIntroHi:
      'महिला खेल प्रतिभाओं को प्रोत्साहित करने हेतु 6 से 10 जनवरी 2027 तक नरसिंहपुर में राज्य स्तरीय लेदर बॉल महिला क्रिकेट प्रतियोगिता का आयोजन होगा।',
    modalIntroEn:
      'Dedicated to encouraging women cricketers across the state, the State Level Women Leather Ball Cricket Championship will be held from 6 to 10 January 2027 in Narsinghpur.',
    highlightsHi: [
      'आयोजन तिथि: 6 से 10 जनवरी 2027 (जिला मुख्यालय नरसिंहपुर)',
      'मध्य प्रदेश की प्रमुख महिला लेदर बॉल क्रिकेट टीमों की सहभागिता',
      'विस्तृत मैच ड्रॉ, समय-सारणी एवं लाइव अपडेट्स शीघ्र ही उपलब्ध होंगे',
    ],
    highlightsEn: [
      'Dates: 6 to 10 January 2027 (District HQ Narsinghpur)',
      'Featuring leading women’s leather-ball cricket teams from across Madhya Pradesh',
      'Detailed match fixtures, timings, and live updates will be posted shortly',
    ],
    tableHeadersHi: ['तिथि', 'चरण / विवरण', 'वर्ग', 'स्थिति'],
    tableHeadersEn: ['Date', 'Stage / Details', 'Division', 'Status'],
    tableRowsHi: [
      ['6 जनवरी 2027', 'भव्य उद्घाटन एवं प्रारंभिक मुकाबला', 'महिला वर्ग', 'आगामी'],
      ['7–8 जनवरी 2027', 'लीग मुकाबले', 'महिला वर्ग', 'आगामी'],
      ['9 जनवरी 2027', 'सेमीफाइनल मुकाबले', 'महिला वर्ग', 'आगामी'],
      ['10 जनवरी 2027', 'भव्य फाइनल एवं पुरस्कार वितरण', 'महिला वर्ग', 'आगामी'],
    ],
    tableRowsEn: [
      ['6 Jan 2027', 'Inauguration & Opening Match', 'Women Division', 'Upcoming'],
      ['7–8 Jan 2027', 'League Matches', 'Women Division', 'Upcoming'],
      ['9 Jan 2027', 'Semi-Finals', 'Women Division', 'Upcoming'],
      ['10 Jan 2027', 'Grand Final & Prize Ceremony', 'Women Division', 'Upcoming'],
    ],
  },
  {
    id: 'all-india-cricket',
    serialNo: 9,
    titleHi: 'अखिल भारतीय लेदर बॉल क्रिकेट टूर्नामेंट',
    titleEn: 'All India Leather Ball Cricket Tournament',
    dateHi: '11 से 17 जनवरी 2027',
    dateEn: '11 – 17 January 2027',
    levelHi: 'अखिल भारतीय',
    levelEn: 'All India Level',
    participationHi: '12 पुरुष टीमें',
    participationEn: '12 Men Teams',
    venueHi: 'मुख्य क्रिकेट ग्राउंड, जिला मुख्यालय नरसिंहपुर',
    venueEn: 'Main Cricket Ground, District HQ Narsinghpur',
    startDate: '2027-01-11',
    endDate: '2027-01-17',
    endHourIst: 18,
    status: 'upcoming',
    actions: [
      { labelHi: 'लाइव स्कोरबोर्ड', labelEn: 'Live Scoreboard', modalType: 'scoreboard', variant: 'primary' },
    ],
    modalHeadingHi: 'अखिल भारतीय लेदर बॉल क्रिकेट — 11 से 17 जनवरी 2027',
    modalHeadingEn: 'All India Leather Ball Cricket — 11–17 January 2027',
    modalIntroHi:
      '11 से 17 जनवरी 2027 तक नरसिंहपुर में देशभर की 12 प्रमुख पुरुष टीमों के बीच अखिल भारतीय लेदर बॉल क्रिकेट महाकुंभ का आयोजन होगा। टॉस से अंतिम गेंद तक लाइव स्कोर यहाँ अपडेट होगा।',
    modalIntroEn:
      'From 11 to 17 January 2027, 12 premier Men teams from across India compete in official white-ball leather cricket matches with live ball-by-ball updates.',
    highlightsHi: [
      'पुरुष वर्ग: 12 अखिल भारतीय टीमें (4 पूल × 3 टीमें, सीमित ओवर प्रारूप)',
      'महिला लेदर बॉल क्रिकेट अलग से 6 से 10 जनवरी 2027 तक आयोजित होगा',
      'मैन ऑफ द मैच, मैन ऑफ द सीरीज़, सर्वश्रेष्ठ बल्लेबाज व सर्वश्रेष्ठ गेंदबाज पुरस्कार',
    ],
    highlightsEn: [
      'Men Division: 12 All-India teams across 4 competitive pools',
      'Women Leather Ball Cricket is scheduled separately from 6 to 10 January 2027',
      'Player of the Match, Best Batter, Best Bowler, and Player of the Series honors',
    ],
    tableHeadersHi: ['तिथि', 'मुकाबला / चरण', 'वर्ग', 'लाइव अपडेट स्थिति'],
    tableHeadersEn: ['Date', 'Fixture / Stage', 'Division', 'Live Status'],
    tableRowsHi: [
      ['11 जनवरी 2027', 'भव्य उद्घाटन व पूल-अ ओपनिंग मैच', 'पुरुष (12 टीमें)', 'टॉस प्रातः 09:00 बजे'],
      ['12–14 जनवरी 2027', 'पूल-अ, ब, स, द लीग मुकाबले', 'पुरुष वर्ग', 'शेड्यूल अनुसार'],
      ['15 जनवरी 2027', 'क्वार्टर फाइनल मुकाबले', 'पुरुष वर्ग', 'आगामी'],
      ['16–17 जनवरी 2027', 'सेमीफाइनल व महा-फाइनल मुकाबला', 'ग्रैंड फिनाले', 'आधिकारिक फेसबुक लाइव'],
    ],
    tableRowsEn: [
      ['11 Jan 2027', 'Opening Ceremony & Pool A Opener', 'Men (12 Teams)', 'Toss at 09:00 AM'],
      ['12–14 Jan 2027', 'Pool A, B, C, D League Matches', 'Men Division', 'As Scheduled'],
      ['15 Jan 2027', 'Quarter-Finals', 'Men Division', 'Upcoming'],
      ['16–17 Jan 2027', 'Semi-Finals & Grand Championship Final', 'Grand Finale', 'Official Facebook Live'],
    ],
  },
  {
    id: 'state-women-football',
    serialNo: 10,
    titleHi: 'राज्य स्तरीय महिला फुटबॉल',
    titleEn: 'State Level Women Football',
    dateHi: 'जनवरी 2027',
    dateEn: 'January 2027',
    levelHi: 'राज्य स्तरीय',
    levelEn: 'State Level',
    participationHi: '8 महिला टीमें',
    participationEn: '8 Women Teams',
    venueHi: 'फुटबॉल मैदान, जिला मुख्यालय नरसिंहपुर',
    venueEn: 'Football Ground, District HQ Narsinghpur',
    endDate: '2027-01-31',
    endHourIst: 18,
    status: 'upcoming',
    actions: [
      { labelHi: 'फिक्सचर देखें', labelEn: 'View Fixtures', modalType: 'fixture', variant: 'primary' },
    ],
    modalHeadingHi: 'राज्य स्तरीय महिला फुटबॉल — नॉकआउट / पूल फिक्सचर',
    modalHeadingEn: 'State Level Women Football — Official Fixtures',
    modalIntroHi:
      'महिला खेल सशक्तिकरण को समर्पित राज्य स्तरीय महिला फुटबॉल प्रतियोगिता में मध्य प्रदेश की 8 सशक्त महिला टीमें भाग लेंगी।',
    modalIntroEn:
      'Dedicated to women’s sports empowerment, featuring 8 top women’s football squads from across Madhya Pradesh.',
    highlightsHi: [
      'दो पूल (पूल-अ: 4 टीमें एवं पूल-ब: 4 टीमें) — शीर्ष 2 टीमें सेमीफाइनल में प्रवेश करेंगी',
      'महिला खिलाड़ियों हेतु सुरक्षित आवासीय व्यवस्था, पौष्टिक आहार एवं चिकित्सा सुविधा',
      'अखिल भारतीय फुटबॉल महासंघ के मानकों के अनुरूप प्रमाणित रेफरी पैनल द्वारा संचालन',
    ],
    highlightsEn: [
      'Two pools of 4 teams each — top 2 teams qualify for Semi-Finals',
      'Dedicated safe residential lodging, nutrition, and medical support for women athletes',
      'Officiated by certified referees under standard state football regulations',
    ],
    tableHeadersHi: ['चरण', 'मैच विवरण', 'पूल', 'निर्धारित समय'],
    tableHeadersEn: ['Round', 'Match Details', 'Pool', 'Timing'],
    tableRowsHi: [
      ['मैच 1 व 2', 'टीम अ-1 बनाम अ-2 · टीम अ-3 बनाम अ-4', 'पूल अ (4 टीमें)', 'प्रातः 09:30 से'],
      ['मैच 3 व 4', 'टीम ब-1 बनाम ब-2 · टीम ब-3 बनाम ब-4', 'पूल ब (4 टीमें)', 'अपराह्न 02:00 से'],
      ['सेमीफाइनल 1 व 2', 'विजेता पूल-अ बनाम उपविजेता पूल-ब', 'नॉकआउट', 'जनवरी 2027'],
      ['ग्रैंड फाइनल', 'सेमीफाइनल-1 विजेता बनाम सेमीफाइनल-2 विजेता', 'फाइनल', 'जनवरी 2027'],
    ],
    tableRowsEn: [
      ['Matches 1 & 2', 'Team A1 vs A2 · Team A3 vs A4', 'Pool A (4 Teams)', 'From 09:30 AM'],
      ['Matches 3 & 4', 'Team B1 vs B2 · Team B3 vs B4', 'Pool B (4 Teams)', 'From 02:00 PM'],
      ['Semi-Finals 1 & 2', 'Pool A Top vs Pool B Runner-up', 'Knockout', 'January 2027'],
      ['Grand Final', 'SF-1 Winner vs SF-2 Winner', 'Final', 'January 2027'],
    ],
  },
  {
    id: 'district-chess',
    serialNo: 11,
    titleHi: 'जिला स्तरीय शतरंज प्रतियोगिता',
    titleEn: 'District Level Chess Championship',
    dateHi: 'जनवरी 2027',
    dateEn: 'January 2027',
    levelHi: 'जिला स्तरीय',
    levelEn: 'District Level',
    participationHi: 'लगभग 50 बालक एवं 50 बालिका खिलाड़ी',
    participationEn: 'Approx. 50 Boys & 50 Girls Players',
    venueHi: 'सभागार कक्ष, जिला मुख्यालय नरसिंहपुर',
    venueEn: 'Main Auditorium Hall, District HQ Narsinghpur',
    endDate: '2027-01-31',
    endHourIst: 18,
    status: 'upcoming',
    actions: [
      { labelHi: 'राउंड लिस्ट', labelEn: 'Round List', modalType: 'rounds', variant: 'primary' },
    ],
    modalHeadingHi: 'जिला स्तरीय शतरंज प्रतियोगिता — स्विस लीग राउंड लिस्ट',
    modalHeadingEn: 'District Level Chess — Swiss League Round List',
    modalIntroHi:
      'बौद्धिक विकास हेतु लगभग 50 बालक एवं 50 बालिका खिलाड़ियों के बीच 5-राउंड स्विस प्रणाली (रैपिड शतरंज) प्रतियोगिता आयोजित की जाएगी।',
    modalIntroEn:
      '5-round Swiss System Rapid Chess tournament bringing together approx. 50 Boys and 50 Girls across District Narsinghpur.',
    highlightsHi: [
      'प्रारूप: फिडे रैपिड नियम — 15 मिनट + 5 सेकंड प्रति चाल',
      'कुल 5 स्विस राउंड (बालक एवं बालिका वर्ग की पृथक मेरिट सूची)',
      'टाई-ब्रेक नियम: बुकोल्ज़ एवं सोन्नेबोर्न-बर्गर प्रणाली लागू',
    ],
    highlightsEn: [
      'Format: FIDE Rapid rules — 15 mins + 5 sec increment per move',
      '5 Swiss rounds with separate Boys and Girls merit standings',
      'Tie-breaks resolved via Buchholz and Sonneborn-Berger systems',
    ],
    tableHeadersHi: ['राउंड', 'समय (अनुमानित)', 'श्रेणी', 'स्थिति'],
    tableHeadersEn: ['Round', 'Estimated Time', 'Category', 'Status'],
    tableRowsHi: [
      ['राउंड 1 व 2', 'प्रातः 10:00 – 12:15', 'बालक (50) एवं बालिका (50)', 'पेयरिंग तैयार होगी'],
      ['राउंड 3 व 4', 'अपराह्न 01:15 – 03:30', 'स्विस अंक आधारित पेयरिंग', 'आगामी'],
      ['राउंड 5 (निर्णायक)', 'अपराह्न 03:45 – 04:45', 'शीर्ष बोर्ड फाइनल मुकाबले', 'आगामी'],
    ],
    tableRowsEn: [
      ['Rounds 1 & 2', '10:00 AM – 12:15 PM', 'Boys (50) & Girls (50)', 'Pairings on Match Day'],
      ['Rounds 3 & 4', '01:15 PM – 03:30 PM', 'Swiss Score Pairings', 'Upcoming'],
      ['Round 5 (Decider)', '03:45 PM – 04:45 PM', 'Top Board Title Clashes', 'Upcoming'],
    ],
  },
  {
    id: 'district-carrom',
    serialNo: 12,
    titleHi: 'जिला स्तरीय कैरम प्रतियोगिता',
    titleEn: 'District Level Carrom Competition',
    dateHi: 'जनवरी 2027',
    dateEn: 'January 2027',
    levelHi: 'जिला स्तरीय',
    levelEn: 'District Level',
    participationHi: 'लगभग 30 महिला एवं 30 पुरुष खिलाड़ी',
    participationEn: 'Approx. 30 Women & 30 Men Players',
    venueHi: 'इनडोर खेल कक्ष, जिला मुख्यालय नरसिंहपुर',
    venueEn: 'Indoor Games Hall, District HQ Narsinghpur',
    endDate: '2027-01-31',
    endHourIst: 18,
    status: 'upcoming',
    actions: [
      { labelHi: 'विवरण देखें', labelEn: 'View Details', modalType: 'details', variant: 'primary' },
    ],
    modalHeadingHi: 'जिला स्तरीय कैरम प्रतियोगिता — प्रतियोगिता विवरण एवं नियम',
    modalHeadingEn: 'District Level Carrom — Competition Details & Format',
    modalIntroHi:
      'जिला मुख्यालय नरसिंहपुर में लगभग 30 महिला एवं 30 पुरुष खिलाड़ियों के लिए टूर्नामेंट-ग्रेड प्लाई बोर्ड पर आधिकारिक कैरम स्पर्धा आयोजित होगी।',
    modalIntroEn:
      'Featuring approx. 30 Women and 30 Men players competing on official tournament-grade Carrom boards in Narsinghpur.',
    highlightsHi: [
      'अखिल भारतीय कैरम महासंघ के मानकों के अनुसार 25 अंक या 8 बोर्ड का मुकाबला',
      'महिला एवं पुरुष वर्गों के पृथक नॉकआउट ड्रॉ एवं सेमीफाइनल-फाइनल मुकाबले',
      'प्रतियोगिता हेतु बोर्ड, कॉइन्स एवं बोरिक पाउडर आयोजन समिति द्वारा उपलब्ध कराए जाएंगे',
    ],
    highlightsEn: [
      'Played under AICF rules: first to 25 points or maximum 8 boards per match',
      'Separate knockout draws for Women (30) and Men (30) categories',
      'Official competition boards and coins provided by the organizing committee',
    ],
    tableHeadersHi: ['वर्ग', 'प्रतिभागी संख्या', 'मैच प्रारूप', 'पुरस्कार'],
    tableHeadersEn: ['Division', 'Participants', 'Match Format', 'Prizes'],
    tableRowsHi: [
      ['महिला एकल वर्ग', 'लगभग 30 खिलाड़ी', '25 अंक / 8 बोर्ड', 'प्रथम, द्वितीय व तृतीय ट्रॉफी'],
      ['पुरुष एकल वर्ग', 'लगभग 30 खिलाड़ी', '25 अंक / 8 बोर्ड', 'प्रथम, द्वितीय व तृतीय ट्रॉफी'],
    ],
    tableRowsEn: [
      ['Women Singles', 'Approx. 30 Players', '25 Points / 8 Boards', '1st, 2nd & 3rd Trophies'],
      ['Men Singles', 'Approx. 30 Players', '25 Points / 8 Boards', '1st, 2nd & 3rd Trophies'],
    ],
  },
];

export const KHEL_FAN_POLL_OPTIONS: FanPollOption[] = [
  {
    id: 'cricket',
    labelHi: 'क्रिकेट महाकुंभ: महिला (6–10 जन.) व अखिल भारतीय (11–17 जन.)',
    labelEn: 'Cricket: Women (6–10 Jan) & All India (11–17 Jan)',
    subtitleHi: '4 महिला एवं 12 पुरुष टीमें',
    subtitleEn: '4 Women & 12 Men Teams',
    initialVotes: 342,
  },
  {
    id: 'volleyball',
    labelHi: 'राज्य स्तरीय सीनियर वॉलीबॉल (2–4 जनवरी)',
    labelEn: 'State Level Senior Volleyball (2–4 Jan)',
    subtitleHi: '13 महिला एवं 13 पुरुष टीमें',
    subtitleEn: '13 Women & 13 Men Teams',
    initialVotes: 248,
  },
  {
    id: 'football',
    labelHi: 'राज्य स्तरीय महिला फुटबॉल (जनवरी 2027)',
    labelEn: 'State Level Women Football (Jan 2027)',
    subtitleHi: '8 महिला टीमें',
    subtitleEn: '8 Women Teams',
    initialVotes: 164,
  },
  {
    id: 'indoor-traditional',
    labelHi: 'खो-खो, टेबल टेनिस (20 दि.) एवं बैडमिंटन (25–27 दि.)',
    labelEn: 'Kho-Kho, Table Tennis (20 Dec) & Badminton (25–27 Dec)',
    subtitleHi: 'जूडो (31 दि.), शतरंज व कैरम सहित',
    subtitleEn: 'Plus Judo (31 Dec), Chess & Carrom',
    initialVotes: 136,
  },
];

export const KHEL_GALLERY_PHOTOS: KhelGalleryPhoto[] = [
  {
    id: 'badminton-01-group-banner',
    src: '/assets/badminton/badminton-01-group-banner.jpg',
    category: 'badminton',
    titleHi: 'विधायक कप संभाग स्तरीय बैडमिंटन प्रतियोगिता — पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल व खिलाड़ियों के साथ सामूहिक छायाचित्र',
    titleEn: 'Vidhayak Cup Division Level Badminton — Group Photo with Former Minister of State Hon’ble Shri Jalam Singh Ji Patel & Players',
    eventHi: 'बैडमिंटन हॉल (खेल विभाग), शिवाजी क्रिकेट स्टेडियम, नरसिंहपुर',
    eventEn: 'Badminton Hall (Sports Dept.), Shivaji Cricket Stadium, Narsinghpur',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'badminton-02-guest-welcome',
    src: '/assets/badminton/badminton-02-guest-welcome.jpg',
    category: 'badminton',
    titleHi: 'संभाग स्तरीय बैडमिंटन प्रतियोगिता में पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल का स्वागत एवं सम्मान',
    titleEn: 'Welcome & Felicitation of Former Minister of State Hon’ble Shri Jalam Singh Ji Patel at Badminton Championship',
    eventHi: 'विधायक कप बैडमिंटन · नरसिंहपुर',
    eventEn: 'Vidhayak Cup Badminton · Narsinghpur',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'badminton-03-players-intro',
    src: '/assets/badminton/badminton-03-players-intro.jpg',
    category: 'badminton',
    titleHi: 'पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल द्वारा प्रतिभागी खिलाड़ियों से परिचय एवं उत्साहवर्धन',
    titleEn: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel Meeting & Encouraging Players',
    eventHi: 'बैडमिंटन हॉल (खेल विभाग), शिवाजी क्रिकेट स्टेडियम, नरसिंहपुर',
    eventEn: 'Badminton Hall (Sports Dept.), Shivaji Cricket Stadium, Narsinghpur',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'badminton-04-players-meet',
    src: '/assets/badminton/badminton-04-players-meet.jpg',
    category: 'badminton',
    titleHi: 'पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल का युवा खिलाड़ियों से संवाद व शुभकामनाएँ',
    titleEn: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel Interacting with Young Players',
    eventHi: 'मणिनागेंद्र सिंह फाउंडेशन · विधायक कप बैडमिंटन',
    eventEn: 'Mani Nagendra Singh Foundation · Vidhayak Cup Badminton',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'badminton-05-match-serve',
    src: '/assets/badminton/badminton-05-match-serve.jpg',
    category: 'badminton',
    titleHi: 'इंडोर बैडमिंटन कोर्ट पर रोमांचक मुकाबले का क्षण',
    titleEn: 'Thrilling Match Action Inside the Indoor Badminton Court',
    eventHi: 'संभाग स्तरीय बैडमिंटन प्रतियोगिता · नरसिंहपुर',
    eventEn: 'Division Level Badminton Championship · Narsinghpur',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'badminton-06-match-rally',
    src: '/assets/badminton/badminton-06-match-rally.jpg',
    category: 'badminton',
    titleHi: 'निर्णायक एवं दर्शकों के बीच कोर्ट पर तेज़ बैडमिंटन रैली',
    titleEn: 'Fast-Paced Badminton Rally with Umpire & Officials Courtside',
    eventHi: 'बैडमिंटन हॉल (खेल विभाग), नरसिंहपुर',
    eventEn: 'Badminton Hall (Sports Dept.), Narsinghpur',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'badminton-07-court-action',
    src: '/assets/badminton/badminton-07-court-action.jpg',
    category: 'badminton',
    titleHi: 'प्रतिभागी खिलाड़ियों के उत्साह के बीच चलता हुआ मुकाबला',
    titleEn: 'Competitive Rally Watched by Fellow Athletes Courtside',
    eventHi: 'विधायक कप बैडमिंटन · नरसिंहपुर',
    eventEn: 'Vidhayak Cup Badminton · Narsinghpur',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'badminton-08-stage-guests',
    src: '/assets/badminton/badminton-08-stage-guests.jpg',
    category: 'badminton',
    titleHi: 'आयोजन मंच पर पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल एवं आयोजन समिति सदस्य',
    titleEn: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel & Organizing Committee on Stage',
    eventHi: 'शिवाजी क्रिकेट स्टेडियम, नरसिंहपुर',
    eventEn: 'Shivaji Cricket Stadium, Narsinghpur',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'badminton-09-event-guests',
    src: '/assets/badminton/badminton-09-event-guests.jpg',
    category: 'badminton',
    titleHi: 'मंच से मुकाबलों का अवलोकन करते पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल व नन्हे दर्शक',
    titleEn: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel & Young Spectators Watching Matches',
    eventHi: 'संभाग स्तरीय बैडमिंटन प्रतियोगिता · नरसिंहपुर',
    eventEn: 'Division Level Badminton Championship · Narsinghpur',
    dateHi: '25 दिसंबर 2026',
    dateEn: '25 Dec 2026',
  },
  {
    id: 'tt-01-hall-banner',
    src: '/assets/table-tennis/tt-01-hall-banner.jpg',
    category: 'table-tennis',
    titleHi: 'चर्च ग्राउंड न्यू इंडोर हॉल, नरसिंहपुर — विधायक कप टेबल टेनिस (सीजन 02) आयोजन',
    titleEn: 'Church Ground New Indoor Hall, Narsinghpur — Vidhayak Cup Table Tennis Season 02',
    eventHi: 'राज्य स्तरीय टेबल टेनिस प्रतियोगिता · नरसिंहपुर',
    eventEn: 'State Open Table Tennis · Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'tt-02-girls-match',
    src: '/assets/table-tennis/tt-02-girls-match.jpg',
    category: 'table-tennis',
    isPortrait: true,
    titleHi: 'टेबल क्रमांक 04 पर बालिका वर्ग का रोमांचक टेबल टेनिस मुकाबला',
    titleEn: 'Girls Division Table Tennis Match Action on Table No. 04',
    eventHi: 'विधायक कप टेबल टेनिस · इंडोर हॉल नरसिंहपुर',
    eventEn: 'Vidhayak Cup Table Tennis · Indoor Hall Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'tt-03-multi-table-action',
    src: '/assets/table-tennis/tt-03-multi-table-action.jpg',
    category: 'table-tennis',
    titleHi: 'इंडोर हॉल में एक साथ विभिन्न टेबलों पर खेले गए रोमांचक मुकाबले',
    titleEn: 'Multiple Simultaneous Table Tennis Matches Underway in the Indoor Hall',
    eventHi: 'मणिनागेंद्र सिंह फाउंडेशन एवं सहयोग क्रीड़ा मंडल',
    eventEn: 'Mani Nagendra Singh Foundation & Sahyog Kreeda Mandal',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'tt-04-match-officials',
    src: '/assets/table-tennis/tt-04-match-officials.jpg',
    category: 'table-tennis',
    titleHi: 'निर्णायक मंडल व खिलाड़ियों की सहभागिता के साथ टेबल टेनिस टूर्नामेंट की झलक',
    titleEn: 'Table Tennis Tournament Matches with Referees & Players Across Courts',
    eventHi: 'राज्य स्तरीय टेबल टेनिस (सीजन 02) · नरसिंहपुर',
    eventEn: 'State Open Table Tennis (Season 02) · Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'tt-05-girls-rally',
    src: '/assets/table-tennis/tt-05-girls-rally.jpg',
    category: 'table-tennis',
    isPortrait: true,
    titleHi: 'बालिका वर्ग मुकाबले में तेज़ और सधी हुई रैली का शानदार क्षण',
    titleEn: 'Fast-Paced Rally During Girls Division Match on Table No. 04',
    eventHi: 'विधायक कप टेबल टेनिस प्रतियोगिता 2026',
    eventEn: 'Vidhayak Cup Table Tennis Tournament 2026',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'tt-06-players-spectators',
    src: '/assets/table-tennis/tt-06-players-spectators.jpg',
    category: 'table-tennis',
    titleHi: 'स्कोरबोर्ड एवं मुकाबले का उत्साहपूर्वक अवलोकन करते प्रतिभागी व दर्शक',
    titleEn: 'Young Players & Spectators Watching Matches by the Scoreboard',
    eventHi: 'चर्च ग्राउंड न्यू इंडोर हॉल, नरसिंहपुर',
    eventEn: 'Church Ground New Indoor Hall, Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-01-winners-trophy',
    src: '/assets/khokho/khokho-01-winners-trophy.jpg',
    category: 'khokho',
    titleHi: 'विधायक कप खो-खो 2026-27 — विजेता खिलाड़ियों को ट्रॉफी व स्मृति-चिह्न सम्मान',
    titleEn: 'Vidhayak Cup Kho-Kho 2026-27 — Winning Team with Championship Trophy & Shields',
    eventHi: 'जिला स्तरीय खो-खो प्रतियोगिता · यूनिटी क्लब, नरसिंहपुर',
    eventEn: 'District Level Kho-Kho · Unity Club, Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-02-girls-match',
    src: '/assets/khokho/khokho-02-girls-match.jpg',
    category: 'khokho',
    titleHi: 'रात्रिकालीन दूधिया रोशनी में बालिका वर्ग खो-खो का रोमांचक मुकाबला',
    titleEn: 'Girls Division Kho-Kho Match Action Under Evening Floodlights',
    eventHi: 'जिला स्तरीय खो-खो प्रतियोगिता · यूनिटी क्लब कोर्ट',
    eventEn: 'District Level Kho-Kho · Unity Club Court',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-03-player-intro',
    src: '/assets/khokho/khokho-03-player-intro.jpg',
    category: 'khokho',
    titleHi: 'मुकाबले से पूर्व मुख्य अतिथियों एवं आयोजन पदाधिकारियों द्वारा खिलाड़ियों से परिचय',
    titleEn: 'Pre-Match Player Introduction & Handshake with Dignitaries',
    eventHi: 'विधायक कप खो-खो प्रतियोगिता · नरसिंहपुर',
    eventEn: 'Vidhayak Cup Kho-Kho · Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-04-unity-team',
    src: '/assets/khokho/khokho-04-unity-team.jpg',
    category: 'khokho',
    titleHi: 'यूनिटी खो-खो क्लब परिसर में अतिथियों एवं आयोजकों के साथ टीम की सामूहिक झलक',
    titleEn: 'Team Group Photograph with Guests at Unity Kho-Kho Club Ground',
    eventHi: 'मणिनागेंद्र सिंह फाउंडेशन · नरसिंहपुर',
    eventEn: 'Mani Nagendra Singh Foundation · Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-05-both-teams',
    src: '/assets/khokho/khokho-05-both-teams.jpg',
    category: 'khokho',
    titleHi: 'मुख्य मंच के समक्ष दोनों फाइनलिस्ट दलों व आयोजन समिति का सामूहिक छायाचित्र',
    titleEn: 'Both Finalist Squads with Organizers in Front of Vidhayak Cup Stage',
    eventHi: 'जिला स्तरीय खो-खो प्रतियोगिता · यूनिटी क्लब, नरसिंहपुर',
    eventEn: 'District Level Kho-Kho · Unity Club, Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-06-guest-welcome',
    src: '/assets/khokho/khokho-06-guest-welcome.jpg',
    category: 'khokho',
    titleHi: 'मुख्य मंच पर पुष्पमाला पहनाकर विशिष्ट अतिथियों का आत्मीय स्वागत एवं सम्मान',
    titleEn: 'Warm Garland Welcome of Honored Guest on Main Stage',
    eventHi: 'विधायक कप खो-खो समापन समारोह · नरसिंहपुर',
    eventEn: 'Vidhayak Cup Kho-Kho Closing Ceremony · Narsinghpur',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-07-shield-award',
    src: '/assets/khokho/khokho-07-shield-award.jpg',
    category: 'khokho',
    titleHi: 'उत्कृष्ट प्रदर्शन करने वाले खिलाड़ियों को स्मृति-चिह्न प्रदान करते हुए अतिथिगण',
    titleEn: 'Dignitaries Presenting Memento Shields to Players on Stage',
    eventHi: 'पुरस्कार वितरण समारोह · असेंबली हॉल, यूनिटी क्लब',
    eventEn: 'Award Ceremony · Assembly Hall, Unity Club',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-08-boys-match',
    src: '/assets/khokho/khokho-08-boys-match.jpg',
    category: 'khokho',
    titleHi: 'यूनिटी क्लब मैदान में दर्शकों के उत्साह के बीच बालक वर्ग खो-खो का मुकाबला',
    titleEn: 'Boys Division Kho-Kho Match in Progress with Spectators at Unity Club',
    eventHi: 'नरसिंह खेल महोत्सव 2026-27 · खो-खो',
    eventEn: 'Narsingh Khel Mahotsav 2026-27 · Kho-Kho',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'khokho-09-stage-felicitation',
    src: '/assets/khokho/khokho-09-stage-felicitation.jpg',
    category: 'khokho',
    titleHi: 'समापन अवसर पर अतिथियों, आयोजकों व सम्मानित खिलाड़ियों के साथ यादगार समूह चित्र',
    titleEn: 'Closing Ceremony Felicitation Group Photo with Memento Recipients',
    eventHi: 'विधायक कप खो-खो प्रतियोगिता 2026-27',
    eventEn: 'Vidhayak Cup Kho-Kho Tournament 2026-27',
    dateHi: '20 दिसंबर 2026',
    dateEn: '20 Dec 2026',
  },
  {
    id: 'dangal-01-trophy-finale',
    src: '/assets/aistudio/FB_IMG_1797449974810_b6b047e0.jpg',
    category: 'dangal',
    titleHi: 'रात्रिकालीन महामुकाबले के पश्चात विशाल ईनामी दंगल 2026 ट्रॉफी व अतिथिगण',
    titleEn: 'Floodlit Finale Trophy Ceremony with Guests & Finalist Wrestlers',
    eventHi: 'विशाल ईनामी दंगल · शिवाजी मैदान, नरसिंहपुर',
    eventEn: 'Vishal Inami Dangal · Shivaji Ground, Narsinghpur',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-02-dual-trophies',
    src: '/assets/aistudio/FB_IMG_1797449930581_a89e8a0e.jpg',
    category: 'dangal',
    titleHi: 'मुख्य मंच पर दोनों भव्य ट्रॉफियों एवं पहलवानों का सम्मान समारोह',
    titleEn: 'Stage Felicitation Holding Grand Vishal Inami Dangal 2026 Trophies',
    eventHi: 'विशाल ईनामी दंगल · शिवाजी मैदान, नरसिंहपुर',
    eventEn: 'Vishal Inami Dangal · Shivaji Ground, Narsinghpur',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-03-floodlit-bout',
    src: '/assets/aistudio/FB_IMG_1797449961384_4b507b02.jpg',
    category: 'dangal',
    titleHi: 'रात्रिकालीन दूधिया रोशनी में मिट्टी के अखाड़े पर दमदार कुश्ती मुकाबला',
    titleEn: 'Heavyweight Clay Akhada Clash Under Evening Floodlights',
    eventHi: 'विशाल ईनामी दंगल (87 जोड़े पहलवान)',
    eventEn: 'Vishal Inami Dangal (87 Wrestler Bouts)',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-04-shield-winner',
    src: '/assets/aistudio/FB_IMG_1797449944835_cacb1f30.jpg',
    category: 'dangal',
    titleHi: 'विजेता पहलवान को विधायक कप विशाल ईनामी दंगल शील्ड व मेडल भेंट',
    titleEn: 'Presenting Official Vidhayak Cup Dangal Shield to Winner on Stage',
    eventHi: 'पुरस्कार वितरण समारोह · शिवाजी मैदान',
    eventEn: 'Award Ceremony · Shivaji Ground',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-05-gada-honor',
    src: '/assets/aistudio/FB_IMG_1797449951882_3891cc2f.jpg',
    category: 'dangal',
    isPortrait: true,
    titleHi: 'विजेता पहलवान को गौरवशाली गदा एवं पुष्पमाला से भव्य सम्मान',
    titleEn: 'Ceremonial Golden Mace (Gada) & Garland Honor on Main Stage',
    eventHi: 'पुरस्कार वितरण समारोह · शिवाजी मैदान',
    eventEn: 'Award Ceremony · Shivaji Ground',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-06-arena-wide',
    src: '/assets/aistudio/FB_IMG_1797449959351_dd7c0644.jpg',
    category: 'dangal',
    titleHi: 'पारंपरिक ढोल-नगाड़ों और सैकड़ों दर्शकों के बीच जगमगाता रात्रिकालीन अखाड़ा',
    titleEn: 'Wide Floodlit Clay Akhada Arena with Traditional Dhol & Spectators',
    eventHi: 'नरसिंह खेल महोत्सव 2026 · विशाल ईनामी दंगल',
    eventEn: 'Narsingh Khel Mahotsav 2026 · Dangal',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-07-trophy-lift',
    src: '/assets/aistudio/FB_IMG_1797449924187_cf9071f8.jpg',
    category: 'dangal',
    titleHi: 'मंच पर विशाल ईनामी दंगल 2026 चैंपियनशिप ट्रॉफी का विजयोत्सव',
    titleEn: 'Celebrating with Grand Vishal Inami Dangal 2026 Championship Trophy',
    eventHi: 'मणिनागेंद्र सिंह फाउंडेशन · नरसिंहपुर',
    eventEn: 'Mani Nagendra Singh Foundation · Narsinghpur',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-08-day-action',
    src: '/assets/aistudio/FB_IMG_1797449981154_c46eaf75.jpg',
    category: 'dangal',
    isPortrait: true,
    titleHi: 'मिट्टी के अखाड़े में कुश्ती कला और दमखम का रोमांचक प्रदर्शन',
    titleEn: 'Action Grappling & Traditional Mat Technique in Clay Akhada',
    eventHi: 'विशाल ईनामी दंगल (87 जोड़े मुकाबले)',
    eventEn: 'Vishal Inami Dangal (87 Bouts)',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-09-youth-shield',
    src: '/assets/aistudio/FB_IMG_1797449919824_1ee77f08.jpg',
    category: 'dangal',
    titleHi: 'उत्कृष्ट प्रदर्शन करने वाले युवा पहलवान को शील्ड व सम्मान प्रदान करते हुए अतिथिगण',
    titleEn: 'Honoring Rising Wrestler with Official Dangal Shield on Stage',
    eventHi: 'शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर',
    eventEn: 'Shivaji Ground (Church Ground), Narsinghpur',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-10-cup-medal',
    src: '/assets/aistudio/FB_IMG_1797449910140_4b2d0ed0.jpg',
    category: 'dangal',
    titleHi: '07 दिसम्बर 2026 मुख्य मंच पर विजेता पहलवान को कप व मेडल से सम्मान',
    titleEn: 'Cup & Medal Presentation to Champion Wrestler (7 December 2026)',
    eventHi: 'विधायक कप विशाल ईनामी दंगल',
    eventEn: 'Vidhayak Cup Vishal Inami Dangal',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-11-night-grip',
    src: '/assets/aistudio/FB_IMG_1797449956001_78d63376.jpg',
    category: 'dangal',
    titleHi: 'कांटे की टक्कर — रात्रिकालीन दंगल में अखाड़ा निर्णायकों व दर्शकों का उत्साह',
    titleEn: 'Intense Grappling Lock-up Watched Closely by Akhada Officials',
    eventHi: 'विशाल ईनामी दंगल · शिवाजी मैदान',
    eventEn: 'Vishal Inami Dangal · Shivaji Ground',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-12-crowd',
    src: '/assets/aistudio/FB_IMG_1797449970788_ed0e9e3b.jpg',
    category: 'dangal',
    titleHi: 'शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर में दंगल देखने उमड़ा विशाल जनसैलाब',
    titleEn: 'Thousands of Spectators Packed Around Shivaji Ground Wrestling Arena',
    eventHi: 'नरसिंह खेल महोत्सव 2026 · दर्शक दीर्घा',
    eventEn: 'Narsingh Khel Mahotsav 2026 · Spectators',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-13-ustad-bout',
    src: '/assets/aistudio/FB_IMG_1797449977935_09afb878.jpg',
    category: 'dangal',
    isPortrait: true,
    titleHi: 'अखाड़ा उस्तादों एवं निर्णायकों की देखरेख में अनुशासित पारंपरिक कुश्ती मुकाबला',
    titleEn: 'Disciplined Bout Officiated by Akhada Mentors & Referees',
    eventHi: 'विशाल ईनामी दंगल (संस्कार व मर्यादा)',
    eventEn: 'Vishal Inami Dangal (Akhada Tradition)',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'dangal-14-closing-memory',
    src: '/assets/aistudio/FB_IMG_1797449916133_beeb462f.jpg',
    category: 'dangal',
    titleHi: 'आयोजन समिति, निर्णायकों एवं विजेता पहलवानों के साथ दंगल समापन की यादगार झलक',
    titleEn: 'Memorable Closing Ceremony Group Photo in the Clay Akhada',
    eventHi: 'मणिनागेंद्र सिंह फाउंडेशन · नरसिंहपुर',
    eventEn: 'Mani Nagendra Singh Foundation · Narsinghpur',
    dateHi: '7 दिसंबर 2026',
    dateEn: '7 Dec 2026',
  },
  {
    id: 'gal-hockey',
    src: '/assets/aistudio/928941235_1636054541182953_7488205408113983101_n_3a1da2bb.jpg',
    category: 'hockey',
    titleHi: 'राज्य स्तरीय हॉकी टूर्नामेंट — रोमांचक मैदानी झलकियाँ',
    titleEn: 'State Level Hockey Tournament — Matchday Action',
    eventHi: 'राज्य स्तरीय हॉकी टूर्नामेंट · नरसिंहपुर',
    eventEn: 'State Level Hockey Tournament · Narsinghpur',
    dateHi: '9–13 दिसंबर 2026',
    dateEn: '9–13 Dec 2026',
  },
  {
    id: 'gal-arena',
    src: FOUNDATION_IMAGES.sports,
    category: 'khel',
    titleHi: 'नरसिंहपुर एवं गोटेगांव खेल परिसर — खिलाड़ी प्रशिक्षण व प्रोत्साहन',
    titleEn: 'Narsinghpur & Gotegaon Sports Complex — Athlete Training',
    eventHi: 'नरसिंह खेल महोत्सव 2026-27',
    eventEn: 'Narsingh Khel Mahotsav 2026-27',
    dateHi: 'दिसंबर 2026 – जनवरी 2027',
    dateEn: 'Dec 2026 – Jan 2027',
  },
  {
    id: 'gal-sainik',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_5.31.55_PM_098f350f.jpeg',
    category: 'khel',
    titleHi: 'मणिनागेंद्र सिंह सैनिक स्कूल एवं युवा प्रतिभा प्रोत्साहन पहल',
    titleEn: 'Mani Nagendra Singh Sainik School & Youth Sports Outreach',
    eventHi: 'मणिनागेंद्र सिंह फाउंडेशन',
    eventEn: 'Mani Nagendra Singh Foundation',
    dateHi: 'गोटेगांव · नरसिंहपुर',
    dateEn: 'Gotegaon · Narsinghpur',
  },
];

export const LIVE_BROADCAST_SLOTS: LiveBroadcastSlot[] = [
  {
    id: 'stream-volleyball',
    matchHi: 'राज्य स्तरीय सीनियर वॉलीबॉल — मुख्य कोर्ट लाइव प्रसारण',
    matchEn: 'State Level Senior Volleyball — Center Court Live Broadcast',
    scheduleHi: '2 से 4 जनवरी 2027 · सायं फ्लडलाइट मुकाबले',
    scheduleEn: '2–4 Jan 2027 · Evening Floodlit Fixtures',
    channelStatusHi: 'शेड्यूल प्रसारण',
    channelStatusEn: 'Scheduled Stream',
    youtubeUrl: KHEL_VENUE_INFO.youtubeChannelUrl,
  },
  {
    id: 'stream-women-cricket',
    matchHi: 'राज्य स्तरीय लेदर बॉल महिला क्रिकेट — लाइव प्रसारण',
    matchEn: 'State Level Women Leather Ball Cricket — Live Broadcast',
    scheduleHi: '6 से 10 जनवरी 2027 · नरसिंहपुर मुख्य क्रिकेट ग्राउंड',
    scheduleEn: '6–10 Jan 2027 · Narsinghpur Main Cricket Ground',
    channelStatusHi: 'आगामी लाइव',
    channelStatusEn: 'Upcoming Live',
    youtubeUrl: KHEL_VENUE_INFO.youtubeChannelUrl,
  },
  {
    id: 'stream-cricket',
    matchHi: 'अखिल भारतीय लेदर बॉल क्रिकेट — प्रातः 9:00 बजे से लाइव',
    matchEn: 'All India Leather Ball Cricket — Live from 9:00 AM',
    scheduleHi: '11 से 17 जनवरी 2027 · नरसिंहपुर मुख्य क्रिकेट ग्राउंड',
    scheduleEn: '11–17 Jan 2027 · Narsinghpur Main Cricket Ground',
    channelStatusHi: 'आगामी लाइव',
    channelStatusEn: 'Upcoming Live',
    youtubeUrl: KHEL_VENUE_INFO.youtubeChannelUrl,
  },
  {
    id: 'stream-highlights',
    matchHi: 'राज्य स्तरीय हॉकी व इनामी दंगल — मुख्य झलकियाँ',
    matchEn: 'State Hockey & Prize Dangal — Official Match Highlights',
    scheduleHi: 'संपन्न मुकाबले · दिसंबर 2026 रीप्ले उपलब्ध',
    scheduleEn: 'Concluded Events · Dec 2026 Replays Available',
    channelStatusHi: 'रीप्ले उपलब्ध',
    channelStatusEn: 'Replay Ready',
    youtubeUrl: KHEL_VENUE_INFO.youtubeChannelUrl,
  },
];

export function getCurrentIstDateTime(now: Date = new Date()): { dateStr: string; hour: number } {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const map: Record<string, string> = {};
    for (const part of parts) {
      map[part.type] = part.value;
    }
    const dateStr = `${map.year}-${map.month}-${map.day}`;
    const rawHour = Number(map.hour);
    const hour = Number.isFinite(rawHour) ? rawHour % 24 : 0;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return { dateStr, hour };
    }
  } catch {
    // Fallback below if Intl timeZone is unavailable
  }

  const istDate = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return {
    dateStr: istDate.toISOString().slice(0, 10),
    hour: istDate.getUTCHours(),
  };
}

export function getEffectiveTournamentStatus(
  tournament: KhelTournament,
  now: Date = new Date()
): TournamentStatus {
  if (tournament.status === 'completed') {
    return 'completed';
  }
  const { dateStr, hour } = getCurrentIstDateTime(now);
  if (dateStr > tournament.endDate) {
    return 'completed';
  }
  const cutoffHour = tournament.endHourIst ?? 18;
  if (dateStr === tournament.endDate && hour >= cutoffHour) {
    return 'completed';
  }
  if (tournament.startDate && dateStr >= tournament.startDate) {
    return 'ongoing';
  }
  return tournament.status === 'ongoing' && !tournament.startDate ? 'ongoing' : 'upcoming';
}

export function getTournamentsWithEffectiveStatus(now: Date = new Date()): KhelTournament[] {
  return KHEL_TOURNAMENTS.map((tournament) => {
    const effectiveStatus = getEffectiveTournamentStatus(tournament, now);
    if (effectiveStatus === tournament.status) return tournament;
    return {
      ...tournament,
      status: effectiveStatus,
    };
  });
}
