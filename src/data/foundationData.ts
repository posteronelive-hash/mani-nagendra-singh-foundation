export type PillarId = 'education' | 'healthcare' | 'sports' | 'environment' | 'social';

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  labelEn: string;
  labelHi: string;
  contextEn: string;
  contextHi: string;
  accent?: 'saffron' | 'emerald' | 'navy';
}

export interface CorePillar {
  id: PillarId;
  index: string;
  shortLabelEn: string;
  shortLabelHi: string;
  titleEn: string;
  titleHi: string;
  image: string;
  imageCaptionEn: string;
  imageCaptionHi: string;
  summaryEn: string;
  summaryHi: string;
  accentColor: 'saffron' | 'navy' | 'emerald';
  highlights: {
    titleEn: string;
    titleHi: string;
    detailEn: string;
    detailHi: string;
  }[];
  keyStatEn: string;
  keyStatHi: string;
}

export interface InitiativeItem {
  id: string;
  serialNo: number;
  titleEn: string;
  titleHi: string;
  pillar: PillarId;
  year: 2023 | 2024 | 2025 | 2026;
  dateLabel: string;
  dateLabelHi: string;
  location: string;
  impactFigure: string;
  summaryEn: string;
  summaryHi: string;
  image?: string;
  gallery?: string[];
  imageFit?: 'cover' | 'contain';
  photoSlotLabel: string;
}

export interface OngoingServiceCategory {
  id: string;
  pillar: PillarId;
  titleEn: string;
  titleHi: string;
  pointsEn: string[];
  pointsHi: string[];
}

export interface LeaderProfile {
  name: string;
  nameHi?: string;
  designationEn: string;
  designationHi: string;
  credential?: string;
  credentialHi?: string;
  initials: string;
  photo?: string;
  tier: 'principal' | 'executive';
}

export interface CalendarMilestone {
  id: string;
  monthLabelEn: string;
  monthLabelHi: string;
  dateWindow: string;
  dateWindowHi: string;
  titleEn: string;
  titleHi: string;
  pillar: PillarId;
  location: string;
  locationHi: string;
  summaryEn: string;
  summaryHi: string;
  scheduleItems: string[];
  scheduleItemsHi: string[];
}

export interface BankAccountInfo {
  id: string;
  purposeEn: string;
  purposeHi: string;
  accountName: string;
  bankName: string;
  bankNameHi: string;
  branch: string;
  branchHi: string;
  accountNumber: string;
  ifsc: string;
  noteEn: string;
  noteHi: string;
}

export const FOUNDATION_LOGO =
  '/assets/aistudio/WhatsApp_Image_2026-12-10_at_4.23.12_PM_6bf60cf2.jpeg';

export const FOUNDATION_IMAGES = {
  hero: '/src/assets/images/hero_narmada_seva_1796897731565.jpg',
  education: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_5.31.55_PM_098f350f.jpeg',
  healthcare: '/src/assets/images/pillar_medical_camp_1796897728945.jpg',
  sports: '/assets/aistudio/484861638_1205995450892084_8751170082565743224_n_53d4cb8b.jpg',
  environment: '/src/assets/images/pillar_river_rejuvenation_1796897732254.jpg',
  social: '/src/assets/images/pillar_cultural_heritage_1796897732952.jpg',
  proKabaddi: '/assets/aistudio/605715732_122252763074385753_2634629670655701984_n_6ed56628.jpg',
  hockey: '/assets/aistudio/928941235_1636054541182953_7488205408113983101_n_3a1da2bb.jpg',
  dangal: '/assets/aistudio/FB_IMG_1797449974810_b6b047e0.jpg',
  plantation: '/src/assets/images/green_gotegaon_plantation_1797298889460.jpg',
} as const;

export const MEMORIAL_TRIBUTE = {
  nameEn: "Shri Mani Nagendra Singh Patel ('Monu Bhaiya')",
  nameHi: "श्री मणिनागेंद्र सिंह पटेल ('मोनू भैया')",
  kickerEn: 'Eternal Inspiration',
  kickerHi: 'कीर्ति शेष',
  captionEn:
    "Whose vision of selfless service, youth empowerment, and rural upliftment continues to guide every initiative of Mani Nagendra Singh Foundation.",
  captionHi:
    "जनसेवा, युवा सशक्तिकरण और ग्रामीण उत्थान का जिनका संकल्प आज भी फाउंडेशन के हर कार्य की नींव है।",
} as const;

export const ORGANIZATION_INFO = {
  nameEn: 'Mani Nagendra Singh Foundation',
  nameHi: 'मणिनागेंद्र सिंह फाउंडेशन',
  taglineEn: 'Dedicated to Service, Values & Sustainable Social Transformation',
  taglineHi: 'सेवा, संस्कार और समाज उत्थान का संकल्प',
  established: '25 May 2023',
  establishedHi: '25 मई 2023',
  establishedAct: 'Registered under MP Societies Registration Act, 1973',
  establishedActHi: 'मध्य प्रदेश सोसाइटी रजिस्ट्रीकरण अधिनियम, 1973 के अंतर्गत पंजीकृत',
  registrationNo: '04/16/02/23212/23',
  nitiAayogId: 'MP2023/0374393',
  taxStatus: 'Section 12A & 80G Income Tax Exempt',
  taxStatusHi: 'आयकर धारा 12A एवं 80G के अंतर्गत कर-मुक्त पंजीकृत संस्था',
  address:
    'Unit No. 01, Nehru Ward, In Front of Shridev Thakur Baba Temple, Gotegaon, Tehsil Gotegaon, District Narsinghpur, Madhya Pradesh - 487118',
  addressHi:
    'यूनिट क्रमांक 01, नेहरू वार्ड, श्रीदेव ठाकुर बाबा मंदिर के सामने, गोटेगांव, तहसील गोटेगांव, जिला नरसिंहपुर, मध्य प्रदेश - 487118',
  phones: ['+91 9425467999', '+91 7723888999', '+91 8359807175'],
  whatsappNumber: '919425467999',
  whatsappDisplay: '+91 9425467999',
  email: 'maninagendrasinghfoundation@gmail.com',
  domain: 'www.maninagendrasinghfoundation.in',
  socialHandle: '@maninagendrasinghfoundation',
  facebookUrl: 'https://www.facebook.com/monupatel999/',
  facebookHandle: '@monupatel999',
  instagramUrl: 'https://www.instagram.com/mani.nagendrasinghfoundation/',
  xUrl: 'https://x.com/MANINAGENDRFOUN',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'patients',
    value: 17500,
    suffix: '+',
    labelEn: 'Patients Treated',
    labelHi: 'लाभान्वित मरीज',
    contextEn: 'Free Mega Medical & Eye Camps (Gotegaon, Kareli & Damoh)',
    contextHi: 'निःशुल्क स्वास्थ्य एवं नेत्र शिविर (गोटेगांव, करेली एवं दमोह)',
    accent: 'saffron',
  },
  {
    id: 'river',
    value: 6,
    suffix: ' KM',
    labelEn: 'Singri River Rejuvenated',
    labelHi: 'सींगरी नदी पुनर्जीवन',
    contextEn: '₹9.5+ Lakh Community Dredging & Water Flow Revival up to Samanapur',
    contextHi: '₹9.5+ लाख जनभागीदारी परियोजना (समनापुर तक जल प्रवाह)',
    accent: 'emerald',
  },
  {
    id: 'members',
    value: 190,
    suffix: '+',
    labelEn: 'Dedicated Members',
    labelHi: 'समर्पित सदस्य',
    contextEn: 'Active Volunteers & Patrons Across District Narsinghpur',
    contextHi: 'नरसिंहपुर जिले में सक्रिय सेवाभावी सदस्य एवं स्वयंसेवक',
    accent: 'navy',
  },
  {
    id: 'students',
    value: 69,
    suffix: '+',
    labelEn: 'Major Ground Initiatives',
    labelHi: 'क्रमवार सेवा प्रकल्प',
    contextEn: 'Documented Programs Completed from May 2023 to May 2026',
    contextHi: 'मई 2023 से मई 2026 तक संपन्न प्रमुख सामाजिक, शैक्षणिक व खेल कार्य',
    accent: 'saffron',
  },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    id: 'education',
    index: '01',
    shortLabelEn: 'Education & Youth',
    shortLabelHi: 'शिक्षा एवं छात्र कल्याण',
    titleEn: 'Education & Youth Empowerment',
    titleHi: 'शिक्षा एवं छात्र कल्याण',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_5.31.55_PM_098f350f.jpeg',
    imageCaptionEn:
      'Mani Nagendra Singh Sainik School — Inaugurated 28 June 2025 on Shri Prahlad Singh Patel Ji’s Birthday (10.5-acre campus)',
    imageCaptionHi:
      'मणिनागेंद्र सिंह सैनिक स्कूल — 28 जून 2025 को श्री प्रहलाद सिंह पटेल जी के जन्मदिवस के अवसर पर 10.5 एकड़ परिसर में शुभारंभ',
    summaryEn:
      'Building disciplined, world-class educational institutions and free competitive coaching pathways so rural youth in Narsinghpur excel at state and national levels.',
    summaryHi:
      'ग्रामीण अंचल के युवाओं को अनुशासित, गुणवत्तापूर्ण शिक्षा एवं निःशुल्क प्रतियोगी परीक्षा मार्गदर्शन उपलब्ध कराना ताकि वे राज्य व राष्ट्र स्तर पर अग्रणी बनें।',
    accentColor: 'navy',
    keyStatEn: '10.5-Acre Campus (28 June 2025) · 42+ Govt. Exam Selections · 800+ Gita Copies',
    keyStatHi: '10.5 एकड़ परिसर (28 जून 2025) · 42+ शासकीय चयन · 800+ श्रीमद्भगवद्गीता वितरण',
    highlights: [
      {
        titleEn: 'Mani Nagendra Singh Sainik School (Gotegaon)',
        titleHi: 'मणिनागेंद्र सिंह सैनिक स्कूल (गोटेगांव)',
        detailEn:
          'Inaugurated on 28 June 2025 on the auspicious occasion of Shri Prahlad Singh Patel Ji’s birthday on a 10.5-acre campus along Gotegaon-Lathgaon Bypass fostering CBSE academics, military-grade discipline, SSB obstacle training, and national ethos. Currently in its 2nd academic year, admissions are open up to Class 7.',
        detailHi:
          '28 जून 2025 को श्री प्रहलाद सिंह पटेल जी के जन्मदिवस के पावन अवसर पर गोटेगांव-लठगांव बायपास स्थित 10.5 एकड़ परिसर में शुभारंभ — सीबीएसई पाठ्यक्रम, अनुशासन, एसएसबी ऑब्स्टेकल प्रशिक्षण और राष्ट्रनिष्ठा का केंद्र। वर्तमान में विद्यालय के दूसरे शैक्षणिक वर्ष में अभी कक्षा 7वीं तक ही प्रवेश उपलब्ध हैं।',
      },
      {
        titleEn: 'Vidhayak Pathshala (Free Competitive Exam Coaching)',
        titleHi: 'विधायक पाठशाला (निःशुल्क प्रतियोगी परीक्षा तैयारी केंद्र)',
        detailEn:
          'Structured free preparation for MPPSC, MP Police, SSC, and Banking examinations across Kareli and Narsinghpur centers, achieving 42 government selections in its inaugural year.',
        detailHi:
          'करेली व नरसिंहपुर में एमपीपीएससी, म.प्र. पुलिस, एसएससी एवं बैंकिंग की निःशुल्क कोचिंग, जिसके प्रथम वर्ष में ही 42 विद्यार्थियों का चयन हुआ।',
      },
      {
        titleEn: 'Merit Felicitation, Fee Support & Cultural Values',
        titleHi: 'प्रतिभा सम्मान, शुल्क सहयोग एवं श्रीमद्भगवद्गीता वितरण',
        detailEn:
          'Annual felicitation of Class 10th and 12th board toppers, full tuition and study-material assistance for underprivileged students, and distribution of Shrimad Bhagavad Gita to 800+ students.',
        detailHi:
          'कक्षा 10वीं व 12वीं के मेधावी विद्यार्थियों का वार्षिक सम्मान, निर्धन छात्रों की फीस व अध्ययन सामग्री का वहन तथा 800+ छात्रों को श्रीमद्भगवद्गीता वितरण।',
      },
    ],
  },
  {
    id: 'healthcare',
    index: '02',
    shortLabelEn: 'Healthcare & Relief',
    shortLabelHi: 'स्वास्थ्य एवं चिकित्सा सेवा',
    titleEn: 'Healthcare & Medical Relief',
    titleHi: 'स्वास्थ्य एवं चिकित्सा सेवा',
    image: FOUNDATION_IMAGES.healthcare,
    imageCaptionEn:
      'Free mega multi-specialty health, osteopathy, and cataract eye screening camps across Narsinghpur & Damoh',
    imageCaptionHi:
      'नरसिंहपुर एवं दमोह में आयोजित निःशुल्क बहु-विशेषज्ञ स्वास्थ्य, ऑस्टियोपैथी एवं नेत्र शिविर',
    summaryEn:
      'Delivering specialist medical consultations, sight-restoring eye camps, drug-free osteopathy care, blood donation drives, and free oxygen concentrators to citizens in need.',
    summaryHi:
      'ग्रामीण परिवारों तक विशेषज्ञ चिकित्सकों की सेवाएं, निःशुल्क नेत्र व ऑस्टियोपैथी शिविर, विशाल रक्तदान अभियान एवं निःशुल्क ऑक्सीजन कंसंट्रेटर सहायता पहुँचाना।',
    accentColor: 'saffron',
    keyStatEn: '17,500+ Patients Treated · AYUSH Osteopathy Camp · Free Oxygen Concentrator Bank',
    keyStatHi: '17,500+ लाभान्वित मरीज · आयुष ऑस्टियोपैथी शिविर · निःशुल्क ऑक्सीजन कंसंट्रेटर बैंक',
    highlights: [
      {
        titleEn: 'Mega Free Health & Cataract Eye Camps',
        titleHi: 'मेगा निःशुल्क स्वास्थ्य एवं नेत्र शिविर',
        detailEn:
          'Large-scale free multi-specialty health and eye camps across Gotegaon (New Mandi), Kareli (11,700+ patients), and Damoh (5,995+ patients) in collaboration with specialist hospitals.',
        detailHi:
          'विशेषज्ञ अस्पतालों के सहयोग से नई मंडी गोटेगांव, करेली (11,700+ मरीज) एवं दमोह (5,995+ मरीज) में विशाल निःशुल्क स्वास्थ्य एवं नेत्र शिविर।',
      },
      {
        titleEn: 'Osteopathy Pain-Relief & Women’s Health Camps',
        titleHi: 'ऑस्टियोपैथी दर्द निवारण एवं महिला स्वास्थ्य अभियान',
        detailEn:
          'Free Osteopathy pain-relief camp at AYUSH Hospital Narsinghpur (22 March 2025) alongside dedicated women’s health consultation camps (23 Feb 2025) and New Year health camps.',
        detailHi:
          'आयुष चिकित्सालय नरसिंहपुर में निःशुल्क ऑस्टियोपैथी दर्द निवारक शिविर (22 मार्च 2025) तथा विशेष महिला स्वास्थ्य अभियान व परामर्श शिविर।',
      },
      {
        titleEn: 'Blood Donation Drives & Free Oxygen Concentrator Bank',
        titleHi: 'विशाल रक्तदान शिविर एवं निःशुल्क ऑक्सीजन कंसंट्रेटर बैंक',
        detailEn:
          'Major blood donation camps on 17 September (with Sahyog Kreeda Mandal), 27 December, and 1 May, supported by free Oxygen Concentrators provided to local citizens in emergencies.',
        detailHi:
          '17 सितंबर (सहयोग क्रीड़ा मंडल के साथ), 27 दिसंबर एवं 1 मई को विशाल रक्तदान शिविर तथा नागरिकों हेतु आवश्यकता अनुसार निःशुल्क ऑक्सीजन कंसंट्रेटर।',
      },
    ],
  },
  {
    id: 'sports',
    index: '03',
    shortLabelEn: 'Sports & Talent',
    shortLabelHi: 'खेल एवं युवा विकास',
    titleEn: 'Sports & Rural Talent Development',
    titleHi: 'खेल एवं युवा विकास',
    image: '/assets/aistudio/484861638_1205995450892084_8751170082565743224_n_53d4cb8b.jpg',
    imageCaptionEn:
      'All India Pro Kabaddi Tournament & Annual Summer Kabaddi Camps — Sahyog Kreeda Mandal Gotegaon',
    imageCaptionHi:
      'ऑल इंडिया प्रो कबड्डी टूर्नामेंट एवं वार्षिक ग्रीष्मकालीन कबड्डी शिविर — सहयोग क्रीड़ा मंडल गोटेगांव',
    summaryEn:
      'Nurturing rural sporting excellence through national-caliber residential coaching, state-level championships, women’s night cricket, traditional equestrian events, and direct athlete grants.',
    summaryHi:
      'राष्ट्रीय स्तर के आवासीय प्रशिक्षण, राज्य स्तरीय चैंपियनशिप, महिला रात्रिकालीन क्रिकेट, पारंपरिक अश्व प्रतियोगिताओं एवं प्रत्यक्ष आर्थिक सहायता द्वारा ग्रामीण प्रतिभाओं को मंच देना।',
    accentColor: 'saffron',
    keyStatEn: 'Neer Gulia Academy Camps (2023–25) · 58th State Kho-Kho · Sindoor Cup Season 1',
    keyStatHi: 'नीर गुलिया अकादमी शिविर · 58वीं राज्य खो-खो · सिंदूर कप सीज़न-1',
    highlights: [
      {
        titleEn: 'Annual Summer Kabaddi Camp & Swimming Initiative',
        titleHi: 'वार्षिक ग्रीष्मकालीन कबड्डी प्रशिक्षण शिविर एवं तैराकी पहल',
        detailEn:
          'Consecutive summer kabaddi camps (2023, 2024, 2025) for youth ages 14–19 coached by Neer Gulia Academy (Sonipat, Haryana) with free food & lodging, plus swimming facilities for children.',
        detailHi:
          'नीर गुलिया अकादमी (सोनीपत) के सहयोग से 2023, 2024 व 2025 में 14 से 19 वर्षीय युवाओं हेतु आवासीय कबड्डी शिविर तथा बच्चों के लिए तैराकी सुविधा।',
      },
      {
        titleEn: 'State Championships, Unity Cup & Sindoor Cup Women’s Cricket',
        titleHi: 'राज्य स्तरीय स्पर्धाएं, यूनिटी कप एवं सिंदूर कप महिला क्रिकेट',
        detailEn:
          '58th State Senior Open Kho-Kho, State Junior Volleyball, 5-Day State Hockey, Zinda Dil Cup (₹31,000 award), Sindoor Cup Season 1 Women’s Night Cricket, Unity Cup, and horse/buggy races.',
        detailHi:
          '58वीं राज्य खो-खो, राज्य जूनियर वॉलीबॉल, 5 दिवसीय राज्य हॉकी, जिंदा दिल कप (₹31,000), सिंदूर कप महिला रात्रिकालीन क्रिकेट, यूनिटी कप व अश्व/तांगा दौड़।',
      },
      {
        titleEn: 'Direct Financial Support to Elite Athletes',
        titleHi: 'प्रतिभाशाली खिलाड़ियों को प्रत्यक्ष आर्थिक सहयोग',
        detailEn:
          'Awarded ₹15,000 grant to MP State 3000m Gold Medalist runner Pushpendra Paraswal (Sahyog Kreeda Mandal) for national prep, and financial support to rifle shooter Ms. Pratigya Patel.',
        detailHi:
          '3000 मीटर गोल्ड मेडलिस्ट धावक पुष्पेंद्र परसवाल को राष्ट्रीय तैयारी हेतु ₹15,000 सहयोग राशि तथा राइफल शूटर सुश्री प्रतिज्ञा पटेल को आर्थिक सहायता।',
      },
    ],
  },
  {
    id: 'environment',
    index: '04',
    shortLabelEn: 'Environment & Rivers',
    shortLabelHi: 'पर्यावरण एवं जल संरक्षण',
    titleEn: 'Environment, River Conservation & Gau Seva',
    titleHi: 'पर्यावरण, जल संरक्षण एवं गौसेवा',
    image: FOUNDATION_IMAGES.environment,
    imageCaptionEn:
      '6 KM Singri River Rejuvenation (₹9.5 Lakh project, May 2025) restoring perennial flow up to Samanapur',
    imageCaptionHi:
      'सींगरी नदी पुनरुद्धार अभियान (मई 2025, ₹9.5 लाख) — समनापुर तक 6 किमी जल प्रवाह का पुनर्स्थापन',
    summaryEn:
      'Leading community-funded river restoration, preserving the sanctity of Maa Narmada ghats from Amarkantak to Barman, planting native groves, and safeguarding indigenous cattle.',
    summaryHi:
      'जनसहयोग से नदियों का पुनरुद्धार, अमरकंटक से बरमान तक माँ नर्मदा के घाटों की स्वच्छता, महापुरुषों की जयंती पर वृक्षारोपण एवं गौवंश संरक्षण के प्रति समर्पित कार्य।',
    accentColor: 'emerald',
    keyStatEn: '6 KM Singri River (₹9.5 Lakh) · Amarkantak & Mahadev Pipariya · Barman Ghat High-Mast',
    keyStatHi: '6 किमी सींगरी नदी (₹9.5 लाख) · अमरकंटक व महादेव पिपरिया · बरमान घाट हाई-मास्ट',
    highlights: [
      {
        titleEn: 'Singri River Rejuvenation Campaign (23–24 May 2025)',
        titleHi: 'सींगरी नदी पुनरुद्धार अभियान (23–24 मई 2025)',
        detailEn:
          'Invested approximately ₹9.5 Lakh in community-led dredging and revival across a 6 km stretch of Singri River, successfully restoring natural water flow up to the Samanapur region.',
        detailHi:
          'लगभग ₹9.5 लाख के व्यय व जनसहभागिता से 6 किमी सींगरी नदी का पुनर्जीवन कार्य पूर्ण किया गया, जिससे समनापुर क्षेत्र तक जल प्रवाह पुनः प्रारंभ हुआ।',
      },
      {
        titleEn: 'Maa Narmada Cleanliness & Barman Ghat High-Mast Restoration',
        titleHi: 'माँ नर्मदा सफाई अभियान एवं बरमान घाट हाई-मास्ट सुधार',
        detailEn:
          'Recurring ghat cleanliness & pujan drives at Amarkantak (Mai Ki Bagia) and Mahadev Pipariya Ghat (2023–2025), plus high-mast pole restoration at Barman Ghat (4 Jan 2025).',
        detailHi:
          'अमरकंटक (माई की बगिया) व महादेव पिपरिया घाट पर निरंतर स्वच्छता अभियान (2023–2025) तथा 4 जनवरी 2025 को बरमान घाट हाई-मास्ट पोल सुधार कार्य।',
      },
      {
        titleEn: 'Gau Seva, Reflective Belts & Tree Plantation Drives',
        titleHi: 'गौसेवा रेडियम बेल्ट, गौ-संरक्षक संगोष्ठी एवं वृक्षारोपण',
        detailEn:
          'Reflective safety belt drives for stray cattle (25 Sept 2024), Gau Sanrakshak seminars (26 Dec), and regular tree plantation campaigns including at Sainik School campus.',
        detailHi:
          'गौमाता की सड़क सुरक्षा हेतु रेडियम बेल्ट अभियान (25 सितंबर 2024), गौ-संरक्षक संगोष्ठी तथा सैनिक स्कूल सहित विभिन्न स्थानों पर सघन वृक्षारोपण।',
      },
    ],
  },
  {
    id: 'social',
    index: '05',
    shortLabelEn: 'Social & Heritage',
    shortLabelHi: 'सामाजिक सेवा एवं संस्कृति',
    titleEn: 'Social Welfare & Cultural Heritage',
    titleHi: 'सामाजिक सेवा एवं संस्कृति',
    image: FOUNDATION_IMAGES.social,
    imageCaptionEn:
      'Narsingh Temple renovation (₹12 Lakh), Martyr tributes, Kajliyan Bhandara & cultural conventions',
    imageCaptionHi:
      '₹12 लाख से नरसिंह मंदिर जीर्णोद्धार, शहीद सम्मान, कजलियां भंडारा एवं सांस्कृतिक उत्सव',
    summaryEn:
      'Standing beside families in crisis, restoring sacred community heritage, honoring national martyrs, empowering women & Anganwadis, and celebrating cultural unity.',
    summaryHi:
      'आपदा राहत, ₹12 लाख से नरसिंह मंदिर जीर्णोद्धार, अमर शहीद परिवार सम्मान, नारी शक्ति व आंगनवाड़ी सहयोग तथा लोक संस्कृति एवं आध्यात्मिक परंपराओं का संवर्धन।',
    accentColor: 'navy',
    keyStatEn: '₹12 Lakh Narsingh Temple Work · ₹1 Lakh Martyr Family Aid · Flood & Winter Relief',
    keyStatHi: '₹12 लाख नरसिंह मंदिर जीर्णोद्धार · ₹1 लाख शहीद परिवार सहायता · बाढ़ व शीतकालीन राहत',
    highlights: [
      {
        titleEn: 'Narsingh Temple Renovation (₹12 Lakh) & Martyr Tribute (₹1 Lakh)',
        titleHi: 'नरसिंह मंदिर जीर्णोद्धार (₹12 लाख) एवं अमर शहीद सम्मान (₹1 लाख)',
        detailEn:
          'Executed ₹12 Lakh renovation and construction at Narsingh Temple, and presented ₹1 Lakh financial tribute to martyr Ashish Sharma’s family at Netaji Subhash Chandra Bose Stadium (28 Dec 2025).',
        detailHi:
          '₹12 लाख की लागत से नरसिंह मंदिर जीर्णोद्धार एवं निर्माण कार्य तथा 28 दिसंबर 2025 को अमर शहीद आशीष शर्मा के परिवार को ₹1 लाख सम्मान राशि।',
      },
      {
        titleEn: 'Flood Relief, Winter Warmth, Anganwadi & Mass Marriage Support',
        titleHi: 'आपदा राहत, शीतकालीन वस्त्र, आंगनवाड़ी अलमारी एवं सामूहिक विवाह सहयोग',
        detailEn:
          'Heavy rain relief kits in Narsinghpur (30 June 2023), new almirahs for Anganwadis (7 Oct 2024), winter clothes & fruit distribution at schools/orphanages, and Rajgarh mass marriage aid (6 Feb 2026).',
        detailHi:
          'अतिवृष्टि राहत सामग्री वितरण, आंगनवाड़ियों को नवीन अलमारी भेंट, विद्यालयों व वृद्धाश्रमों में वस्त्र-फल वितरण तथा ग्राम सिठौलिया (राजगढ़) सामूहिक विवाह में आर्थिक सहयोग।',
      },
      {
        titleEn: 'Kajliyan Bhandara, Holi Milan, Kavi Sammelan & Ganga Snan Yatra',
        titleHi: 'कजलियां विशाल भंडारा, रंगोत्सव होली, कवि सम्मेलन एवं गंगा स्नान यात्रा',
        detailEn:
          'Annual Kajliyan Vishal Bhandara, Rangotsav Holi Milan, 25 Dec Rashtriya Kavi Sammelan, Studio Music Station folk competition, and Rewa Unit Ganga Snan pilgrim send-off (31 Jan 2026).',
        detailHi:
          'वार्षिक कजलियां विशाल भंडारा, रंगोत्सव होली मिलन, 25 दिसंबर कवि सम्मेलन, ढोलक-तबला व डांस स्पर्धा सहयोग एवं रीवा यूनिट से गंगा स्नान यात्रा।',
      },
    ],
  },
];

// Complete Official Chronological Register (May 2023 – December 2026)
export const INITIATIVES_ARCHIVE: InitiativeItem[] = [
  {
    id: 'work-01',
    serialNo: 1,
    titleEn: 'Free Health Checkup Camp',
    titleHi: 'निःशुल्क हेल्थ चेकअप कैम्प का आयोजन',
    pillar: 'healthcare',
    year: 2023,
    dateLabel: '13 May 2023',
    dateLabelHi: '13 मई 2023',
    location: 'Gotegaon, Dist. Narsinghpur',
    impactFigure: 'Inaugural Medical Camp',
    summaryEn:
      'Organized the Foundation’s inaugural free community health checkup camp providing vital diagnostics and medical consultations to local citizens.',
    summaryHi: 'फाउंडेशन द्वारा नागरिकों के लिए निःशुल्क हेल्थ चेकअप कैम्प का आयोजन किया गया।',
    image: FOUNDATION_IMAGES.healthcare,
    photoSlotLabel: 'Work #01 · 13 May 2023 Health Camp',
  },
  {
    id: 'work-02',
    serialNo: 2,
    titleEn: 'Children’s Swimming Facility Initiative (Mandi Office)',
    titleHi: 'छोटे बच्चों को तैराकी की सुविधा (मंडी ऑफिस)',
    pillar: 'sports',
    year: 2023,
    dateLabel: '22 May 2023',
    dateLabelHi: '22 मई 2023',
    location: 'Mandi Office, Gotegaon',
    impactFigure: 'Youth Aquatics Access',
    summaryEn:
      'Spearheaded safe swimming access and introductory aquatic training for young children near the Mandi Office during peak summer.',
    summaryHi: 'मणिनागेंद्र सिंह फाउंडेशन के प्रयास से मंडी ऑफिस में छोटे बच्चों को तैराकी की सुविधा उपलब्ध कराई गई।',
    image: '/assets/programs/22-may-2023-swimming/01.jpg',
    gallery: [
      '/assets/programs/22-may-2023-swimming/01.jpg',
      '/assets/programs/22-may-2023-swimming/02.jpg',
      '/assets/programs/22-may-2023-swimming/03.jpg',
      '/assets/programs/22-may-2023-swimming/04.jpg',
    ],
    photoSlotLabel: 'Work #02 · 22 May 2023 Swimming Facility',
  },
  {
    id: 'work-03',
    serialNo: 3,
    titleEn: 'Maa Narmada Origin Cleanliness & Pujan — Mai Ki Bagia, Amarkantak',
    titleHi: 'माई की बगिया व माँ नर्मदा उद्गम स्थल अमरकंटक में स्वच्छता एवं पूजन',
    pillar: 'environment',
    year: 2023,
    dateLabel: '30–31 May 2023',
    dateLabelHi: '30 व 31 मई 2023',
    location: 'Mai Ki Bagia, Amarkantak',
    impactFigure: '2-Day Origin Cleanliness Drive',
    summaryEn:
      'Two-day cleanliness, plastic-removal, and ceremonial pujan campaign at Mai Ki Bagia and the sacred origin banks of Maa Narmada in Amarkantak.',
    summaryHi:
      'माई की बगिया एवं माँ नर्मदा जी के उद्गम स्थल अमरकंटक तट पर दो दिवसीय सफाई, स्वच्छता एवं पूजन कार्यक्रम।',
    image: '/assets/programs/30-may-2023-amarkantak/01.jpg',
    gallery: [
      '/assets/programs/30-may-2023-amarkantak/01.jpg',
      '/assets/programs/30-may-2023-amarkantak/02.jpg',
      '/assets/programs/30-may-2023-amarkantak/03.jpg',
      '/assets/programs/30-may-2023-amarkantak/04.jpg',
      '/assets/programs/30-may-2023-amarkantak/05.jpg',
      '/assets/programs/30-may-2023-amarkantak/06.jpg',
    ],
    photoSlotLabel: 'Work #03 · 30–31 May 2023 Amarkantak Seva',
  },
  {
    id: 'work-04',
    serialNo: 4,
    titleEn: 'Summer Kabaddi Training Camp (Ages 14–19) with Neer Gulia Academy',
    titleHi: '14 से 19 वर्षीय ग्रीष्मकालीन कबड्डी कैम्प (नीर गुलिया अकादमी)',
    pillar: 'sports',
    year: 2023,
    dateLabel: '03–10 June 2023',
    dateLabelHi: '03 से 10 जून 2023',
    location: 'Gotegaon',
    impactFigure: '8-Day Pro Coaching Camp',
    summaryEn:
      'Eight-day summer kabaddi training camp for youth aged 14 to 19 organized in collaboration with Neer Gulia Academy (Sonipat, Haryana).',
    summaryHi:
      'नीर गुलिया अकादमी के सहयोग से 14 से 19 वर्ष के खिलाड़ियों के लिए ग्रीष्मकालीन कबड्डी कैम्प शिविर का आयोजन।',
    image: '/assets/programs/03-jun-2023-kabaddi/01.jpg',
    gallery: [
      '/assets/programs/03-jun-2023-kabaddi/01.jpg',
      '/assets/programs/03-jun-2023-kabaddi/02.jpg',
      '/assets/programs/03-jun-2023-kabaddi/03.jpg',
      '/assets/programs/03-jun-2023-kabaddi/04.jpg',
      '/assets/programs/03-jun-2023-kabaddi/05.jpg',
      '/assets/programs/03-jun-2023-kabaddi/06.jpg',
    ],
    photoSlotLabel: 'Work #04 · June 2023 Kabaddi Camp',
  },
  {
    id: 'work-05',
    serialNo: 5,
    titleEn: 'International Yoga Day — "Ekatm Abhiyan" Program',
    titleHi: 'अन्तर्राष्ट्रीय योग दिवस पर एकात्म अभियान कार्यक्रम',
    pillar: 'healthcare',
    year: 2023,
    dateLabel: '21 June 2023',
    dateLabelHi: '21 जून 2023',
    location: 'Gotegaon & Narsinghpur',
    impactFigure: 'Community Wellness Drive',
    summaryEn:
      'Hosted collective yoga sessions and holistic wellness demonstrations under the "Ekatm Abhiyan" banner on International Yoga Day.',
    summaryHi: 'अन्तर्राष्ट्रीय योग दिवस के अवसर पर फाउंडेशन द्वारा एकात्म अभियान योगाभ्यास कार्यक्रम आयोजित किया गया।',
    image: '/assets/programs/21-jun-2023-yoga/01.jpg',
    gallery: [
      '/assets/programs/21-jun-2023-yoga/01.jpg',
      '/assets/programs/21-jun-2023-yoga/02.jpg',
      '/assets/programs/21-jun-2023-yoga/03.jpg',
      '/assets/programs/21-jun-2023-yoga/04.jpg',
      '/assets/programs/21-jun-2023-yoga/05.jpg',
      '/assets/programs/21-jun-2023-yoga/06.jpg',
    ],
    photoSlotLabel: 'Work #05 · 21 June 2023 Yoga Day',
  },
  {
    id: 'work-06',
    serialNo: 6,
    titleEn: 'Mega Free Medical Camp in Damoh',
    titleHi: 'दमोह में निःशुल्क चिकित्सा शिविर कार्यक्रम',
    pillar: 'healthcare',
    year: 2023,
    dateLabel: '28–29 June 2023',
    dateLabelHi: '28 व 29 जून 2023',
    location: 'Damoh, Madhya Pradesh',
    impactFigure: '5,995+ Patients Served',
    summaryEn:
      'Two-day multi-specialty free medical consultation, screening, and medicine distribution camp serving thousands of citizens across Damoh.',
    summaryHi: 'दमोह में दो दिवसीय विशाल निःशुल्क चिकित्सा शिविर आयोजित कर हजारों मरीजों को विशेषज्ञ उपचार उपलब्ध कराया गया।',
    image: '/assets/programs/28-jun-2023-damoh-camp/01.jpg',
    gallery: [
      '/assets/programs/28-jun-2023-damoh-camp/01.jpg',
      '/assets/programs/28-jun-2023-damoh-camp/02.jpg',
      '/assets/programs/28-jun-2023-damoh-camp/03.jpg',
      '/assets/programs/28-jun-2023-damoh-camp/04.jpg',
      '/assets/programs/28-jun-2023-damoh-camp/05.jpg',
      '/assets/programs/28-jun-2023-damoh-camp/06.jpg',
    ],
    photoSlotLabel: 'Work #06 · 28–29 June 2023 Damoh Camp',
  },
  {
    id: 'work-07',
    serialNo: 7,
    titleEn: 'Heavy Rainfall & Flood Relief Material Distribution',
    titleHi: 'नरसिंहपुर विधानसभा में अतिवृष्टि प्रभावित परिवारों को राहत सामग्री वितरण',
    pillar: 'social',
    year: 2023,
    dateLabel: '30 June 2023',
    dateLabelHi: '30 जून 2023',
    location: 'Narsinghpur Assembly Constituency',
    impactFigure: 'Emergency Disaster Kits',
    summaryEn:
      'Delivered essential dry food rations, clean drinking water, clothes, bedding, tarpaulins, and first-aid kits to families hit by heavy monsoon rains.',
    summaryHi:
      'नरसिंहपुर विधानसभा क्षेत्र में अधिक वर्षा से प्रभावित परिवारों को खाद्य सामग्री, पेयजल, कपड़े, बिस्तर, तिरपाल व प्राथमिक उपचार किट वितरित की गई।',
    image: '/assets/programs/30-jun-2023-flood-relief/01.jpg',
    gallery: [
      '/assets/programs/30-jun-2023-flood-relief/01.jpg',
      '/assets/programs/30-jun-2023-flood-relief/02.jpg',
      '/assets/programs/30-jun-2023-flood-relief/03.jpg',
      '/assets/programs/30-jun-2023-flood-relief/04.jpg',
      '/assets/programs/30-jun-2023-flood-relief/05.jpg',
      '/assets/programs/30-jun-2023-flood-relief/06.jpg',
    ],
    photoSlotLabel: 'Work #07 · 30 June 2023 Flood Relief',
  },
  {
    id: 'work-08',
    serialNo: 8,
    titleEn: 'Self-Help Group (SHG) & Beneficiary Convention',
    titleHi: 'स्व-सहायता समूह व हितग्राही सम्मेलन कार्यक्रम',
    pillar: 'social',
    year: 2023,
    dateLabel: '08 July 2023',
    dateLabelHi: '08 जुलाई 2023',
    location: 'District Narsinghpur',
    impactFigure: 'Women SHG Empowerment',
    summaryEn:
      'Convened women’s Self-Help Groups and welfare beneficiaries to expand financial literacy, livelihood support, and community coordination.',
    summaryHi: 'महिला स्व-सहायता समूहों एवं विभिन्न योजनाओं के हितग्राहियों का सशक्तिकरण सम्मेलन आयोजित किया गया।',
    image: '/assets/programs/08-jul-2023-shg-summit/01.jpg',
    gallery: [
      '/assets/programs/08-jul-2023-shg-summit/01.jpg',
      '/assets/programs/08-jul-2023-shg-summit/02.jpg',
      '/assets/programs/08-jul-2023-shg-summit/03.jpg',
      '/assets/programs/08-jul-2023-shg-summit/04.jpg',
      '/assets/programs/08-jul-2023-shg-summit/05.jpg',
      '/assets/programs/08-jul-2023-shg-summit/06.jpg',
    ],
    photoSlotLabel: 'Work #08 · 08 July 2023 SHG Convention',
  },
  {
    id: 'work-09',
    serialNo: 9,
    titleEn: 'Free Cataract & Eye Screening Camp — New Mandi, Gotegaon',
    titleHi: 'नई मंडी गोटेगांव में निःशुल्क नेत्र शिविर का आयोजन',
    pillar: 'healthcare',
    year: 2023,
    dateLabel: '10 August 2023',
    dateLabelHi: '10 अगस्त 2023',
    location: 'New Mandi, Gotegaon',
    impactFigure: 'Vision Care & Surgeries',
    summaryEn:
      'Organized a comprehensive free eye checkup camp at New Mandi Gotegaon offering vision testing, spectacles, and cataract referrals.',
    summaryHi: 'नई मंडी गोटेगांव में फाउंडेशन के तत्वावधान में निःशुल्क नेत्र जांच एवं मोतियाबिंद परीक्षण शिविर का आयोजन।',
    image: '/assets/programs/10-aug-2023-eye-camp/01.jpg',
    gallery: [
      '/assets/programs/10-aug-2023-eye-camp/01.jpg',
      '/assets/programs/10-aug-2023-eye-camp/02.jpg',
      '/assets/programs/10-aug-2023-eye-camp/03.jpg',
      '/assets/programs/10-aug-2023-eye-camp/04.jpg',
      '/assets/programs/10-aug-2023-eye-camp/05.jpg',
      '/assets/programs/10-aug-2023-eye-camp/06.jpg',
    ],
    photoSlotLabel: 'Work #09 · 10 Aug 2023 New Mandi Eye Camp',
  },
  {
    id: 'work-10',
    serialNo: 10,
    titleEn: 'First Annual Convention of the Foundation',
    titleHi: 'मणिनागेंद्र सिंह फाउंडेशन का प्रथम वार्षिक सम्मेलन',
    pillar: 'social',
    year: 2023,
    dateLabel: '18 August 2023',
    dateLabelHi: '18 अगस्त 2023',
    location: 'Gotegaon',
    impactFigure: 'Founding Year Convention',
    summaryEn:
      'First Annual Convention bringing together founding members, patrons, and community representatives to review programs and charter future goals.',
    summaryHi: 'फाउंडेशन के प्रथम वार्षिक सम्मेलन में पदाधिकारियों व सदस्यों द्वारा सेवा कार्यों की समीक्षा एवं आगामी संकल्प तय किए गए।',
    image: '/assets/programs/18-aug-2023-first-agm/01.jpg',
    gallery: [
      '/assets/programs/18-aug-2023-first-agm/01.jpg',
      '/assets/programs/18-aug-2023-first-agm/02.jpg',
      '/assets/programs/18-aug-2023-first-agm/03.jpg',
      '/assets/programs/18-aug-2023-first-agm/04.jpg',
    ],
    photoSlotLabel: 'Work #10 · 18 Aug 2023 First Annual Meet',
  },
  {
    id: 'work-11',
    serialNo: 11,
    titleEn: 'Two-Day Free Health Checkup Camp (Sewa Diwas)',
    titleHi: 'निःशुल्क स्वास्थ्य जाँच शिविर (सेवा दिवस)',
    pillar: 'healthcare',
    year: 2023,
    dateLabel: '17–18 September 2023',
    dateLabelHi: '17 और 18 सितम्बर 2023',
    location: 'Gotegaon & Kareli',
    impactFigure: '2-Day Multi-Specialty OPD',
    summaryEn:
      'Two-day free medical screening and specialist consultation camp marking Sewa Diwas with free medicines for rural families.',
    summaryHi: '17 व 18 सितम्बर को सेवा दिवस के अवसर पर दो दिवसीय निःशुल्क स्वास्थ्य जाँच एवं औषधि वितरण शिविर।',
    image: '/assets/programs/17-sep-2023-health-camp/01.jpg',
    gallery: [
      '/assets/programs/17-sep-2023-health-camp/01.jpg',
      '/assets/programs/17-sep-2023-health-camp/02.jpg',
      '/assets/programs/17-sep-2023-health-camp/03.jpg',
      '/assets/programs/17-sep-2023-health-camp/04.jpg',
    ],
    photoSlotLabel: 'Work #11 · 17–18 Sept 2023 Health Camp',
  },
  {
    id: 'work-12',
    serialNo: 12,
    titleEn: 'Vidhayak Pathshala — Free Competitive Exam Coaching Center',
    titleHi: 'विधायक पाठशाला (निःशुल्क प्रतियोगी परीक्षा तैयारी केंद्र)',
    pillar: 'education',
    year: 2023,
    dateLabel: '2023 – Ongoing',
    dateLabelHi: '2023 से निरंतर',
    location: 'Kareli & Narsinghpur',
    impactFigure: '42+ Govt. Exam Selections',
    summaryEn:
      'Flagship free coaching center preparing rural aspirants for MPPSC, MP Police, SSC, and Banking exams, yielding 42 selections in its very first year.',
    summaryHi:
      'एमपीपीएससी, पुलिस, एसएससी व बैंकिंग परीक्षाओं हेतु निःशुल्क कोचिंग केंद्र, जहाँ प्रथम वर्ष में ही 42 विद्यार्थियों का चयन हुआ।',
    image: '/assets/programs/vidhayak-pathshala/01.jpg',
    gallery: [
      '/assets/programs/vidhayak-pathshala/01.jpg',
      '/assets/programs/vidhayak-pathshala/02.jpg',
      '/assets/programs/vidhayak-pathshala/03.jpg',
      '/assets/programs/vidhayak-pathshala/04.jpg',
      '/assets/programs/vidhayak-pathshala/05.jpg',
      '/assets/programs/vidhayak-pathshala/06.jpg',
    ],
    photoSlotLabel: 'Work #12 · Vidhayak Pathshala Center',
  },
  {
    id: 'work-13',
    serialNo: 13,
    titleEn: 'Monu Bhaiya Birth Anniversary & Unity Cup Cricket Tournament (2023)',
    titleHi: 'मोनू भैया जन्म जयंती एवं यूनिटी कप क्रिकेट टूर्नामेंट',
    pillar: 'sports',
    year: 2023,
    dateLabel: '22–28 December 2023',
    dateLabelHi: '22 से 28 दिसम्बर 2023',
    location: 'Gotegaon',
    impactFigure: '7-Day Anniversary Festival',
    summaryEn:
      'Week-long birth anniversary celebration honoring Shri Mani Nagendra Singh Patel ("Monu Bhaiya") highlighted by the inaugural Unity Cup Cricket Tournament.',
    summaryHi:
      'श्री मणिनागेंद्र सिंह पटेल (मोनू भैया) की जन्म जयंती पर सात दिवसीय यूनिटी कप क्रिकेट टूर्नामेंट एवं सेवा कार्यक्रम।',
    image: '/assets/programs/22-dec-2023-unity-cup/01.jpg',
    gallery: [
      '/assets/programs/22-dec-2023-unity-cup/01.jpg',
      '/assets/programs/22-dec-2023-unity-cup/02.jpg',
      '/assets/programs/22-dec-2023-unity-cup/03.jpg',
      '/assets/programs/22-dec-2023-unity-cup/04.jpg',
      '/assets/programs/22-dec-2023-unity-cup/05.jpg',
      '/assets/programs/22-dec-2023-unity-cup/06.jpg',
      '/assets/programs/22-dec-2023-unity-cup/07.jpg',
      '/assets/programs/22-dec-2023-unity-cup/08.jpg',
    ],
    photoSlotLabel: 'Work #13 · Dec 2023 Unity Cup',
  },
  {
    id: 'work-14',
    serialNo: 14,
    titleEn: 'Public Health Awareness Campaign',
    titleHi: 'स्वास्थ्य जागरूकता अभियान',
    pillar: 'healthcare',
    year: 2024,
    dateLabel: '24 January 2024',
    dateLabelHi: '24 जनवरी 2024',
    location: 'Gotegaon Block',
    impactFigure: 'Preventive Health Outreach',
    summaryEn:
      'District-level preventive healthcare awareness drive educating rural households on hygiene, nutrition, and early screening.',
    summaryHi: 'ग्रामीण व शहरी नागरिकों में स्वच्छता, पोषण एवं समय पर स्वास्थ्य परीक्षण हेतु जागरूकता अभियान चलाया गया।',
    image: '/assets/programs/24-jan-2024-health-awareness/01.jpg',
    photoSlotLabel: 'Work #14 · 24 Jan 2024 Health Awareness',
  },
  {
    id: 'work-15',
    serialNo: 15,
    titleEn: 'School Meritorious Talent Felicitation Ceremony',
    titleHi: 'विद्यालयीन प्रतिभा सम्मान समारोह',
    pillar: 'education',
    year: 2024,
    dateLabel: 'March 2024',
    dateLabelHi: 'मार्च 2024',
    location: 'Gotegaon & Narsinghpur',
    impactFigure: 'Student Excellence Awards',
    summaryEn:
      'Honored top-performing students from local schools with medals, certificates, and academic encouragement awards.',
    summaryHi: 'क्षेत्र के विद्यालयों में उत्कृष्ट प्रदर्शन करने वाले मेधावी विद्यार्थियों का प्रतिभा सम्मान समारोह आयोजित किया गया।',
    image: '/assets/programs/mar-2024-talent-felicitation/01.jpg',
    photoSlotLabel: 'Work #15 · March 2024 Talent Felicitation',
  },
  {
    id: 'work-16',
    serialNo: 16,
    titleEn: 'Shrimad Bhagavad Gita Distribution to Class 10th & 12th Students',
    titleHi: '10वीं व 12वीं के विद्यार्थियों को श्रीमद्भगवद्गीता वितरण कार्यक्रम',
    pillar: 'education',
    year: 2024,
    dateLabel: '1 May 2024',
    dateLabelHi: '1 मई 2024',
    location: 'Gotegaon & Narsinghpur',
    impactFigure: '800+ Students Gifted',
    summaryEn:
      'Distributed copies of Shrimad Bhagavad Gita to Class 10th and 12th board students to nurture ethical strength, clarity, and cultural values.',
    summaryHi: 'कक्षा 10वीं एवं 12वीं के छात्र-छात्राओं में नैतिक व सांस्कृतिक मूल्यों के विकास हेतु श्रीमद्भगवद्गीता का वितरण किया गया।',
    image: '/assets/programs/01-may-2024-gita-distribution/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #16 · 1 May 2024 Gita Distribution',
  },
  {
    id: 'work-17',
    serialNo: 17,
    titleEn: 'Maa Narmada Cleanliness Drive — Mahadev Pipariya Ghat',
    titleHi: 'माँ नर्मदा सफाई अभियान — महादेव पिपरिया घाट',
    pillar: 'environment',
    year: 2024,
    dateLabel: '7 May 2024',
    dateLabelHi: '7 मई 2024',
    location: 'Mahadev Pipariya Ghat, Narmada',
    impactFigure: 'Riverbank Restoration',
    summaryEn:
      'Intensive ghat cleaning, environmental awareness, and community participation drive protecting the sacred waters of Maa Narmada.',
    summaryHi:
      'पवित्र नर्मदा नदी के संरक्षण हेतु महादेव पिपरिया घाट पर सफाई, पर्यावरणीय जागरूकता एवं जनसहभागिता अभियान।',
    image: '/assets/programs/07-may-2024-mahadev-pipariya/01.jpg',
    photoSlotLabel: 'Work #17 · 7 May 2024 Mahadev Pipariya',
  },
  {
    id: 'work-18',
    serialNo: 18,
    titleEn: 'Annual Summer Kabaddi Training Camp (2024)',
    titleHi: 'ग्रीष्मकालीन कबड्डी प्रशिक्षण शिविर (2024)',
    pillar: 'sports',
    year: 2024,
    dateLabel: '1–8 May 2024',
    dateLabelHi: '1 मई से 8 मई 2024',
    location: 'Gotegaon',
    impactFigure: '8-Day Residential Camp',
    summaryEn:
      'Second annual residential summer kabaddi coaching camp offering structured mat drills, conditioning, meals, and lodging to rural players.',
    summaryHi: 'ग्रामीण युवाओं के खेल कौशल निखारने हेतु 1 से 8 मई 2024 तक ग्रीष्मकालीन कबड्डी प्रशिक्षण शिविर का सफल आयोजन।',
    image: '/assets/programs/08-may-2024-kabaddi-camp/01.jpg',
    gallery: [
      '/assets/programs/08-may-2024-kabaddi-camp/01.jpg',
      '/assets/programs/08-may-2024-kabaddi-camp/02.jpg',
      '/assets/programs/08-may-2024-kabaddi-camp/03.jpg',
      '/assets/programs/08-may-2024-kabaddi-camp/04.jpg',
      '/assets/programs/08-may-2024-kabaddi-camp/05.jpg',
      '/assets/programs/08-may-2024-kabaddi-camp/06.jpg',
    ],
    photoSlotLabel: 'Work #18 · May 2024 Kabaddi Camp',
  },
  {
    id: 'work-19',
    serialNo: 19,
    titleEn: 'Kajliyan Festival & Community Bhandara (2024)',
    titleHi: 'कजलियां समारोह एवं विशाल भंडारा',
    pillar: 'social',
    year: 2024,
    dateLabel: '19 August 2024',
    dateLabelHi: '19 अगस्त 2024',
    location: 'Gotegaon',
    impactFigure: 'Community Cultural Feast',
    summaryEn:
      'Celebrated the traditional Rakshabandhan Kajliyan folk festival with a grand community Bhandara fostering regional brotherhood.',
    summaryHi: 'पारंपरिक कजलियां पर्व के अवसर पर सामाजिक समरसता को समर्पित समारोह एवं विशाल भंडारे का आयोजन।',
    image: '/assets/programs/19-aug-2024-kajliyan/01.jpg',
    photoSlotLabel: 'Work #19 · 19 Aug 2024 Kajliyan Bhandara',
  },
  {
    id: 'work-20',
    serialNo: 20,
    titleEn: 'Gau Seva Campaign — Reflective Safety Belts for Cattle',
    titleHi: 'गौसेवा अभियान — गौमाता को रेडियम सेफ्टी बेल्ट बांधे गए',
    pillar: 'environment',
    year: 2024,
    dateLabel: '25 September 2024',
    dateLabelHi: '25 सितम्बर 2024',
    location: 'Gotegaon & Highway Corridors',
    impactFigure: 'Night Accident Prevention',
    summaryEn:
      'Fitted bright reflective radium safety belts on stray cattle across road corridors to protect Gau Mata from night-time traffic accidents.',
    summaryHi: 'रात्रि में सड़क दुर्घटनाओं से गौवंश की रक्षा हेतु गौसेवा अभियान के अंतर्गत गौमाता को रेडियम बेल्ट बांधे गए।',
    image: '/assets/programs/25-sep-2024-gau-seva/01.jpg',
    photoSlotLabel: 'Work #20 · 25 Sept 2024 Gau Seva Belts',
  },
  {
    id: 'work-21',
    serialNo: 21,
    titleEn: 'Anganwadi Support Program — New Almirahs Distributed',
    titleHi: 'आंगनवाड़ी सहयोग कार्यक्रम (नवीन अलमारी का वितरण)',
    pillar: 'social',
    year: 2024,
    dateLabel: '7 October 2024',
    dateLabelHi: '7 अक्टूबर 2024',
    location: 'Gotegaon Block Anganwadis',
    impactFigure: 'Early Childhood Infrastructure',
    summaryEn:
      'Donated sturdy new steel almirahs and storage fixtures to rural Anganwadi centers to safeguard child nutrition and teaching records.',
    summaryHi: 'ग्रामीण आंगनवाड़ी केंद्रों के सुदृढ़ीकरण हेतु फाउंडेशन द्वारा नवीन अलमारियों का वितरण किया गया।',
    image: '/assets/programs/07-oct-2024-anganwadi/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #21 · 7 Oct 2024 Anganwadi Aid',
  },
  {
    id: 'work-22',
    serialNo: 22,
    titleEn: 'Nari Shakti Abhinandan — Meritorious Girl Student Honor',
    titleHi: 'नारी शक्ति अभिनंदन अभियान (मेधावी कन्या सम्मान)',
    pillar: 'social',
    year: 2024,
    dateLabel: '12 October 2024',
    dateLabelHi: '12 अक्टूबर 2024',
    location: 'Gotegaon',
    impactFigure: 'Girl Child Recognition',
    summaryEn:
      'Felicitated meritorious girl students and inspiring women achievers under the Nari Shakti Abhinandan initiative.',
    summaryHi: 'नारी शक्ति अभिनंदन अभियान के अंतर्गत शिक्षा व समाज में उत्कृष्ट स्थान पाने वाली मेधावी कन्याओं का सम्मान किया गया।',
    image: '/assets/programs/12-oct-2024-nari-shakti/01.jpg',
    photoSlotLabel: 'Work #22 · 12 Oct 2024 Nari Shakti',
  },
  {
    id: 'work-23',
    serialNo: 23,
    titleEn: 'Traditional Horse-Riding Gait Competition — Gotegaon Bypass',
    titleHi: 'पीठ सवारी घोड़ा चाल प्रतियोगिता (गोटेगांव बाईपास)',
    pillar: 'sports',
    year: 2024,
    dateLabel: '16 October 2024',
    dateLabelHi: '16 अक्टूबर 2024',
    location: 'Gotegaon Bypass',
    impactFigure: 'Rural Equestrian Heritage',
    summaryEn:
      'Preserved traditional equestrian culture by organizing a celebrated horseback gait competition at Gotegaon Bypass.',
    summaryHi: 'क्षेत्र की पारंपरिक लोक विरासत को सहेजते हुए गोटेगांव बाईपास पर पीठ सवारी घोड़ा चाल प्रतियोगिता का आयोजन।',
    image: '/assets/programs/16-oct-2024-horse-riding/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #23 · 16 Oct 2024 Horse Riding',
  },
  {
    id: 'work-24',
    serialNo: 24,
    titleEn: 'Traditional Horse-Buggy Race Competition — Kareli Bypass',
    titleHi: 'घोड़ा बग्गी दौड़ प्रतियोगिता (करेली बाईपास)',
    pillar: 'sports',
    year: 2024,
    dateLabel: '7 November 2024',
    dateLabelHi: '7 नवम्बर 2024',
    location: 'Kareli Bypass',
    impactFigure: 'Regional Folk Sports',
    summaryEn:
      'Hosted an exciting traditional horse-and-buggy race at Kareli Bypass drawing enthusiastic rural spectators from across the district.',
    summaryHi: 'करेली बाईपास पर पारंपरिक घोड़ा बग्गी दौड़ प्रतियोगिता का भव्य आयोजन जिसमें हजारों दर्शक सम्मिलित हुए।',
    image: '/assets/programs/07-nov-2024-horse-buggy/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #24 · 7 Nov 2024 Horse-Buggy Race',
  },
  {
    id: 'work-25',
    serialNo: 25,
    titleEn: 'Winter Service Program — Warm Clothes for Schoolchildren',
    titleHi: 'शीतकालीन सेवा कार्यक्रम (स्कूल में बच्चों को गर्म कपड़े वितरण)',
    pillar: 'social',
    year: 2024,
    dateLabel: '20 December 2024',
    dateLabelHi: '20 दिसम्बर 2024',
    location: 'Gotegaon Rural Schools',
    impactFigure: 'Winter Protection Drive',
    summaryEn:
      'Distributed warm winter sweaters and woollens to underprivileged students across local rural schools ahead of peak winter.',
    summaryHi: 'शीतकालीन सेवा कार्यक्रम के अंतर्गत विद्यालयों के जरूरतमंद बच्चों को गर्म वस्त्र व स्वेटर वितरित किए गए।',
    image: '/assets/programs/20-dec-2024-winter-seva/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #25 · 20 Dec 2024 Winter Clothes',
  },
  {
    id: 'work-26',
    serialNo: 26,
    titleEn: 'Women’s Cricket Tournament (December 2024)',
    titleHi: 'महिला क्रिकेट प्रतियोगिता',
    pillar: 'sports',
    year: 2024,
    dateLabel: '21–22 December 2024',
    dateLabelHi: '21 से 22 दिसम्बर 2024',
    location: 'Gotegaon',
    impactFigure: 'Women’s Athletics Platform',
    summaryEn:
      'Dedicated two-day women’s cricket tournament encouraging young women athletes from Narsinghpur and neighboring districts.',
    summaryHi: 'महिला खेल प्रतिभाओं को प्रोत्साहित करने हेतु 21 से 22 दिसम्बर 2024 तक महिला क्रिकेट प्रतियोगिता का आयोजन।',
    image: '/assets/programs/22-dec-2024-women-cricket/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #26 · Dec 2024 Women Cricket',
  },
  {
    id: 'work-27',
    serialNo: 27,
    titleEn: "Two-Day Free Medical Camp — Paras Garden, Gotegaon",
    titleHi: "दो दिवसीय निःशुल्क चिकित्सा शिविर (पारस गार्डन, गोटेगांव)",
    pillar: 'healthcare',
    year: 2024,
    dateLabel: "23–24 December 2024",
    dateLabelHi: "23–24 दिसम्बर 2024",
    location: "Paras Garden, Gotegaon",
    impactFigure: "950+ Citizens Benefited",
    summaryEn: "Organized a two-day free multispecialty medical and health consultation camp at Paras Garden benefiting 950+ women, seniors, children, and workers.",
    summaryHi: "पारस गार्डन, गोटेगांव में आयोजित दो दिवसीय निःशुल्क चिकित्सा शिविर में 950 से अधिक महिलाओं, वरिष्ठ नागरिकों, बच्चों व श्रमिकों को विशेषज्ञ परामर्श एवं लाभ मिला।",
    image: '/assets/programs/23-dec-2024-medical-camp/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #27 · 23–24 Dec 2024 Medical Camp',
  },
  {
    id: 'work-28',
    serialNo: 28,
    titleEn: "Grand Kavi Sammelan (Good Governance Day — Atal Ji Birth Anniversary)",
    titleHi: "भव्य कवि सम्मेलन (सुशासन दिवस — अटल जी जयंती)",
    pillar: 'social',
    year: 2024,
    dateLabel: "25 December 2024",
    dateLabelHi: "25 दिसम्बर 2024",
    location: "Gotegaon, Madhya Pradesh",
    impactFigure: "300+ Literary Attendees",
    summaryEn: "Hosted a grand Kavi Sammelan celebrating Good Governance Day and the birth anniversary of Bharat Ratna Shri Atal Bihari Vajpayee Ji with over 300 attendees.",
    summaryHi: "सुशासन दिवस एवं पूर्व प्रधानमंत्री श्रद्धेय श्री अटल बिहारी वाजपेयी जी की जयंती पर गोटेगांव में 300+ साहित्यप्रेमियों व युवाओं की सहभागिता के साथ भव्य कवि सम्मेलन।",
    image: '/assets/programs/25-dec-2024-kavi-sammelan/01.jpg',
    gallery: [
      '/assets/programs/25-dec-2024-kavi-sammelan/01.jpg',
      '/assets/programs/25-dec-2024-kavi-sammelan/02.jpg',
    ],
    photoSlotLabel: 'Work #28 · 25 Dec 2024 Kavi Sammelan',
  },
  {
    id: 'work-29',
    serialNo: 29,
    titleEn: 'Monu Bhaiya Janm Jayanti Sewa Saptah (7-Day Mega Festival 2024)',
    titleHi: 'मोनू भैया जन्म जयंती सेवा सप्ताह (7 दिवसीय महाआयोजन 2024)',
    pillar: 'social',
    year: 2024,
    dateLabel: '22–28 December 2024',
    dateLabelHi: '22 से 28 दिसम्बर 2024',
    location: 'Gotegaon',
    impactFigure: '8 Signature Events · 135 KM Run',
    summaryEn:
      '22 Dec Men’s Cricket; 23–24 Dec Free Medical Camp; 25 Dec Kavi Sammelan; 26 Dec Gau Sanrakshak Seminar; 27 Dec Painting Competition & Mega Blood Donation Camp; 28 Dec Fruit & Blanket Distribution to the Needy, Arrival of Vivek Lodhi’s 135 KM Run, and Unity Cup Final.',
    summaryHi:
      '22 दिसम्बर पुरुष क्रिकेट, 23–24 निःशुल्क चिकित्सा शिविर, 25 कवि सम्मेलन, 26 गौ-संरक्षक संगोष्ठी, 27 पेंटिंग व विशाल रक्तदान शिविर, 28 गरीबों को फल-कंबल वितरण, विवेक लोधी की 135 किमी दौड़ का आगमन एवं यूनिटी कप फाइनल।',
    image: '/assets/programs/22-dec-2024-sewa-saptah/01.jpg',
    gallery: [
      '/assets/programs/22-dec-2024-sewa-saptah/01.jpg',
      '/assets/programs/22-dec-2024-sewa-saptah/02.jpg',
    ],
    photoSlotLabel: 'Work #29 · 22–28 Dec 2024 Sewa Saptah',
  },
  {
    id: 'work-30',
    serialNo: 30,
    titleEn: 'High-Mast Pole Restoration at Barman Ghat',
    titleHi: 'बरमान घाट में हाई-मास्ट पोल का सुधार कार्य',
    pillar: 'environment',
    year: 2025,
    dateLabel: '04 January 2025',
    dateLabelHi: '04 जनवरी 2025',
    location: 'Barman Ghat, Dist. Narsinghpur',
    impactFigure: 'Pilgrim Ghat Illumination',
    summaryEn:
      'Completed technical repair and illumination restoration of the high-mast lighting tower at sacred Barman Ghat for pilgrim safety.',
    summaryHi: 'नरसिंहपुर जिले के पावन बरमान घाट पर श्रद्धालुओं की सुविधा हेतु हाई-मास्ट पोल एवं प्रकाश व्यवस्था का सुधार कार्य।',
    image: '/assets/programs/04-jan-2025-barman-ghat/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #30 · 04 Jan 2025 Barman Ghat',
  },
  {
    id: 'work-31',
    serialNo: 31,
    titleEn: 'Civic Furniture Contribution — 100 Chairs & 2 Center Tables',
    titleHi: 'नरसिंहपुर कार्यालय में 100 कुर्सियाँ एवं 2 सेंटर टेबल भेंट',
    pillar: 'social',
    year: 2025,
    dateLabel: '09 February 2025',
    dateLabelHi: '09 फरवरी 2025',
    location: 'Narsinghpur',
    impactFigure: '100 Chairs + 2 Tables',
    summaryEn:
      'Presented 100 chairs and 2 center tables to support public meetings and community gatherings at the BJP Office, Narsinghpur.',
    summaryHi: 'भारतीय जनता पार्टी कार्यालय, नरसिंहपुर में जनबैठकों हेतु 100 कुर्सियाँ एवं 2 सेंटर टेबल भेंट स्वरूप प्रदान की गईं।',
    image: '/assets/programs/09-feb-2025-chairs-donation/01.jpg',
    imageFit: 'contain',
    photoSlotLabel: 'Work #31 · 09 Feb 2025 Furniture Gift',
  },
  {
    id: 'work-32',
    serialNo: 32,
    titleEn: 'Women’s Health Campaign & Specialist Consultation Camp',
    titleHi: 'महिला स्वास्थ्य अभियान एवं परामर्श शिविर',
    pillar: 'healthcare',
    year: 2025,
    dateLabel: '23 February 2025',
    dateLabelHi: '23 फरवरी 2025',
    location: 'Gram Panchayat Neguwan, Gotegaon',
    impactFigure: '180+ Women & Girls Served',
    summaryEn:
      'Successfully organized a specialized women’s healthcare campaign providing private gynecological checkups, counseling, and medicines.',
    summaryHi: 'महिलाओं के स्वास्थ्य संरक्षण हेतु विशेष महिला स्वास्थ्य अभियान एवं निःशुल्क चिकित्सकीय परामर्श शिविर का सफल आयोजन।',
    image: '/assets/programs/23-feb-2025-women-health/01.jpg',
    photoSlotLabel: 'Work #32 · 23 Feb 2025 Women Health',
  },
  {
    id: 'work-33',
    serialNo: 33,
    titleEn: 'Grand Rangotsav Holi Milan Samaroh',
    titleHi: 'विशाल रंगोत्सव होली मिलन समारोह',
    pillar: 'social',
    year: 2025,
    dateLabel: '19 March 2025',
    dateLabelHi: '19 मार्च 2025',
    location: 'Gotegaon',
    impactFigure: 'Cultural Unity Festival',
    summaryEn:
      'Vibrant community Rangotsav Holi Milan celebration uniting families, artists, and citizens in joyous cultural harmony.',
    summaryHi: 'फाउंडेशन की ओर से सामाजिक समरसता व पारंपरिक उत्सव के रूप में विशाल रंगोत्सव होली मिलन समारोह का आयोजन।',
    image: '/assets/programs/19-mar-2025-holi-milan/01.jpg',
    photoSlotLabel: 'Work #33 · 19 Mar 2025 Holi Milan',
  },
  {
    id: 'work-34',
    serialNo: 34,
    titleEn: 'Free Osteopathy Pain-Relief Camp — AYUSH Hospital, Narsinghpur',
    titleHi: 'निःशुल्क ऑस्टियोपैथी दर्द निवारक चिकित्सा शिविर (आयुष चिकित्सालय)',
    pillar: 'healthcare',
    year: 2025,
    dateLabel: '22 March 2025',
    dateLabelHi: '22 मार्च 2025',
    location: 'AYUSH Hospital, Narsinghpur',
    impactFigure: 'Drug-Free Pain Relief',
    summaryEn:
      'Hosted a free osteopathy manual therapy camp at AYUSH Hospital Narsinghpur offering non-surgical relief for spine and joint pain.',
    summaryHi:
      'आयुष चिकित्सालय, नरसिंहपुर में जोड़ व कमर दर्द से पीड़ित नागरिकों हेतु निःशुल्क ऑस्टियोपैथी दर्द निवारक चिकित्सा शिविर।',
    image: '/assets/programs/22-mar-2025-osteopathy/01.jpg',
    gallery: [
      '/assets/programs/22-mar-2025-osteopathy/01.jpg',
      '/assets/programs/22-mar-2025-osteopathy/02.jpg',
      '/assets/programs/22-mar-2025-osteopathy/03.jpg',
      '/assets/programs/22-mar-2025-osteopathy/04.jpg',
      '/assets/programs/22-mar-2025-osteopathy/05.jpg',
      '/assets/programs/22-mar-2025-osteopathy/06.jpg',
    ],
    photoSlotLabel: 'Work #34 · 22 Mar 2025 Osteopathy Camp',
  },
  {
    id: 'work-35',
    serialNo: 35,
    titleEn: 'Three-Day Maa Narmada Cleanliness Campaign (2025)',
    titleHi: 'तीन दिवसीय माँ नर्मदा सफाई अभियान (2025)',
    pillar: 'environment',
    year: 2025,
    dateLabel: '01–03 May 2025',
    dateLabelHi: '01 से 03 मई 2025',
    location: 'Maa Narmada Ghats',
    impactFigure: '3-Day Ghat Shramdaan',
    summaryEn:
      'Three consecutive days of volunteer shramdaan removing waste and promoting zero-plastic stewardship along Maa Narmada ghats.',
    summaryHi: '01 से 03 मई 2025 तक माँ नर्मदा के पावन तटों पर निरंतर स्वच्छता एवं जन-जागरूकता अभियान चलाया गया।',
    image: '/assets/programs/01-may-2025-narmada-clean/01.jpg',
    gallery: [
      '/assets/programs/01-may-2025-narmada-clean/01.jpg',
      '/assets/programs/01-may-2025-narmada-clean/02.jpg',
      '/assets/programs/01-may-2025-narmada-clean/03.jpg',
      '/assets/programs/01-may-2025-narmada-clean/04.jpg',
      '/assets/programs/01-may-2025-narmada-clean/05.jpg',
      '/assets/programs/01-may-2025-narmada-clean/06.jpg',
    ],
    photoSlotLabel: 'Work #35 · May 2025 Narmada Cleanliness',
  },
  {
    id: 'work-36',
    serialNo: 36,
    titleEn: 'Annual Summer Kabaddi Training Camp (2025)',
    titleHi: 'ग्रीष्मकालीन कबड्डी प्रशिक्षण शिविर (2025)',
    pillar: 'sports',
    year: 2025,
    dateLabel: '02–09 May 2025',
    dateLabelHi: '02 से 09 मई 2025',
    location: 'Gotegaon',
    impactFigure: '8-Day Elite Training',
    summaryEn:
      'Third consecutive annual summer residential kabaddi camp advancing rural youth athletes toward district and state selections.',
    summaryHi: '02 से 09 मई 2025 तक युवा खिलाड़ियों के लिए उच्च-स्तरीय ग्रीष्मकालीन कबड्डी प्रशिक्षण शिविर का आयोजन।',
    image: '/assets/programs/02-may-2025-kabaddi-camp/02.jpg',
    gallery: [
      '/assets/programs/02-may-2025-kabaddi-camp/02.jpg',
      '/assets/programs/02-may-2025-kabaddi-camp/01.jpg',
      '/assets/programs/02-may-2025-kabaddi-camp/03.jpg',
      '/assets/programs/02-may-2025-kabaddi-camp/04.jpg',
      '/assets/programs/02-may-2025-kabaddi-camp/05.jpg',
      '/assets/programs/02-may-2025-kabaddi-camp/06.jpg',
    ],
    photoSlotLabel: 'Work #36 · May 2025 Kabaddi Camp',
  },
  {
    id: 'work-37',
    serialNo: 37,
    titleEn: 'Singri River 6 KM Rejuvenation Campaign (₹9.5 Lakh Project)',
    titleHi: 'सींगरी नदी पुनरुद्धार अभियान (6 किमी · लगभग ₹9.5 लाख व्यय)',
    pillar: 'environment',
    year: 2025,
    dateLabel: '23–24 May 2025',
    dateLabelHi: '23 से 24 मई 2025',
    location: 'Singri River up to Samanapur',
    impactFigure: '6 KM · ₹9.5 Lakh',
    summaryEn:
      'Flagship ₹9.5 Lakh river restoration project completing 6 km of desilting and rejuvenation, restarting Singri River’s flow up to Samanapur through shramdaan and public participation.',
    summaryHi:
      'लगभग ₹9.5 लाख व्यय व जनसहभागिता से 6 किमी सींगरी नदी पुनर्जीवन कार्य पूर्ण, जिससे नदी का प्रवाह पुनः समनापुर क्षेत्र तक पहुँचा।',
    image: FOUNDATION_IMAGES.environment,
    photoSlotLabel: 'Work #37 · May 2025 Singri River Revival',
  },
  {
    id: 'work-38',
    serialNo: 38,
    titleEn: 'Foundation Day, AGM & Meritorious Student Felicitation (2025)',
    titleHi: 'फाउंडेशन स्थापना दिवस, वार्षिक साधारण सभा एवं मेधावी छात्र सम्मान',
    pillar: 'education',
    year: 2025,
    dateLabel: '25 May 2025',
    dateLabelHi: '25 मई 2025',
    location: 'Gotegaon',
    impactFigure: '30 Meritorious Students Honored',
    summaryEn:
      'Celebrated Foundation Day with the Annual General Meeting and grand felicitation of meritorious Class 10th and 12th students.',
    summaryHi: '25 मई 2025 को स्थापना दिवस व वार्षिक साधारण सभा के साथ मेधावी छात्र-छात्राओं का भव्य सम्मान किया गया।',
    image: '/assets/programs/26-may-2025-agm-2025/01.jpg',
    gallery: [
      '/assets/programs/26-may-2025-agm-2025/01.jpg',
      '/assets/programs/26-may-2025-agm-2025/02.jpg',
      '/assets/programs/26-may-2025-agm-2025/03.jpg',
      '/assets/programs/26-may-2025-agm-2025/04.jpg',
      '/assets/programs/26-may-2025-agm-2025/05.jpg',
      '/assets/programs/26-may-2025-agm-2025/06.jpg',
    ],
    photoSlotLabel: 'Work #38 · 25 May 2025 Foundation Day',
  },
  {
    id: 'work-39',
    serialNo: 39,
    titleEn: 'Inauguration of Mani Nagendra Singh Sainik School',
    titleHi: 'मणिनागेंद्र सिंह सैनिक स्कूल का ऐतिहासिक शुभारंभ',
    pillar: 'education',
    year: 2025,
    dateLabel: '28 June 2025',
    dateLabelHi: '28 जून 2025',
    location: 'Gotegaon-Lathgaon Bypass (10.5 Acres)',
    impactFigure: '10.5-Acre Flagship Campus',
    summaryEn:
      'Historic inauguration of Mani Nagendra Singh Sainik School on 28 June 2025 on the occasion of Shri Prahlad Singh Patel Ji’s birthday, bringing disciplined CBSE education and SSB training to rural Madhya Pradesh.',
    summaryHi:
      '28 जून 2025 को श्री प्रहलाद सिंह पटेल जी के जन्मदिवस के अवसर पर गोटेगांव में आधुनिक मणिनागेंद्र सिंह सैनिक स्कूल परिसर का ऐतिहासिक शुभारंभ।',
    image: '/assets/programs/29-jun-2025-school-launch/01.jpg',
    gallery: [
      '/assets/programs/29-jun-2025-school-launch/01.jpg',
      '/assets/programs/29-jun-2025-school-launch/02.jpg',
      '/assets/programs/29-jun-2025-school-launch/03.jpg',
      '/assets/programs/29-jun-2025-school-launch/04.jpg',
      '/assets/programs/29-jun-2025-school-launch/05.jpg',
      '/assets/programs/29-jun-2025-school-launch/06.jpg',
    ],
    photoSlotLabel: 'Work #39 · 28 June 2025 School Launch',
  },
  {
    id: 'work-40',
    serialNo: 40,
    titleEn: 'Dholak-Tabla & Dance Competition Support (Studio Music Station)',
    titleHi: 'ढोलक-तबला एवं डांस प्रतियोगिता में सहयोग (स्टूडियो म्यूज़िक स्टेशन)',
    pillar: 'social',
    year: 2025,
    dateLabel: '08–09 July 2025',
    dateLabelHi: '08 एवं 09 जुलाई 2025',
    location: 'Gotegaon / Narsinghpur',
    impactFigure: 'Performing Arts Patronage',
    summaryEn:
      'Supported young regional percussionists and dancers in the two-day Dholak-Tabla & Dance Competition hosted under Studio Music Station.',
    summaryHi:
      'स्टूडियो म्यूज़िक स्टेशन के तत्वावधान में आयोजित ढोलक-तबला एवं डांस प्रतियोगिता में युवा कलाकारों को फाउंडेशन का सहयोग।',
    image: '/assets/programs/08-jul-2025-dholak-dance/01.jpg',
    gallery: [
      '/assets/programs/08-jul-2025-dholak-dance/01.jpg',
      '/assets/programs/08-jul-2025-dholak-dance/02.jpg',
    ],
    imageFit: 'contain',
    photoSlotLabel: 'Work #40 · July 2025 Cultural Competition',
  },
  {
    id: 'work-41',
    serialNo: 41,
    titleEn: "Tree Plantation Drive — Mani Nagendra Singh Smriti Sthal",
    titleHi: "मणिनागेंद्र सिंह स्मृति स्थल पर विशाल वृक्षारोपण कार्यक्रम",
    pillar: 'environment',
    year: 2025,
    dateLabel: "18 July 2025",
    dateLabelHi: "18 जुलाई 2025",
    location: "Smriti Sthal, Gotegaon",
    impactFigure: "Joint Drive · Nagar Palika",
    summaryEn: "Organized a green plantation drive at Mani Nagendra Singh Smriti Sthal in collaboration with Nagar Palika Gotegaon in the presence of Secretary Er. Sardar Singh Patel Ji, MLA Shri Mahendra Nagesh Ji, and Nagar Palika President Smt. Poonam Jitendra Thakur Ji.",
    summaryHi: "नगर पालिका गोटेगांव के सहयोग से मणिनागेंद्र सिंह स्मृति स्थल पर वृक्षारोपण कार्यक्रम आयोजित हुआ, जिसमें सचिव इंजी. सरदार सिंह पटेल जी, विधायक श्री महेन्द्र नागेश जी एवं नपा अध्यक्ष श्रीमती पूनम जितेन्द्र ठाकुर जी उपस्थित रहे।",
    image: '/assets/programs/18-jul-2025-vriksharopan/01.jpg',
    gallery: [
      '/assets/programs/18-jul-2025-vriksharopan/01.jpg',
      '/assets/programs/18-jul-2025-vriksharopan/02.jpg',
      '/assets/programs/18-jul-2025-vriksharopan/03.jpg',
      '/assets/programs/18-jul-2025-vriksharopan/04.jpg',
      '/assets/programs/18-jul-2025-vriksharopan/05.jpg',
      '/assets/programs/18-jul-2025-vriksharopan/06.jpg',
    ],
    photoSlotLabel: 'Work #41 · 18 July 2025 Plantation Drive',
  },
  {
    id: 'work-42',
    serialNo: 42,
    titleEn: 'Rakshabandhan Kajliyan "Vishal Bhandara" (2025)',
    titleHi: 'रक्षाबंधन कजलियां पावन पर्व पर "विशाल भंडारा"',
    pillar: 'social',
    year: 2025,
    dateLabel: '10 August 2025',
    dateLabelHi: '10 अगस्त 2025',
    location: 'Gotegaon',
    impactFigure: 'Grand Community Prasad',
    summaryEn:
      'Organized the grand annual Vishal Bhandara on the sacred occasion of Rakshabandhan Kajliyan welcoming thousands of devotees and residents.',
    summaryHi: 'रक्षाबंधन कजलियां के पावन पर्व पर 10 अगस्त 2025 को श्रद्धालुओं व नागरिकों हेतु विशाल भंडारे का आयोजन।',
    image: '/assets/programs/10-aug-2025-vishal-bhandara/01.jpg',
    gallery: [
      '/assets/programs/10-aug-2025-vishal-bhandara/01.jpg',
      '/assets/programs/10-aug-2025-vishal-bhandara/02.jpg',
      '/assets/programs/10-aug-2025-vishal-bhandara/03.jpg',
    ],
    photoSlotLabel: 'Work #42 · 10 Aug 2025 Vishal Bhandara',
  },
  {
    id: 'work-43',
    serialNo: 43,
    titleEn: 'Mega Blood Donation & Testing Camp — PM Narendra Modi’s 75th Birthday',
    titleHi: 'प्रधानमंत्री जी के 75वें जन्मदिन पर विशाल रक्तदान एवं रक्त परीक्षण शिविर',
    pillar: 'healthcare',
    year: 2025,
    dateLabel: '17 September 2025',
    dateLabelHi: '17 सितम्बर 2025',
    location: 'Gotegaon / Narsinghpur',
    impactFigure: 'Joint Camp · Sahyog Kreeda Mandal',
    summaryEn:
      'Jointly organized a mega voluntary blood donation and blood testing camp with Sahyog Kreeda Mandal commemorating Hon’ble PM Shri Narendra Modi Ji’s 75th birthday.',
    summaryHi:
      'आदरणीय प्रधानमंत्री श्री नरेंद्र मोदी जी के 75वें जन्मदिन पर सहयोग क्रीड़ा मंडल के साथ संयुक्त विशाल रक्तदान एवं रक्त परीक्षण शिविर।',
    photoSlotLabel: 'Work #43 · 17 Sept 2025 Mega Blood Camp',
  },
  {
    id: 'work-44',
    serialNo: 44,
    titleEn: '58th State-Level Senior Open Kho-Kho Championship',
    titleHi: '58वीं राज्य स्तरीय सीनियर ओपन स्टेट खो-खो प्रतियोगिता',
    pillar: 'sports',
    year: 2025,
    dateLabel: '24–26 October 2025',
    dateLabelHi: '24 से 26 अक्टूबर 2025',
    location: 'Stadium Ground, Narsinghpur',
    impactFigure: '3-Day State Championship',
    summaryEn:
      'Successfully staged Madhya Pradesh’s 58th State-Level Senior Open Kho-Kho Championship at Stadium Ground, Narsinghpur.',
    summaryHi:
      'स्टेडियम ग्राउंड, नरसिंहपुर में 24 से 26 अक्टूबर 2025 तक 58वीं राज्य स्तरीय सीनियर ओपन खो-खो प्रतियोगिता का सफल आयोजन।',
    photoSlotLabel: 'Work #44 · Oct 2025 58th State Kho-Kho',
  },
  {
    id: 'work-45',
    serialNo: 45,
    titleEn: 'Zinda Dil Cup Cricket Tournament (₹31,000 Incentive Award)',
    titleHi: 'जिंदा दिल कप क्रिकेट टूर्नामेंट (₹31,000 प्रोत्साहन राशि)',
    pillar: 'sports',
    year: 2025,
    dateLabel: '3 November 2025',
    dateLabelHi: '3 नवम्बर 2025',
    location: 'Stadium Ground, Narsinghpur',
    impactFigure: '₹31,000 Prize Grant',
    summaryEn:
      'Organized the Zinda Dil Cup Cricket Tournament at Narsinghpur Stadium Ground, presenting ₹31,000 in incentive prize money at the closing ceremony.',
    summaryHi:
      'स्टेडियम ग्राउंड नरसिंहपुर में जिंदा दिल कप क्रिकेट टूर्नामेंट का आयोजन एवं समापन पर ₹31,000/- की प्रोत्साहन राशि प्रदान की गई।',
    photoSlotLabel: 'Work #45 · 3 Nov 2025 Zinda Dil Cup',
  },
  {
    id: 'work-46',
    serialNo: 46,
    titleEn: '₹15,000 Scholarship to 3000m Gold Medalist Pushpendra Paraswal',
    titleHi: '3000 मीटर गोल्ड मेडलिस्ट धावक पुष्पेंद्र परसवाल को ₹15,000 सहयोग राशि',
    pillar: 'sports',
    year: 2025,
    dateLabel: '4 November 2025',
    dateLabelHi: '4 नवम्बर 2025',
    location: 'Narsinghpur / Bhopal State Athletics',
    impactFigure: '₹15,000 Athlete Grant',
    summaryEn:
      'Awarded ₹15,000 to Sahyog Kreeda Mandal sprinter Pushpendra Paraswal—3000m Gold Medalist at MP State Athletics Bhopal—for national-level preparation.',
    summaryHi:
      'मध्यप्रदेश राज्यस्तरीय एथलेटिक्स प्रतियोगिता भोपाल में 3000 मीटर गोल्ड मेडल विजेता धावक पुष्पेंद्र परसवाल को राष्ट्रीय तैयारी हेतु ₹15,000 सहयोग।',
    photoSlotLabel: 'Work #46 · 4 Nov 2025 Athlete Award',
  },
  {
    id: 'work-47',
    serialNo: 47,
    titleEn: 'State-Level Junior Volleyball Championship',
    titleHi: 'राज्य स्तरीय जूनियर वॉलीबॉल प्रतियोगिता',
    pillar: 'sports',
    year: 2025,
    dateLabel: '6–8 December 2025',
    dateLabelHi: '6 से 8 दिसम्बर 2025',
    location: 'Narsinghpur Stadium Ground',
    impactFigure: '3-Day State Junior Meet',
    summaryEn:
      'Hosted the State-Level Junior Volleyball Championship across three days at Narsinghpur Stadium Ground bringing together top youth squads.',
    summaryHi: '6 से 8 दिसम्बर 2025 तक नरसिंहपुर स्टेडियम ग्राउंड में राज्य स्तरीय जूनियर वॉलीबॉल प्रतियोगिता का सफल आयोजन।',
    photoSlotLabel: 'Work #47 · Dec 2025 State Volleyball',
  },
  {
    id: 'work-48',
    serialNo: 48,
    titleEn: '5-Day State-Level Hockey Championship',
    titleHi: '5 दिवसीय राज्य स्तरीय हॉकी प्रतियोगिता',
    pillar: 'sports',
    year: 2025,
    dateLabel: '10 December 2025',
    dateLabelHi: '10 दिसम्बर 2025',
    location: 'Narsinghpur / Gotegaon',
    impactFigure: '5-Day State Hockey',
    summaryEn:
      'Organized a five-day state-level hockey tournament celebrating India’s national sporting legacy and rural hockey clubs.',
    summaryHi: 'दिनांक 10 दिसम्बर 2025 से फाउंडेशन के तत्वावधान में 5 दिवसीय राज्य स्तरीय हॉकी प्रतियोगिता का आयोजन।',
    photoSlotLabel: 'Work #48 · 10 Dec 2025 State Hockey',
  },
  {
    id: 'work-49',
    serialNo: 49,
    titleEn: 'Martyr Ashish Sharma Tribute & ₹1 Lakh Family Assistance',
    titleHi: 'अमर शहीद आशीष शर्मा श्रद्धांजलि सभा एवं परिवार को ₹1 लाख सहायता',
    pillar: 'social',
    year: 2025,
    dateLabel: '28 December 2025',
    dateLabelHi: '28 दिसम्बर 2025',
    location: 'Netaji Subhash Chandra Bose Stadium, Gotegaon',
    impactFigure: '₹1,00,000 Tribute Aid',
    summaryEn:
      'On Monu Bhaiya’s Birth Anniversary at Netaji Subhash Chandra Bose Stadium, held a solemn tribute to Amar Shaheed Ashish Sharma and presented ₹1 Lakh to his family.',
    summaryHi:
      'नेताजी सुभाषचंद्र बोस स्टेडियम गोटेगांव में मोनू भैया जन्मजयंती पर अमर शहीद आशीष शर्मा श्रद्धांजलि सभा एवं परिजनों को ₹1 लाख की सहायता राशि।',
    photoSlotLabel: 'Work #49 · 28 Dec 2025 Martyr Tribute',
  },
  {
    id: 'work-50',
    serialNo: 50,
    titleEn: 'New Year Free Health Consultation Camp',
    titleHi: 'नववर्ष निःशुल्क स्वास्थ्य परामर्श शिविर',
    pillar: 'healthcare',
    year: 2026,
    dateLabel: '1 January 2026',
    dateLabelHi: '1 जनवरी 2026',
    location: 'Gotegaon',
    impactFigure: 'New Year Medical Seva',
    summaryEn:
      'Welcomed 2026 with a free community health consultation camp providing doctor checkups and preventive advice.',
    summaryHi: 'नववर्ष के प्रथम दिन 1 जनवरी 2026 को नागरिकों के लिए निःशुल्क स्वास्थ्य परामर्श शिविर का आयोजन।',
    photoSlotLabel: 'Work #50 · 1 Jan 2026 Health Camp',
  },
  {
    id: 'work-51',
    serialNo: 51,
    titleEn: 'Rewa Unit — Sacred Ganga Snan Pilgrim Send-Off',
    titleHi: 'रीवा यूनिट में श्रद्धालुओं को गंगा स्नान हेतु रवाना',
    pillar: 'social',
    year: 2026,
    dateLabel: '31 January 2026',
    dateLabelHi: '31 जनवरी 2026',
    location: 'Rewa Unit, Madhya Pradesh',
    impactFigure: '8 Event Photos · Rewa Unit',
    summaryEn:
      'On 31 January 2026, through the Rewa Unit of Mani Nagendra Singh Foundation, pilgrims were flagged off by bus for sacred Ganga Snan at Magh Mela (Prayagraj). The bus was flagged off by Hon’ble Deputy Chief Minister of Madhya Pradesh Shri Rajendra Shukla Ji in the gracious presence of Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation). Mani Nagendra Singh Foundation remains committed to community service and preserving religious and cultural values.',
    summaryHi:
      'दिनांक 31 जनवरी 2026 को मणिनागेंद्र सिंह फाउंडेशन की रीवा यूनिट द्वारा माघ मेला (प्रयागराज) में पावन गंगा स्नान हेतु श्रद्धालुओं को बस द्वारा शुभ यात्रा के लिए रवाना किया गया। मध्य प्रदेश के माननीय उपमुख्यमंत्री श्री राजेंद्र शुक्ला जी ने हरी झंडी दिखाकर श्रद्धालुओं को शुभ यात्रा हेतु रवाना किया। इस अवसर पर मणिनागेंद्र सिंह फाउंडेशन के सचिव आदरणीय इंजीनियर श्री सरदार सिंह जी पटेल की गरिमामयी उपस्थिति रही। मणिनागेंद्र सिंह फाउंडेशन सदैव समाज सेवा तथा धार्मिक एवं सांस्कृतिक मूल्यों के संरक्षण के लिए प्रतिबद्ध है।',
    photoSlotLabel: 'Work #51 · 31 Jan 2026 Rewa Unit Yatra',
    image: '/assets/rewa-ganga-snan-2026/01.jpg',
    gallery: Array.from({ length: 8 }, (_, i) => `/assets/rewa-ganga-snan-2026/${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-52',
    serialNo: 52,
    titleEn: 'Mass Marriage Convention Financial Support — Rajgarh',
    titleHi: 'ग्राम सिठौलिया, जिला राजगढ़ सामूहिक विवाह सम्मेलन सहयोग राशि',
    pillar: 'social',
    year: 2026,
    dateLabel: '6 February 2026',
    dateLabelHi: '6 फरवरी 2026',
    location: 'Village Sithauliya, Dist. Rajgarh',
    impactFigure: 'Community Wedding Aid',
    summaryEn:
      'Extended direct financial contribution supporting dignified community mass marriages at Village Sithauliya in District Rajgarh.',
    summaryHi: 'ग्राम सिठौलिया, जिला राजगढ़ में आयोजित सामूहिक विवाह सम्मेलन हेतु फाउंडेशन द्वारा आर्थिक सहयोग राशि प्रदान की गई।',
    photoSlotLabel: 'Work #52 · 6 Feb 2026 Rajgarh Mass Marriage',
  },
  {
    id: 'work-53',
    serialNo: 53,
    titleEn: 'Amgaon Chhota Leather Ball Cricket Tournament',
    titleHi: 'आमगांव छोटा लेदर बॉल क्रिकेट प्रतियोगिता',
    pillar: 'sports',
    year: 2026,
    dateLabel: '23 February 2026',
    dateLabelHi: '23 फरवरी 2026',
    location: 'Amgaon Chhota, Dist. Narsinghpur',
    impactFigure: 'Grassroots Leather Ball Cricket',
    summaryEn:
      'Sponsored and organized a competitive rural leather-ball cricket tournament at Amgaon Chhota promoting village cricketers.',
    summaryHi: 'ग्रामीण क्रिकेट खिलाड़ियों को मंच देने हेतु 23 फरवरी 2026 को आमगांव छोटा में लेदर बॉल क्रिकेट प्रतियोगिता का आयोजन।',
    photoSlotLabel: 'Work #53 · 23 Feb 2026 Amgaon Cricket',
  },
  {
    id: 'work-54',
    serialNo: 54,
    titleEn: '“Sindoor Cup – Season 1” Women’s Night Cricket Tournament',
    titleHi: '“सिंदूर कप – सीज़न 1” रात्रिकालीन महिला क्रिकेट टूर्नामेंट',
    pillar: 'sports',
    year: 2026,
    dateLabel: '14–15 March 2026',
    dateLabelHi: '14–15 मार्च 2026',
    location: 'Narsinghpur Stadium Ground',
    impactFigure: 'Floodlit Women’s Championship',
    summaryEn:
      'Landmark floodlit women’s night cricket championship held at Narsinghpur Stadium Ground celebrating female sporting leadership.',
    summaryHi:
      'नरसिंहपुर स्टेडियम ग्राउंड में 14–15 मार्च को भव्य “सिंदूर कप – सीज़न 1” रात्रिकालीन महिला क्रिकेट टूर्नामेंट का सफल आयोजन।',
    photoSlotLabel: 'Work #54 · March 2026 Sindoor Cup',
  },
  {
    id: 'work-55',
    serialNo: 55,
    titleEn: 'District-Level Night Kabaddi Tournament — Singhpur Bada',
    titleHi: 'जिला स्तरीय रात्रिकालीन कबड्डी प्रतियोगिता — सिंहपुर बड़ा',
    pillar: 'sports',
    year: 2026,
    dateLabel: '4 April 2026',
    dateLabelHi: '4 अप्रैल 2026',
    location: 'Singhpur Bada, Dist. Narsinghpur',
    impactFigure: 'Floodlit District Kabaddi',
    summaryEn:
      'Hosted a vibrant district-level floodlit night kabaddi competition at Singhpur Bada drawing top rural teams from across Narsinghpur.',
    summaryHi: '4 अप्रैल 2026 को सिंहपुर बड़ा में भव्य जिला स्तरीय रात्रिकालीन कबड्डी प्रतियोगिता का आयोजन।',
    photoSlotLabel: 'Work #55 · 4 April 2026 Night Kabaddi',
  },
  {
    id: 'work-56',
    serialNo: 56,
    titleEn: 'Monu Bhaiya Death Anniversary Tribute, Blood Camp, Plantation & Sunderkand',
    titleHi: 'मोनू भैया पुण्यतिथि — श्रद्धांजलि सभा, रक्तदान, सैनिक स्कूल वृक्षारोपण व सुंदरकांड',
    pillar: 'social',
    year: 2026,
    dateLabel: '1 May 2026',
    dateLabelHi: '1 मई 2026',
    location: 'Gotegaon & Sainik School Campus',
    impactFigure: '4-Fold Memorial Seva',
    summaryEn:
      'Observed the remembrance day of Shri Mani Nagendra Singh Patel ("Monu Bhaiya") through a tribute assembly, blood donation camp, tree plantation at Sainik School, and Sunderkand Path.',
    summaryHi:
      'श्री मणिनागेंद्र सिंह जी पटेल (मोनू भैया) की पुण्यतिथि पर श्रद्धांजलि सभा, रक्तदान शिविर, सैनिक स्कूल में वृक्षारोपण एवं सुंदरकांड पाठ।',
    photoSlotLabel: 'Work #56 · 1 May 2026 Memorial Seva',
  },
  {
    id: 'work-57',
    serialNo: 57,
    titleEn: 'Narsingh Temple Renovation & Construction Work (₹12 Lakh)',
    titleHi: '₹12 लाख की लागत से नरसिंह मंदिर जीर्णोद्धार एवं निर्माण कार्य',
    pillar: 'social',
    year: 2026,
    dateLabel: '2025–2026',
    dateLabelHi: '2025–2026',
    location: 'District Narsinghpur',
    impactFigure: '₹12 Lakh Heritage Work',
    summaryEn:
      'Undertook major ₹12 Lakh renovation and structural construction work preserving the historic Narsingh Temple heritage for devotees.',
    summaryHi: 'आस्था एवं सांस्कृतिक विरासत के संरक्षण हेतु ₹12 लाख की लागत से नरसिंह मंदिर जीर्णोद्धार एवं निर्माण कार्य।',
    photoSlotLabel: 'Work #57 · ₹12 Lakh Narsingh Temple',
  },
  {
    id: 'work-58',
    serialNo: 58,
    titleEn: 'Financial Assistance to Rifle Shooter Ms. Pratigya Patel',
    titleHi: 'सुश्री प्रतिज्ञा पटेल को राइफल शूटिंग हेतु आर्थिक सहयोग',
    pillar: 'sports',
    year: 2026,
    dateLabel: '2025–2026',
    dateLabelHi: '2025–2026',
    location: 'Gotegaon / State Shooting Circuit',
    impactFigure: 'Direct Athlete Sponsorship',
    summaryEn:
      'Provided direct financial assistance to rising rifle shooter Ms. Pratigya Patel supporting high-level shooting training and championship participation.',
    summaryHi: 'प्रतिभाशाली निशानेबाज सुश्री प्रतिज्ञा पटेल को राइफल शूटिंग के प्रशिक्षण एवं प्रतियोगिताओं हेतु प्रत्यक्ष आर्थिक सहयोग प्रदान किया गया।',
    photoSlotLabel: 'Work #58 · Rifle Shooting Scholarship',
  },
  {
    id: 'work-59',
    serialNo: 59,
    titleEn: 'Vishal Inami Dangal 2026 (Narsingh Khel Mahotsav)',
    titleHi: 'विशाल ईनामी दंगल 2026 (नरसिंह खेल महोत्सव)',
    pillar: 'sports',
    year: 2026,
    dateLabel: 'Dec 2026',
    dateLabelHi: 'दिसंबर 2026',
    location: 'Shivaji Ground (Church Ground), Narsinghpur',
    impactFigure: '87 Wrestler Bouts · Floodlit Championship',
    summaryEn:
      'Grand floodlit Vishal Inami Dangal held under Narsingh Khel Mahotsav 2026 at Shivaji Ground (Church Ground), Narsinghpur, featuring 87 wrestler bouts, championship trophies, shields, and huge public turnout.',
    summaryHi:
      'नरसिंह खेल महोत्सव 2026 के अंतर्गत शिवाजी मैदान (चर्च ग्राउंड), नरसिंहपुर में रात्रिकालीन विशाल ईनामी दंगल का भव्य आयोजन (87 जोड़े पहलवान)। विजेताओं को शील्ड, गदा, मेडल व ट्रॉफी से सम्मानित किया गया।',
    photoSlotLabel: 'Work #59 · Vishal Inami Dangal 2026',
    image: FOUNDATION_IMAGES.dangal,
    gallery: [
      '/assets/aistudio/FB_IMG_1797449974810_b6b047e0.jpg',
      '/assets/aistudio/FB_IMG_1797449930581_a89e8a0e.jpg',
      '/assets/aistudio/FB_IMG_1797449961384_4b507b02.jpg',
      '/assets/aistudio/FB_IMG_1797449944835_cacb1f30.jpg',
      '/assets/aistudio/FB_IMG_1797449951882_3891cc2f.jpg',
      '/assets/aistudio/FB_IMG_1797449959351_dd7c0644.jpg',
      '/assets/aistudio/FB_IMG_1797449924187_cf9071f8.jpg',
      '/assets/aistudio/FB_IMG_1797449981154_c46eaf75.jpg',
      '/assets/aistudio/FB_IMG_1797449919824_1ee77f08.jpg',
      '/assets/aistudio/FB_IMG_1797449910140_4b2d0ed0.jpg',
      '/assets/aistudio/FB_IMG_1797449956001_78d63376.jpg',
      '/assets/aistudio/FB_IMG_1797449970788_ed0e9e3b.jpg',
      '/assets/aistudio/FB_IMG_1797449977935_09afb878.jpg',
      '/assets/aistudio/FB_IMG_1797449916133_beeb462f.jpg',
    ],
  },
  {
    id: 'work-60',
    serialNo: 60,
    titleEn: 'State-Level Hockey Tournament 2026 (Narsingh Khel Mahotsav)',
    titleHi: 'राज्य स्तरीय हॉकी टूर्नामेंट 2026 (नरसिंह खेल महोत्सव)',
    pillar: 'sports',
    year: 2026,
    dateLabel: 'Dec 2026',
    dateLabelHi: 'दिसंबर 2026',
    location: 'Narsinghpur',
    impactFigure: 'State-Level Teams & Matchday Action',
    summaryEn:
      'State-level Hockey Championship conducted under Narsingh Khel Mahotsav 2026 in Narsinghpur, bringing together premier hockey teams from across Madhya Pradesh.',
    summaryHi:
      'नरसिंह खेल महोत्सव 2026 के अंतर्गत नरसिंहपुर में राज्य स्तरीय हॉकी टूर्नामेंट का सफल आयोजन, जिसमें प्रदेशभर की प्रमुख हॉकी टीमों ने भाग लिया।',
    photoSlotLabel: 'Work #60 · State-Level Hockey Tournament 2026',
    image: FOUNDATION_IMAGES.hockey,
  },
  {
    id: 'work-61',
    serialNo: 61,
    titleEn: 'District-Level Kho-Kho Tournament (Narsingh Khel Mahotsav 2026–27)',
    titleHi: 'जिला स्तरीय खो-खो प्रतियोगिता (नरसिंह खेल महोत्सव 2026–27)',
    pillar: 'sports',
    year: 2026,
    dateLabel: '20 Dec 2026',
    dateLabelHi: '20 दिसंबर 2026',
    location: 'Narsinghpur',
    impactFigure: 'Girls & Boys District Finals',
    summaryEn:
      'Completed district-level Kho-Kho championship under Narsingh Khel Mahotsav 2026–27. Girls Winner: Shivaji Club Barman, Runner-up: Unity Club; Boys Winner: Senior Unity Club Narsinghpur, Runner-up: Junior Unity Club Narsinghpur.',
    summaryHi:
      'नरसिंह खेल महोत्सव 2026–27 के अंतर्गत जिला स्तरीय खो-खो प्रतियोगिता सम्पन्न। बालिका वर्ग विजेता: शिवाजी क्लब बरमान, उपविजेता: यूनिटी क्लब; बालक वर्ग विजेता: सीनियर यूनिटी क्लब नरसिंहपुर, उपविजेता: जूनियर यूनिटी क्लब नरसिंहपुर।',
    photoSlotLabel: 'Work #61 · District Kho-Kho Tournament',
  },
  {
    id: 'work-62',
    serialNo: 62,
    titleEn: 'Virat Kavi Sammelan — 102nd Birth Anniversary of Shri Atal Bihari Vajpayee Ji',
    titleHi: 'विराट कवि सम्मेलन — श्रद्धेय अटल बिहारी वाजपेयी जी 102वीं जन्म जयंती',
    pillar: 'social',
    year: 2026,
    dateLabel: '25 Dec 2026',
    dateLabelHi: '25 दिसंबर 2026',
    location: 'Atal Path, Narsinghpur',
    impactFigure: '24 HD Event Photos & Live Replay',
    summaryEn:
      'Grand Akhil Bhartiya Virat Kavi Sammelan held at Atal Path, Narsinghpur under Mani Nagendra Singh Foundation, graced by Former Minister of State Hon’ble Shri Jalam Singh Ji Patel.',
    summaryHi:
      'मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में अटल पथ, नरसिंहपुर में विराट कवि सम्मेलन सम्पन्न, जिसमें पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल ने कवियों का सम्मान किया।',
    photoSlotLabel: 'Work #62 · Virat Kavi Sammelan',
    image: '/assets/kavi-sammelan/kavi-01.jpg',
    gallery: Array.from({ length: 24 }, (_, i) => `/assets/kavi-sammelan/kavi-${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-63',
    serialNo: 63,
    titleEn: 'Smriti Sthal Floral Tribute Program — Birth Anniversary',
    titleHi: 'स्मृति स्थल पर श्रद्धांजलि कार्यक्रम — जन्म जयंती',
    pillar: 'social',
    year: 2026,
    dateLabel: '28 Dec 2026',
    dateLabelHi: '28 दिसंबर 2026',
    location: 'Smriti Sthal, Gotegaon',
    impactFigure: '5 Event Photos',
    summaryEn:
      'Solemn tribute program at the Smriti Sthal on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya), attended by Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation), family members, and dignitaries.',
    summaryHi:
      'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती (28 दिसंबर 2026) पर स्मृति स्थल पर श्रद्धांजलि कार्यक्रम सम्पन्न। इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन), परिवारजन एवं गणमान्यजनों ने पुष्पांजलि अर्पित की।',
    photoSlotLabel: 'Work #63 · Smriti Sthal Tribute',
    image: '/assets/jayanti-2026/01-tribute.jpg',
    gallery: ['/assets/jayanti-2026/01-tribute.jpg', '/assets/jayanti-2026/02-pushpanjali.jpg', '/assets/jayanti-2026/03-smriti-sthal.jpg', '/assets/jayanti-2026/04-portrait.jpg', '/assets/jayanti-2026/05-group.jpg'],
  },
  {
    id: 'work-64',
    serialNo: 64,
    titleEn: 'Poojan & Statue Garlanding at Shri Dev Thakur Baba Mandir',
    titleHi: 'श्री देव ठाकुर बाबा मंदिर में पूजन-अर्चन एवं प्रतिमा माल्यार्पण',
    pillar: 'social',
    year: 2026,
    dateLabel: '28 Dec 2026',
    dateLabelHi: '28 दिसंबर 2026',
    location: 'Shri Dev Thakur Baba Mandir, Gotegaon',
    impactFigure: '6 Event Photos',
    summaryEn:
      'Poojan of Shri Dev Thakur Baba Maharaj and floral garlanding of Monu Bhaiya’s statue with Engineer Shri Sardar Singh Ji Patel (Secretary) and Monu Bhaiya Mitra Mandal.',
    summaryHi:
      'नगर देवता श्री देव ठाकुर बाबा मंदिर, गोटेगाँव में पूजन-अर्चन एवं मोनू भैया की प्रतिमा पर माल्यार्पण। इंजीनियर श्री सरदार सिंह जी पटेल (सचिव) एवं समस्त मोनू भैया मित्र मंडल उपस्थित रहे।',
    photoSlotLabel: 'Work #64 · Thakur Baba Mandir Tribute',
    image: '/assets/jayanti-2026/thakur-baba/01.jpg',
    gallery: Array.from({ length: 6 }, (_, i) => `/assets/jayanti-2026/thakur-baba/${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-65',
    serialNo: 65,
    titleEn: 'Blanket Distribution at Paramhansi (Jhoteshwar) Old Age Home',
    titleHi: 'परमहंसी (झोतेश्वर) स्थित वृद्धाश्रम में कंबल वितरण सेवा कार्य',
    pillar: 'social',
    year: 2026,
    dateLabel: '28 Dec 2026',
    dateLabelHi: '28 दिसंबर 2026',
    location: 'Vriddhashram, Paramhansi (Jhoteshwar)',
    impactFigure: '7 Event Photos',
    summaryEn:
      'On 28 December 2026, on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (Monu Bhaiya), blankets were distributed to elderly residents at the Vriddhashram (Old Age Home) in Paramhansi (Jhoteshwar) by Mani Nagendra Singh Agriculture Farmer Producer Company.',
    summaryHi:
      '28 दिसंबर 2026 (प्रातः 9:45 बजे) को मोनू भैया की जन्म जयंती पर परमहंसी (झोतेश्वर) स्थित वृद्धाश्रम में मणिनागेंद्र सिंह एग्रीकल्चर फॉर्मर प्रोड्यूसर कंपनी द्वारा वृद्धजनों को कंबल वितरित किए गए।',
    photoSlotLabel: 'Work #65 · Paramhansi Vriddhashram Blanket Distribution',
    image: '/assets/jayanti-2026/vriddhashram/01.jpg',
    gallery: Array.from({ length: 7 }, (_, i) => `/assets/jayanti-2026/vriddhashram/${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-66',
    serialNo: 66,
    titleEn: 'Mega Blood Donation & Free Physiotherapy Camp',
    titleHi: 'विशाल रक्तदान एवं निःशुल्क फिजियोथैरेपी शिविर',
    pillar: 'healthcare',
    year: 2026,
    dateLabel: '28 Dec 2026',
    dateLabelHi: '28 दिसंबर 2026',
    location: 'Govt. Primary / Community Health Center, Gotegaon',
    impactFigure: '82 Blood Units · 125 Physio Checkups',
    summaryEn:
      'Continuing a 15-year tradition by Monu Bhaiya Mitra Mandal and Mani Nagendra Singh Foundation with Om Physiotherapy Clinic. 82 units of blood donated and 125 citizens examined. Special continuous support from Municipal Council (Nagar Palika) staff, Police Administration, Revenue Department, and Health Department team.',
    summaryHi:
      'विगत 15 वर्षों की परंपरा के अनुसार मोनू भैया मित्र मंडल, मणिनागेंद्र सिंह फाउंडेशन व ओम फिजियोथैरेपी क्लिनिक के सहयोग से 82 यूनिट रक्तदान एवं 125 नागरिकों का निःशुल्क फिजियोथैरेपी परीक्षण सम्पन्न। नगर पालिका कर्मचारियों का विशेष एवं निरंतर सहयोग रहा।',
    photoSlotLabel: 'Work #66 · Blood Donation & Physio Camp',
    image: '/assets/jayanti-2026/blood-physio/01.jpg',
    gallery: Array.from({ length: 20 }, (_, i) => `/assets/jayanti-2026/blood-physio/${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-67',
    serialNo: 67,
    titleEn: 'Grand Tennis Ball Cricket Tournament Inauguration (16 Teams)',
    titleHi: 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट शुभारंभ (16 टीमों का महा मुकाबला)',
    pillar: 'sports',
    year: 2026,
    dateLabel: '28 Dec 2026',
    dateLabelHi: '28 दिसंबर 2026',
    location: 'Netaji Subhash Chandra Bose Mini Stadium, Gotegaon',
    impactFigure: '16 Teams · ₹2L Winner / ₹1L Runner-Up',
    summaryEn:
      'Inaugurated by Former Minister of State Hon’ble Shri Jalam Singh Ji Patel on 28 Dec 2026. Winner: ₹2,00,000/- & Trophy; Runner-Up: ₹1,00,000/- & Trophy.',
    summaryHi:
      'पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल के करकमलों से शुभारंभ। विजेता – ₹2,00,000/- एवं ट्रॉफी, उपविजेता – ₹1,00,000/- एवं ट्रॉफी।',
    photoSlotLabel: 'Work #67 · Tennis Ball Cricket Tournament',
    image: '/assets/jayanti-2026/cricket/01.jpg',
    gallery: Array.from({ length: 10 }, (_, i) => `/assets/jayanti-2026/cricket/${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-68',
    serialNo: 68,
    titleEn: 'Tribute & Garlanding at Mani Nagendra Singh Agriculture FPO Ltd.',
    titleHi: 'मणिनागेंद्र सिंह एग्रीकल्चर फार्मर प्रोड्यूसर कंपनी लिमिटेड में श्रद्धांजलि',
    pillar: 'social',
    year: 2026,
    dateLabel: '28 Dec 2026',
    dateLabelHi: '28 दिसंबर 2026',
    location: 'Gotegaon',
    impactFigure: '5 Event Photos',
    summaryEn:
      'Floral tribute and portrait garlanding attended by Engineer Shri Sardar Singh Ji Patel (Secretary), former MLA Shri Hakam Singh Ji Chadhar (Joint Secretary), Eng. Shri Devdatt Pachouri Ji, and all FPO members.',
    summaryHi:
      'इंजीनियर श्री सरदार सिंह जी पटेल (सचिव), सह सचिव एवं पूर्व विधायक श्री हाकम सिंह जी चढ़ार, इंजी. श्री देवदत्त पचौरी जी सहित समस्त सदस्यों द्वारा श्रद्धांजलि एवं माल्यार्पण।',
    photoSlotLabel: 'Work #68 · Agriculture FPO Tribute',
    image: '/assets/jayanti-2026/fpo/01.jpg',
    gallery: Array.from({ length: 5 }, (_, i) => `/assets/jayanti-2026/fpo/${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-69',
    serialNo: 69,
    titleEn: 'Birth Anniversary Tribute by Mani Nagendra Singh Sainik School (Senior & Junior Wing)',
    titleHi: 'मणिनागेंद्र सिंह सैनिक स्कूल (सीनियर एवं जूनियर विंग) द्वारा श्रद्धांजलि',
    pillar: 'education',
    year: 2026,
    dateLabel: '28 Dec 2026',
    dateLabelHi: '28 दिसंबर 2026',
    location: 'Smriti Sthal & Junior Wing, Gotegaon',
    impactFigure: '7 Event Photos',
    summaryEn:
      'Senior Wing tribute by Captain Shri Bharat Kumar Sharma and school staff at Smriti Sthal, alongside remembrance glimpses from Mani Nagendra Singh Sainik School Junior Wing, Gotegaon.',
    summaryHi:
      'कैप्टन श्री भरत कुमार शर्मा व सीनियर विंग स्टाफ द्वारा स्मृति स्थल पर श्रद्धांजलि तथा जूनियर विंग गोटेगाँव में जन्म जयंती की सुंदर झलकियाँ।',
    photoSlotLabel: 'Work #69 · Sainik School Tribute',
    image: '/assets/jayanti-2026/sainik-school/01.jpg',
    gallery: Array.from({ length: 7 }, (_, i) => `/assets/jayanti-2026/sainik-school/${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-70',
    serialNo: 70,
    titleEn: 'Sneh Bhoj (Vati-Bharta) Community Feast',
    titleHi: 'स्नेह भोज (वाटी-भर्ता) कार्यक्रम',
    pillar: 'social',
    year: 2026,
    dateLabel: '28 Dec 2026',
    dateLabelHi: '28 दिसंबर 2026',
    location: 'Shri Parshuram Bhawan, Gohchar (Gotegaon)',
    impactFigure: '9 Event Photos',
    summaryEn:
      'Community feast (Vati-Bharta) held at Shri Parshuram Bhawan, near Jila Phatak, Gohchar (Gotegaon) on Monu Bhaiya’s birth anniversary, attended by Engineer Shri Sardar Singh Ji Patel (Secretary).',
    summaryHi:
      'श्री परशुराम भवन, जिला फाटक के पास, गोंहचर (गोटेगाँव) में जन्म जयंती के अवसर पर स्नेह भोज (वाटी-भर्ता) कार्यक्रम सम्पन्न। सचिव इंजीनियर श्री सरदार सिंह जी पटेल शामिल रहे।',
    photoSlotLabel: 'Work #70 · Sneh Bhoj (Vati-Bharta)',
    image: '/assets/jayanti-2026/sneh-bhoj/01.jpg',
    gallery: Array.from({ length: 9 }, (_, i) => `/assets/jayanti-2026/sneh-bhoj/${String(i + 1).padStart(2, '0')}.jpg`),
  },
  {
    id: 'work-71',
    serialNo: 71,
    titleEn: 'District Level Judo Competition 2026-27 (Narsingh Khel Mahotsav)',
    titleHi: 'जिला स्तरीय बालक-बालिका जूडो प्रतियोगिता 2026-27 (संपन्न)',
    pillar: 'sports',
    year: 2026,
    dateLabel: '31 December 2026',
    dateLabelHi: '31 दिसंबर 2026',
    location: 'Assembly Hall, Narsinghpur',
    impactFigure: '~90 Players · 10 Event Photos',
    summaryEn:
      'On 31 December 2026, the District Level Boys & Girls Judo Competition 2026-27 was successfully completed at Assembly Hall, Narsinghpur under Mani Nagendra Singh Foundation with approximately 90 players participating. All winners, runners-up, and coaches were honored with mementos. Dignitaries included Dr. Anant Dubey Ji (Chairman, Red Cross Society), Eng. Sunil Kothari Ji, Devendra Dubey Ji, Manish Katare Ji, Arpit Saxena Ji, Ashok Namdev Ji, Smt. Preeti Kaurav Ji, Smt. Neetu Shrivastava Ji, Ms. Deepika Dhanak Ji, Smt. Radha Choudhary Ji, Smt. Vijayshree Vishwakarma Ji, Ms. Nisha Mishra Ji, Smt. Jiji Bai Lodhi Ji, Ms. Shivani Mehra Ji, Ms. Kajal Verma Ji, Ms. Radha Noriya Ji, and Ms. Ragini Rajput Ji.',
    summaryHi:
      'दिनांक 31 दिसंबर 2026 को असेंबली हॉल, नरसिंहपुर में मणिनागेंद्र सिंह फाउंडेशन के तत्वावधान में आयोजित जिला स्तरीय बालक-बालिका जूडो प्रतियोगिता 2026-27 में लगभग 90 खिलाड़ियों ने उत्साहपूर्वक सहभागिता की। पुरस्कार वितरण समारोह में सभी विजेता एवं उपविजेता खिलाड़ियों तथा समस्त कोचों को स्मृति चिन्ह भेंट कर सम्मानित किया गया। इस अवसर पर श्री डॉ. अनंत दुबे जी (चेयरमैन, रेडक्रॉस सोसायटी), श्री इंजीनियर सुनील कोठारी जी, श्री देवेंद्र दुबे जी, श्री मनीष कटारे जी, श्री अर्पित सक्सेना जी, श्री अशोक नामदेव जी, श्रीमती प्रीति कौरव जी, श्रीमती नीतू श्रीवास्तव जी, सुश्री दीपिका धानक जी, श्रीमती राधा चौधरी जी, श्रीमती विजयश्री विश्वकर्मा जी, सुश्री निशा मिश्रा जी, श्रीमती जीजी बाई लोधी जी, सुश्री शिवानी मेहरा जी, सुश्री काजल वर्मा जी, सुश्री राधा नोरिया जी एवं सुश्री रागिनी राजपूत जी की गरिमामयी उपस्थिति रही।',
    photoSlotLabel: 'Work #71 · 31 Dec 2026 District Judo Competition',
    image: '/assets/judo-2026/01.jpg',
    gallery: Array.from({ length: 10 }, (_, i) => `/assets/judo-2026/${String(i + 1).padStart(2, '0')}.jpg`),
  },
];

// Continuous Ongoing Works ("अन्य निरंतर जनहित कार्य") from the Foundation's Official Record
export const ONGOING_CONTINUOUS_WORKS: OngoingServiceCategory[] = [
  {
    id: 'ongoing-social',
    pillar: 'social',
    titleEn: 'Social & Humanitarian Seva',
    titleHi: 'सामाजिक क्षेत्र में निरंतर सेवा',
    pointsEn: [
      'Tree plantation drives on birth anniversaries of national icons and great leaders',
      'Winter Service Campaign: blanket and clothing distribution to poor, orphaned, and needy citizens',
      'Warm winter sweaters and woollens distributed to underprivileged students in schools',
      'Regular fruit and blanket distribution across orphanages and old-age homes',
    ],
    pointsHi: [
      'महापुरुषों की जयंती पर नियमित वृक्षारोपण अभियान',
      'शीतकालीन सेवा अभियान — गरीब, अनाथ एवं जरूरतमंद लोगों को कंबल एवं वस्त्र वितरण',
      'विद्यालयों में निर्धन विद्यार्थियों को गर्म कपड़ों का वितरण',
      'अनाथालय एवं वृद्धाश्रम में फल एवं कंबल वितरण',
    ],
  },
  {
    id: 'ongoing-health',
    pillar: 'healthcare',
    titleEn: 'Emergency Healthcare Relief',
    titleHi: 'स्वास्थ्य क्षेत्र में निरंतर सहयोग',
    pointsEn: [
      'Free medical-grade Oxygen Concentrators provided to town and rural citizens on demand',
      'Immediate home respiratory support giving relief to families during critical medical emergencies',
    ],
    pointsHi: [
      'नगर व क्षेत्र के नागरिकों को आवश्यकता अनुसार निःशुल्क ऑक्सीजन कंसंट्रेटर उपलब्ध कराना',
      'कठिन चिकित्सीय परिस्थितियों में अनेक परिवारों को त्वरित जीवनरक्षक राहत एवं सहायता',
    ],
  },
  {
    id: 'ongoing-edu',
    pillar: 'education',
    titleEn: 'Educational Upliftment',
    titleHi: 'शिक्षा क्षेत्र में निरंतर योगदान',
    pointsEn: [
      'Full tuition fee and study-material expenses borne for students from poor and helpless families',
      'Annual felicitation and awards for top-scoring Class 10th and 12th board students every year',
    ],
    pointsHi: [
      'गरीब एवं असहाय परिवारों के छात्र-छात्राओं की फीस एवं अध्ययन सामग्री का खर्च फाउंडेशन द्वारा वहन',
      'प्रत्येक वर्ष कक्षा 10वीं एवं 12वीं में उच्च अंक प्राप्त करने वाले मेधावी विद्यार्थियों का सम्मान एवं पुरस्कार',
    ],
  },
  {
    id: 'ongoing-sports',
    pillar: 'sports',
    titleEn: 'Sports & Athlete Sponsorship',
    titleHi: 'खेल क्षेत्र में प्रतिभा प्रोत्साहन',
    pointsEn: [
      'Direct financial aid to underprivileged talented athletes preparing for state & national meets',
      '₹15,000 grant to MP State 3000m Gold Medalist Pushpendra Paraswal & rifle shooting aid to Pratigya Patel',
    ],
    pointsHi: [
      'निर्धन एवं प्रतिभाशाली खिलाड़ियों को उच्च स्तरीय प्रतियोगिताओं की तैयारी हेतु आर्थिक सहायता',
      'गोल्ड मेडलिस्ट धावक पुष्पेंद्र परसवाल को ₹15,000 एवं सुश्री प्रतिज्ञा पटेल को राइफल शूटिंग हेतु सहयोग',
    ],
  },
];

export const LEADERSHIP_PRINCIPAL: LeaderProfile[] = [
  {
    name: 'Shri Prahlad Singh Patel',
    nameHi: 'श्री प्रहलाद सिंह पटेल जी',
    designationEn: 'President',
    designationHi: 'अध्यक्ष',
    credential: "Hon'ble Minister of Panchayat & Rural Development and Labour, Govt. of MP",
    credentialHi: 'माननीय मंत्री, पंचायत एवं ग्रामीण विकास तथा श्रम विभाग, मध्य प्रदेश शासन',
    initials: 'PP',
    photo: '/assets/aistudio/01_Shri_Prahlad_Singh_Patel_portrait.webp',
    tier: 'principal',
  },
  {
    name: 'Shri Jalam Singh Patel',
    nameHi: 'श्री जालम सिंह पटेल जी',
    designationEn: 'Education Committee Chairman & Senior Patron',
    designationHi: 'शिक्षा समिति अध्यक्ष एवं वरिष्ठ संरक्षक',
    credential: 'Former Minister of State, Govt. of Madhya Pradesh',
    credentialHi: 'पूर्व राज्य मंत्री, मध्य प्रदेश शासन',
    initials: 'JP',
    photo: '/assets/aistudio/02_Shri_Jalam_Singh_Patel_1ff52aeb.webp',
    tier: 'principal',
  },
  {
    name: 'Smt. Sumanlata Patel',
    nameHi: 'श्रीमती सुमनलता पटेल जी',
    designationEn: 'Vice President & Chairperson (Young Cadets Wing)',
    designationHi: 'उपाध्यक्ष एवं चेयरपर्सन (यंग कैडेट्स विंग)',
    credential: 'Social Welfare & Women Empowerment Leadership',
    credentialHi: 'सामाजिक कल्याण एवं महिला सशक्तिकरण नेतृत्व',
    initials: 'SP',
    photo: '/assets/aistudio/03_Smt._Sumanlata_Patel_34463f6a.webp',
    tier: 'principal',
  },
  {
    name: 'Er. Sardar Singh Patel',
    nameHi: 'इं. सरदार सिंह पटेल जी',
    designationEn: 'Secretary',
    designationHi: 'सचिव',
    credential: 'Operations, Infrastructure & Institutional Governance',
    credentialHi: 'संस्थागत प्रबंधन, अधोसंरचना एवं संचालन नेतृत्व',
    initials: 'SS',
    photo: '/assets/aistudio/04_Er._Sardar_Singh_Patel_500c7803.webp',
    tier: 'principal',
  },
  {
    name: 'Shri Hakam Singh Chadhar (Ex MLA, Gotegaon)',
    nameHi: 'श्री हाकम सिंह चढ़ार जी (पूर्व विधायक, गोटेगांव)',
    designationEn: 'Joint Secretary',
    designationHi: 'सह-सचिव',
    credential: 'Former Member of Legislative Assembly, Gotegaon',
    credentialHi: 'पूर्व विधायक, गोटेगांव विधानसभा',
    initials: 'HC',
    photo: '/assets/aistudio/05_Shri_Hakam_Singh_Chadhar_1d0eac2a.webp',
    tier: 'principal',
  },
  {
    name: 'Shri Rao Hemraj Singh Patel',
    nameHi: 'श्री राव हेमराज सिंह पटेल जी',
    designationEn: 'Treasurer',
    designationHi: 'कोषाध्यक्ष',
    credential: 'Financial Transparency, Audit & 80G Compliance',
    credentialHi: 'वित्तीय पारदर्शिता, लेखा परीक्षण एवं 80G अनुपालन',
    initials: 'HR',
    photo: '/assets/aistudio/06_Shri_Rao_Hemraj_Singh_Patel_48c58b4c.webp',
    tier: 'principal',
  },
];

export const EXECUTIVE_MEMBERS: LeaderProfile[] = [
  { name: 'Smt. Pushplata Patel', nameHi: 'श्रीमती पुष्पलता पटेल जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'PP', photo: '/assets/aistudio/passport/07_Smt._Pushplata__Patel_c7d3b234.jpg', tier: 'executive' },
  { name: 'Shri Rajendra Kumar Patel', nameHi: 'श्री राजेंद्र कुमार पटेल जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'RP', photo: '/assets/aistudio/passport/08_Shri_Rajendra_Kumar_Patel_133ef5aa.jpg', tier: 'executive' },
  { name: 'Ms. Pratigya Patel', nameHi: 'सुश्री प्रतिज्ञा पटेल जी', designationEn: 'Health Committee & Executive Member', designationHi: 'स्वास्थ्य समिति एवं कार्यकारिणी सदस्य', initials: 'PP', photo: '/assets/aistudio/passport/09_Ms._Pratigya_Patel_18d808d0.jpg', tier: 'executive' },
  { name: 'Shri Neer Gulia', nameHi: 'श्री नीर गुलिया जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'NG', photo: '/assets/aistudio/passport/10_Shri_Neer_Gulia_cf8526c2.jpg', tier: 'executive' },
  { name: 'Shri Pankaj Chouksey', nameHi: 'श्री पंकज चौकसे जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'PC', photo: '/assets/aistudio/passport/11_Shri_Pankaj_Chouksey_0ac8a3fb.jpg', tier: 'executive' },
  { name: 'Shri Shakti Singh Rajput', nameHi: 'श्री शक्ति सिंह राजपूत जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'SR', photo: '/assets/aistudio/passport/12_Shri_Shakti_Singh_Rajput_11a7e7ec.jpg', tier: 'executive' },
  { name: 'Smt. Pooja Rajput', nameHi: 'श्रीमती पूजा राजपूत जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'PR', photo: '/assets/aistudio/white/pooja_rajput.jpg', tier: 'executive' },
  { name: 'Shri Anand Kochar', nameHi: 'श्री आनंद कोचर जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'AK', photo: '/assets/aistudio/white/anand_kochar.jpg', tier: 'executive' },
  { name: 'Shri Jitendra Singh Thakur', nameHi: 'श्री जितेन्द्र सिंह ठाकुर जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'JT', photo: '/assets/aistudio/passport/Gemini_Generated_Image_2ir8sw2ir8sw2ir8_36b0a25e.jpg', tier: 'executive' },
  { name: 'Shri Govind Singh Lodhi', nameHi: 'श्री गोविन्द सिंह लोधी जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'GL', photo: '/assets/aistudio/white/govind_lodhi.jpg', tier: 'executive' },
  { name: 'Shri Aditya Patel', nameHi: 'श्री आदित्य पटेल जी', designationEn: 'Executive Committee Member', designationHi: 'कार्यकारिणी सदस्य', initials: 'AP', photo: '/assets/aistudio/white/aditya_patel.jpg', tier: 'executive' },
];

export const ANNUAL_CALENDAR: CalendarMilestone[] = [
  {
    id: 'cal-april',
    monthLabelEn: 'April',
    monthLabelHi: 'अप्रैल',
    dateWindow: 'Every April',
    dateWindowHi: 'प्रतिवर्ष अप्रैल',
    titleEn: 'River Cleanliness & Plantation Drive',
    titleHi: 'नदी स्वच्छता एवं वृक्षारोपण अभियान',
    pillar: 'environment',
    location: 'Maa Narmada Ghats & Singri Basin',
    locationHi: 'माँ नर्मदा के प्रमुख घाट एवं सींगरी नदी क्षेत्र',
    summaryEn:
      'Pre-monsoon riverfront desilting, ghat cleanliness at Amarkantak, Mahadev Pipariya & Barman, and native sapling preparation across river corridors.',
    summaryHi:
      'माँ नर्मदा के प्रमुख घाटों व सींगरी नदी क्षेत्र में स्वच्छता श्रमदान, प्लास्टिक उन्मूलन एवं स्वदेशी पौधरोपण की तैयारी।',
    scheduleItems: [
      'Ghat cleaning & plastic-free awareness drives at Mahadev Pipariya & Amarkantak',
      'Desilting and bank stabilization inspection along Singri River stretch',
      'Community sapling adoption & water conservation pledge',
    ],
    scheduleItemsHi: [
      'महादेव पिपरिया एवं अमरकंटक घाटों पर स्वच्छता श्रमदान और प्लास्टिक मुक्ति अभियान',
      'सींगरी नदी क्षेत्र में गाद सफाई व तट संरक्षण का निरीक्षण',
      'सामुदायिक पौधरोपण एवं जल संरक्षण संकल्प',
    ],
  },
  {
    id: 'cal-may-kabaddi',
    monthLabelEn: 'May (1st Week)',
    monthLabelHi: 'मई (प्रथम सप्ताह)',
    dateWindow: '1st Week of May',
    dateWindowHi: 'मई का प्रथम सप्ताह',
    titleEn: 'Annual Summer Kabaddi Coaching Camp',
    titleHi: 'वार्षिक ग्रीष्मकालीन कबड्डी प्रशिक्षण शिविर',
    pillar: 'sports',
    location: 'Gotegaon Sports Complex',
    locationHi: 'गोटेगांव खेल परिसर',
    summaryEn:
      'Residential coaching camp conducted by elite instructors from Neer Gulia Academy (Sonipat, Haryana) with free nutritious food and accommodation for rural athletes.',
    summaryHi:
      'नीर गुलिया एकेडमी (सोनीपत, हरियाणा) के प्रशिक्षकों द्वारा ग्रामीण युवाओं के लिए निःशुल्क भोजन व आवास युक्त आवासीय कबड्डी शिविर।',
    scheduleItems: [
      '1 May: Monu Bhaiya Punyatithi — Tribute, Blood Camp, Plantation at Sainik School & Sunderkand',
      'Open selection trials for junior and senior rural kabaddi athletes (ages 14–19)',
      'Free residential hostel, balanced athlete diet, and closing exhibition tournament',
    ],
    scheduleItemsHi: [
      '1 मई: मोनू भैया पुण्यतिथि — श्रद्धांजलि सभा, रक्तदान शिविर, सैनिक स्कूल में वृक्षारोपण एवं सुंदरकांड पाठ',
      'ग्रामीण जूनियर व सीनियर कबड्डी खिलाड़ियों (आयु 14–19 वर्ष) के लिए खुला चयन परीक्षण',
      'निःशुल्क आवासीय व्यवस्था, पौष्टिक आहार एवं समापन प्रदर्शनी प्रतियोगिता',
    ],
  },
  {
    id: 'cal-25-may',
    monthLabelEn: '25 May',
    monthLabelHi: '25 मई',
    dateWindow: '25 May Annually',
    dateWindowHi: 'प्रतिवर्ष 25 मई',
    titleEn: 'Foundation Day, AGM & Meritorious Student Felicitation',
    titleHi: 'स्थापना दिवस, वार्षिक सभा एवं मेधावी छात्र सम्मान',
    pillar: 'education',
    location: 'Gotegaon, Dist. Narsinghpur',
    locationHi: 'गोटेगांव, जिला नरसिंहपुर',
    summaryEn:
      'Commemorating the Foundation’s establishment (25 May 2023) with the Annual General Meeting, transparent audit review, and grand felicitation of Class 10th & 12th toppers.',
    summaryHi:
      'फाउंडेशन के स्थापना दिवस पर वार्षिक साधारण सभा, वार्षिक प्रतिवेदन प्रस्तुति एवं कक्षा 10वीं-12वीं के मेधावी विद्यार्थियों का सम्मान।',
    scheduleItems: [
      'Annual General Meeting (AGM) & yearly social impact report presentation',
      'Felicitation of Class 10th & 12th board toppers across Tehsil Gotegaon & Narsinghpur',
      'Distribution of scholarships, books, and Shrimad Bhagavad Gita copies',
    ],
    scheduleItemsHi: [
      'वार्षिक साधारण सभा एवं वर्षभर के सेवा कार्यों का प्रतिवेदन प्रस्तुतीकरण',
      'गोटेगांव एवं नरसिंहपुर क्षेत्र के कक्षा 10वीं व 12वीं के मेधावी विद्यार्थियों का भव्य सम्मान',
      'छात्रवृत्ति, पाठ्यपुस्तकों एवं श्रीमद्भगवद्गीता प्रतियों का वितरण',
    ],
  },
  {
    id: 'cal-17-sept',
    monthLabelEn: '17 September',
    monthLabelHi: '17 सितंबर',
    dateWindow: '17 September (Sewa Diwas)',
    dateWindowHi: '17 सितंबर (सेवा दिवस)',
    titleEn: 'Mega Blood Donation Camp — Sewa Diwas',
    titleHi: 'मेगा रक्तदान शिविर — सेवा दिवस',
    pillar: 'healthcare',
    location: 'Gotegaon & District Blood Banks',
    locationHi: 'गोटेगांव एवं जिला रक्त कोष केंद्र',
    summaryEn:
      'Large-scale voluntary blood donation and testing camp with Sahyog Kreeda Mandal uniting youth, students, and foundation members.',
    summaryHi:
      'सेवा दिवस पर सहयोग क्रीड़ा मंडल के साथ युवाओं एवं फाउंडेशन सदस्यों द्वारा व्यापक स्वैच्छिक रक्तदान एवं रक्त परीक्षण महाशिविर।',
    scheduleItems: [
      'Voluntary blood donation counters managed with certified blood bank medical teams',
      'Free hemoglobin & vital health checkups for all participating citizens',
      'Donor appreciation certificates and post-donation refreshment care',
    ],
    scheduleItemsHi: [
      'प्रमाणित ब्लड बैंक चिकित्सकीय दल के सहयोग से स्वैच्छिक रक्तदान केंद्र संचालन',
      'सभी प्रतिभागियों के लिए निःशुल्क हीमोग्लोबिन एवं प्राथमिक स्वास्थ्य परीक्षण',
      'रक्तदाताओं का प्रशस्ति-पत्र सम्मान एवं पौष्टिक स्वल्पाहार व्यवस्था',
    ],
  },
  {
    id: 'cal-dec-sewa-saptah',
    monthLabelEn: '22–28 December',
    monthLabelHi: '22–28 दिसंबर',
    dateWindow: '22–28 December',
    dateWindowHi: '22–28 दिसंबर',
    titleEn: 'Monu Bhaiya Janm Jayanti Sewa Saptah',
    titleHi: 'मोनू भैया जन्म जयंती सेवा सप्ताह',
    pillar: 'social',
    location: 'Gotegaon & Across Narsinghpur',
    locationHi: 'गोटेगांव एवं संपूर्ण नरसिंहपुर जिला',
    summaryEn:
      'Seven-day signature service festival honoring Shri Mani Nagendra Singh Patel ("Monu Bhaiya") across sports, health, culture, and youth awareness.',
    summaryHi:
      'श्री मणिनागेंद्र सिंह पटेल ("मोनू भैया") की जन्म जयंती पर सात दिवसीय सेवा, खेल, स्वास्थ्य एवं संस्कृति महापर्व।',
    scheduleItems: [
      '22 Dec: Unity Cup Men’s & Women’s Cricket Tournament',
      '23–24 Dec: Free Multi-Specialty Medical & Eye Screening Camps',
      '25 Dec: Atal Bihari Vajpayee Ji Birth Anniversary — 3:00 PM Yuva Samvad (Atal Path), 6:00 PM Atal Park Inauguration (behind Sadar Mandir), 6:30 PM Atal Path Inauguration, 7:00 PM Grand Kavi Sammelan (Atal Path, Narsinghpur)',
      '26 Dec: Gau Sanrakshak Seminar & De-addiction Awareness Rally',
      '27 Dec: Inter-School Painting Competition & Community Service',
      '28 Dec: Monu Bhaiya Birth Anniversary — Blood Donation Camp & Free Physiotherapy Consultation Camp (10:00 AM, Govt. Hospital Gotegaon) & Grand 16-Team Tennis Ball Cricket Tournament (11:00 AM, Netaji Subhash Chandra Bose Mini Stadium, Gotegaon; Winner ₹2,00,000, Runner-Up ₹1,00,000)',
    ],
    scheduleItemsHi: [
      '22 दिसंबर: यूनिटी कप पुरुष एवं महिला क्रिकेट प्रतियोगिता',
      '23–24 दिसंबर: निःशुल्क बहु-विशेषज्ञ चिकित्सा एवं नेत्र परीक्षण शिविर',
      '25 दिसंबर: अटल जी जन्म जयंती — दोपहर 3:00 युवा संवाद (अटल पथ), सायं 6:00 अटल पार्क लोकार्पण (सदर मंदिर के पीछे), सायं 6:30 अटल पथ लोकार्पण, सायं 7:00 भव्य कवि सम्मेलन (अटल पथ, नरसिंहपुर)',
      '26 दिसंबर: गौ-संरक्षक संगोष्ठी एवं नशामुक्ति जागरूकता रैली',
      '27 दिसंबर: अंतर-विद्यालयीन चित्रकला प्रतियोगिता एवं जनसेवा कार्यक्रम',
      '28 दिसंबर: मोनू भैया जन्मजयंती — रक्तदान एवं निःशुल्क फिजियोथेरेपी परामर्श शिविर (सुबह 10:00 बजे, शासकीय अस्पताल गोटेगांव) एवं विशाल 16-टीम टेनिस बॉल क्रिकेट टूर्नामेंट (सुबह 11:00 बजे, नेताजी सुभाषचन्द्र बोस मिनी स्टेडियम, गोटेगांव; विजेता ₹2,00,000, उपविजेता ₹1,00,000)',
    ],
  },
];

export const BANK_ACCOUNTS: BankAccountInfo[] = [
  {
    id: 'general-fund',
    purposeEn: 'Foundation General Social Welfare Fund (80G Exempt)',
    purposeHi: 'फाउंडेशन सामाजिक सेवा मुख्य खाता (80G कर-मुक्त)',
    accountName: 'MANI NAGENDRA SINGH FOUNDATION',
    bankName: 'HDFC Bank Ltd.',
    bankNameHi: 'एचडीएफसी बैंक लि.',
    branch: 'Branch Gotegaon, Dist. Narsinghpur (M.P.)',
    branchHi: 'शाखा गोटेगांव, जिला नरसिंहपुर (म.प्र.)',
    accountNumber: '99999425467999',
    ifsc: 'HDFC0003021',
    noteEn:
      'Supports Free Medical & Eye Camps, Vidhayak Pathshala, River Rejuvenation, Sports Camps, Disaster Relief, and Gau Seva.',
    noteHi:
      'निःशुल्क चिकित्सा व नेत्र शिविर, विधायक पाठशाला, नदी पुनर्जीवन, खेल शिविर, आपदा राहत एवं गौसेवा हेतु।',
  },
  {
    id: 'sainik-school-fund',
    purposeEn: 'Dedicated Sainik School Development Account',
    purposeHi: 'सैनिक स्कूल विकास समर्पित खाता',
    accountName: 'MNSSS Maninagendra Singh Foundation',
    bankName: 'HDFC Bank Ltd.',
    bankNameHi: 'एचडीएफसी बैंक लि.',
    branch: 'Branch Gotegaon, Dist. Narsinghpur (M.P.)',
    branchHi: 'शाखा गोटेगांव, जिला नरसिंहपुर (म.प्र.)',
    accountNumber: '99990028121988',
    ifsc: 'HDFC0006681',
    noteEn:
      'Dedicated exclusively to campus infrastructure, scholarships, and cadet training facilities at Mani Nagendra Singh Sainik School, Gotegaon.',
    noteHi:
      'मणिनागेंद्र सिंह सैनिक स्कूल गोटेगांव के परिसर विकास, छात्रवृत्ति एवं कैडेट प्रशिक्षण सुविधाओं हेतु समर्पित।',
  },
];

const LOCATION_HI_MAP: Record<string, string> = {
  'Gotegaon, Dist. Narsinghpur': 'गोटेगांव, जिला नरसिंहपुर',
  'Mandi Office, Gotegaon': 'मंडी ऑफिस, गोटेगांव',
  'Mai Ki Bagia, Amarkantak': 'माई की बगिया, अमरकंटक',
  Gotegaon: 'गोटेगांव',
  'Gotegaon & Narsinghpur': 'गोटेगांव एवं नरसिंहपुर',
  'Damoh, Madhya Pradesh': 'दमोह, मध्य प्रदेश',
  'Narsinghpur Assembly Constituency': 'नरसिंहपुर विधानसभा क्षेत्र',
  'District Narsinghpur': 'जिला नरसिंहपुर',
  'New Mandi, Gotegaon': 'नई मंडी, गोटेगांव',
  'Gotegaon & Kareli': 'गोटेगांव एवं करेली',
  'Kareli & Narsinghpur': 'करेली एवं नरसिंहपुर',
  'Gotegaon Block': 'गोटेगांव विकासखंड',
  'Mahadev Pipariya Ghat, Narmada': 'महादेव पिपरिया घाट, माँ नर्मदा',
  'Gotegaon & Highway Corridors': 'गोटेगांव एवं राजमार्ग क्षेत्र',
  'Gotegaon Block Anganwadis': 'गोटेगांव विकासखंड आंगनवाड़ी केंद्र',
  'Gotegaon Bypass': 'गोटेगांव बायपास',
  'Kareli Bypass': 'करेली बायपास',
  'Gotegaon Rural Schools': 'गोटेगांव ग्रामीण विद्यालय',
  'Barman Ghat, Dist. Narsinghpur': 'बरमान घाट, जिला नरसिंहपुर',
  Narsinghpur: 'नरसिंहपुर',
  'Gotegaon / Narsinghpur': 'गोटेगांव / नरसिंहपुर',
  'AYUSH Hospital, Narsinghpur': 'आयुष चिकित्सालय, नरसिंहपुर',
  'Maa Narmada Ghats': 'माँ नर्मदा के पावन घाट',
  'Singri River up to Samanapur': 'सींगरी नदी (समनापुर तक)',
  'Gotegaon-Lathgaon Bypass (10.5 Acres)': 'गोटेगांव-लठगांव बायपास (10.5 एकड़)',
  'Stadium Ground, Narsinghpur': 'स्टेडियम ग्राउंड, नरसिंहपुर',
  'Narsinghpur / Bhopal State Athletics': 'नरसिंहपुर / भोपाल राज्य एथलेटिक्स',
  'Narsinghpur Stadium Ground': 'नरसिंहपुर स्टेडियम ग्राउंड',
  'Narsinghpur / Gotegaon': 'नरसिंहपुर / गोटेगांव',
  'Netaji Subhash Chandra Bose Stadium, Gotegaon': 'नेताजी सुभाष चंद्र बोस स्टेडियम, गोटेगांव',
  'Rewa Unit, Madhya Pradesh': 'रीवा इकाई, मध्य प्रदेश',
  'Village Sithauliya, Dist. Rajgarh': 'ग्राम सिठौलिया, जिला राजगढ़',
  'Amgaon Chhota, Dist. Narsinghpur': 'आमगांव छोटा, जिला नरसिंहपुर',
  'Singhpur Bada, Dist. Narsinghpur': 'सिंहपुर बड़ा, जिला नरसिंहपुर',
  'Gotegaon & Sainik School Campus': 'गोटेगांव एवं सैनिक स्कूल परिसर',
  'Gotegaon / State Shooting Circuit': 'गोटेगांव / राज्य निशानेबाजी मंच',
  'Maa Narmada Ghats & Singri Basin': 'माँ नर्मदा घाट एवं सींगरी नदी क्षेत्र',
  'Gotegaon Sports Complex': 'गोटेगांव खेल परिसर',
  'Gotegaon & District Blood Banks': 'गोटेगांव एवं जिला रक्त बैंक',
  'Gotegaon & Across Narsinghpur': 'गोटेगांव एवं संपूर्ण नरसिंहपुर जिला',
};

const IMPACT_HI_MAP: Record<string, string> = {
  'Inaugural Medical Camp': 'प्रथम निःशुल्क स्वास्थ्य शिविर',
  'Youth Aquatics Access': 'बाल तैराकी प्रशिक्षण सुविधा',
  '2-Day Origin Cleanliness Drive': '2 दिवसीय उद्गम स्वच्छता अभियान',
  '8-Day Pro Coaching Camp': '8 दिवसीय कबड्डी प्रशिक्षण शिविर',
  'Community Wellness Drive': 'सामुदायिक स्वास्थ्य परीक्षण',
  '5,995+ Patients Served': '5,995+ लाभान्वित मरीज',
  'Emergency Disaster Kits': 'आपातकालीन राहत सामग्री वितरण',
  'Women SHG Empowerment': 'महिला स्व-सहायता समूह सम्मान',
  'Vision Care & Surgeries': 'निःशुल्क नेत्र परीक्षण एवं शल्य चिकित्सा',
  'Founding Year Convention': 'स्थापना वर्ष महासम्मेलन',
  '2-Day Multi-Specialty OPD': '2 दिवसीय बहु-विशेषज्ञ चिकित्सा शिविर',
  '42+ Govt. Exam Selections': '42+ शासकीय परीक्षा चयन',
  '7-Day Anniversary Festival': '7 दिवसीय सेवा सप्ताह महापर्व',
  'Student Excellence Awards': 'मेधावी विद्यार्थी सम्मान',
  'Preventive Health Outreach': 'निःशुल्क स्वास्थ्य जागरूकता अभियान',
  '800+ Students Gifted': '800+ विद्यार्थियों को गीता भेंट',
  'Riverbank Restoration': 'नर्मदा तट स्वच्छता एवं संरक्षण',
  '8-Day Residential Camp': '8 दिवसीय आवासीय खेल शिविर',
  'Community Cultural Feast': 'विशाल सांस्कृतिक भंडारा',
  'Night Accident Prevention': 'रात्रि दुर्घटना बचाव अभियान',
  'Early Childhood Infrastructure': 'आंगनवाड़ी संसाधन सहयोग',
  'Girl Child Recognition': 'बालिका प्रतिभा सम्मान',
  'Rural Equestrian Heritage': 'ग्रामीण अश्व प्रतियोगिता विरासत',
  'Regional Folk Sports': 'क्षेत्रीय लोक खेल प्रोत्साहन',
  'Winter Protection Drive': 'शीतकालीन वस्त्र एवं कंबल वितरण',
  'Women’s Athletics Platform': 'महिला खेल प्रतिभा मंच',
  '8 Signature Events · 135 KM Run': '8 प्रमुख आयोजन · 135 किमी दौड़',
  'Pilgrim Ghat Illumination': 'तीर्थ घाट प्रकाश व्यवस्था',
  '100 Chairs + 2 Tables': '100 कुर्सियाँ एवं 2 मेज़ भेंट',
  'Dedicated Women’s OPD': 'विशेष महिला स्वास्थ्य शिविर',
  'Cultural Unity Festival': 'सांस्कृतिक समरसता उत्सव',
  'Drug-Free Pain Relief': 'दवा-रहित दर्द निवारण शिविर',
  '3-Day Ghat Shramdaan': '3 दिवसीय घाट श्रमदान अभियान',
  '8-Day Elite Training': '8 दिवसीय उच्चस्तरीय प्रशिक्षण',
  '6 KM · ₹9.5 Lakh': '6 किमी · ₹9.5 लाख जनभागीदारी',
  '2nd Foundation Anniversary': 'द्वितीय स्थापना दिवस समारोह',
  '10.5-Acre Flagship Campus': '10.5 एकड़ भव्य परिसर',
  'Performing Arts Patronage': 'लोक कला एवं संगीत प्रोत्साहन',
  'Grand Community Prasad': 'भव्य सामुदायिक भंडारा',
  'Joint Camp · Sahyog Kreeda Mandal': 'संयुक्त शिविर · सहयोग क्रीड़ा मंडल',
  '3-Day State Championship': '3 दिवसीय राज्य स्तरीय प्रतियोगिता',
  '₹31,000 Prize Grant': '₹31,000 पुरस्कार सहयोग',
  '₹15,000 Athlete Grant': '₹15,000 खिलाड़ी प्रोत्साहन राशि',
  '3-Day State Junior Meet': '3 दिवसीय राज्य जूनियर प्रतियोगिता',
  '5-Day State Hockey': '5 दिवसीय राज्य हॉकी प्रतियोगिता',
  '₹1,00,000 Tribute Aid': '₹1,00,000 शहीद परिवार सम्मान राशि',
  'New Year Medical Seva': 'नववर्ष निःशुल्क चिकित्सा सेवा',
  'Pilgrim Seva Expansion': 'तीर्थयात्री सेवा विस्तार',
  'Community Wedding Aid': 'सामूहिक विवाह आर्थिक सहयोग',
  'Grassroots Leather Ball Cricket': 'ग्रामीण लेदर बॉल क्रिकेट मंच',
  'Floodlit Women’s Championship': 'रात्रिकालीन महिला प्रतियोगिता',
  'Floodlit District Kabaddi': 'रात्रिकालीन जिला कबड्डी प्रतियोगिता',
  '4-Fold Memorial Seva': 'चतुर्विध स्मृति सेवा प्रकल्प',
  '₹12 Lakh Heritage Work': '₹12 लाख मंदिर जीर्णोद्धार कार्य',
  'Direct Athlete Sponsorship': 'प्रत्यक्ष खिलाड़ी प्रायोजन सहयोग',
};

export function getLocalizedLocation(location: string, lang: 'en' | 'hi'): string {
  if (lang === 'en') return location;
  return LOCATION_HI_MAP[location] ?? location;
}

export function getLocalizedImpact(impact: string, lang: 'en' | 'hi'): string {
  if (lang === 'en') return impact;
  return IMPACT_HI_MAP[impact] ?? impact;
}

export interface HierarchyPerson {
  nameHi: string;
  nameEn: string;
  initials: string;
  photo?: string;
}

export interface HierarchyNode {
  id: string;
  roleHi: string;
  roleEn: string;
  subtitleHi?: string;
  subtitleEn?: string;
  badgeColor: 'navy' | 'saffron' | 'emerald';
  people?: HierarchyPerson[];
  dutiesHi: string[];
  dutiesEn: string[];
  coordinationNoteHi?: string;
  coordinationNoteEn?: string;
  children?: HierarchyNode[];
}

export const FOUNDATION_HIERARCHY: HierarchyNode = {
  id: 'president',
  roleHi: 'अध्यक्ष · मणिनागेंद्र सिंह फाउंडेशन',
  roleEn: 'President · Mani Nagendra Singh Foundation',
  subtitleHi: 'कैबिनेट मंत्री, मध्यप्रदेश शासन',
  subtitleEn: 'Cabinet Minister, Government of Madhya Pradesh',
  badgeColor: 'navy',
  people: [
    {
      nameHi: 'श्री प्रहलाद सिंह पटेल',
      nameEn: 'Shri Prahlad Singh Patel',
      initials: 'PP',
      photo: '/assets/aistudio/01_Shri_Prahlad_Singh_Patel_portrait.webp',
    },
  ],
  dutiesHi: [
    'फाउंडेशन के सभी सामाजिक, शैक्षणिक, स्वास्थ्य, खेल एवं सांस्कृतिक प्रकल्पों का सर्वोच्च मार्गदर्शन एवं नेतृत्व',
    'समस्त 7 समितियों और संस्थागत इकाइयों के बीच समन्वय एवं नीतिगत निर्णय',
  ],
  dutiesEn: [
    'Supreme leadership and strategic guidance across all social, educational, health, sports, and cultural initiatives',
    'Policy governance and coordination across all 7 Foundation committees and institutional wings',
  ],
  children: [
    {
      id: 'secretary',
      roleHi: 'सचिव',
      roleEn: 'Secretary',
      badgeColor: 'navy',
      people: [
        {
          nameHi: 'इं. सरदार सिंह जी पटेल',
          nameEn: 'Er. Sardar Singh Ji Patel',
          initials: 'SS',
          photo: '/assets/aistudio/04_Er._Sardar_Singh_Patel_500c7803.webp',
        },
      ],
      dutiesHi: [
        'कार्यक्रम योजना निर्माण (Program Planning)',
        'प्रकल्पों की निगरानी एवं समीक्षा (Monitoring)',
        'जमीनी स्तर पर प्रभावी क्रियान्वयन (Implementation)',
      ],
      dutiesEn: [
        'Program planning and operational roadmap design',
        'Continuous monitoring across ongoing social initiatives',
        'On-ground execution and institutional implementation',
      ],
      coordinationNoteHi: 'मणिनागेंद्र सिंह सैनिक स्कूल गोटेगांव से समन्वय (Dotted Coordination Link)',
      coordinationNoteEn: 'Direct operational coordination with Mani Nagendra Singh Sainik School Gotegaon',
    },
    {
      id: 'treasurer',
      roleHi: 'कोषाध्यक्ष',
      roleEn: 'Treasurer',
      badgeColor: 'navy',
      people: [
        {
          nameHi: 'श्री राव हेमराज सिंह जी',
          nameEn: 'Shri Rao Hemraj Singh Ji',
          initials: 'RH',
          photo: '/assets/aistudio/06_Shri_Rao_Hemraj_Singh_Patel_48c58b4c.webp',
        },
      ],
      dutiesHi: [
        'निधि प्रबंधन एवं संसाधन जुटाना (Funding)',
        'दान एवं 80G योगदान अभिलेख (Donation Management)',
        'व्यय नियंत्रण एवं पारदर्शी लेखांकन (Expenditures)',
      ],
      dutiesEn: [
        'Institutional funding and resource stewardship',
        'Donation tracking and Section 12A/80G compliance',
        'Transparent expenditure management and accounting',
      ],
    },
    {
      id: 'education-committee',
      roleHi: 'अध्यक्ष, शिक्षा समिति',
      roleEn: 'Chairman, Education Committee',
      subtitleHi: '2 सैनिक स्कूल प्रभागों का नेतृत्व',
      subtitleEn: 'Leads 2 Sainik School Wings',
      badgeColor: 'saffron',
      people: [
        {
          nameHi: 'श्री जालम सिंह जी पटेल',
          nameEn: 'Shri Jalam Singh Ji Patel',
          initials: 'JP',
          photo: '/assets/aistudio/02_Shri_Jalam_Singh_Patel_1ff52aeb.webp',
        },
      ],
      dutiesHi: [
        'मणिनागेंद्र सिंह सैनिक स्कूल, गोटेगांव का समग्र शैक्षणिक एवं परिसर मार्गदर्शन',
        'यंग कैडेट्स विंग (Young Cadets Wing) का नीतिगत संचालन एवं पर्यवेक्षण',
      ],
      dutiesEn: [
        'Overall leadership of Mani Nagendra Singh Sainik School, Gotegaon',
        'Strategic oversight of the Sainik School Young Cadets Wing',
      ],
      children: [
        {
          id: 'sainik-school-gotegaon',
          roleHi: 'मणिनागेंद्र सिंह सैनिक स्कूल, गोटेगांव',
          roleEn: 'Mani Nagendra Singh Sainik School Gotegaon',
          subtitleHi: 'मुख्य परिसर एवं संचालन इकाइयाँ',
          subtitleEn: 'Main Campus & Execution Teams',
          badgeColor: 'navy',
          dutiesHi: [
            '10.5 एकड़ आवासीय सैनिक स्कूल परिसर का निर्माण, शैक्षणिक संचालन एवं परियोजना नियंत्रण',
          ],
          dutiesEn: [
            'Campus infrastructure delivery, academic governance, and project execution at Gotegaon',
          ],
          coordinationNoteHi: 'सचिव (इं. सरदार सिंह जी पटेल) के साथ प्रत्यक्ष समन्वय',
          coordinationNoteEn: 'Coordinated directly with Secretary (Er. Sardar Singh Ji Patel)',
          children: [
            {
              id: 'site-construction-team',
              roleHi: 'साइट कंस्ट्रक्शन मैनेजर (टीम)',
              roleEn: 'Site Construction Manager (Team)',
              badgeColor: 'emerald',
              dutiesHi: [
                'परिसर अधोसंरचना, भवन निर्माण गुणवत्ता एवं साइट सुरक्षा प्रबंधन',
              ],
              dutiesEn: [
                'Campus infrastructure, civil construction quality, and site progress management',
              ],
            },
            {
              id: 'academic-manager-team',
              roleHi: 'अकादमिक मैनेजर (टीम)',
              roleEn: 'Academic Manager (Team)',
              badgeColor: 'emerald',
              dutiesHi: [
                'CBSE पाठ्यक्रम, कक्षा संचालन, कैडेट अनुशासन एवं परीक्षा तैयारी',
              ],
              dutiesEn: [
                'CBSE curriculum planning, faculty coordination, and cadet academic excellence',
              ],
            },
            {
              id: 'project-manager-team',
              roleHi: 'प्रोजेक्ट मैनेजर (टीम)',
              roleEn: 'Project Manager (Team)',
              badgeColor: 'emerald',
              dutiesHi: [
                'समयबद्ध परियोजना क्रियान्वयन, संसाधन समन्वय एवं प्रगति रिपोर्टिंग',
              ],
              dutiesEn: [
                'End-to-end milestone delivery, vendor coordination, and operational reporting',
              ],
            },
          ],
        },
        {
          id: 'young-cadets-wing',
          roleHi: 'मणिनागेंद्र सिंह सैनिक स्कूल (यंग कैडेट्स विंग)',
          roleEn: 'Mani Nagendra Singh Sainik School (Young Cadets Wing)',
          subtitleHi: 'चेयरपर्सन नेतृत्व एवं विद्यालय प्रशासन',
          subtitleEn: 'Chairperson Leadership & School Governance',
          badgeColor: 'saffron',
          people: [
            {
              nameHi: 'श्रीमती सुमनलता जी पटेल',
              nameEn: 'Smt. Sumanlata Ji Patel',
              initials: 'SP',
              photo: '/assets/aistudio/03_Smt._Sumanlata_Patel_34463f6a.webp',
            },
          ],
          dutiesHi: [
            'चेयरपर्सन (Chairperson) के रूप में यंग कैडेट्स विंग का मार्गदर्शन एवं अनुशासन',
            'गवर्निंग बॉडी (Governing Body) एवं स्कूल स्टाफ (School Staff) का नेतृत्व',
          ],
          dutiesEn: [
            'Serving as Chairperson guiding the Young Cadets Wing and cadet welfare',
            'Overseeing the Governing Body and School Staff administration',
          ],
          children: [
            {
              id: 'ycw-governing-body',
              roleHi: 'गवर्निंग बॉडी (शासी निकाय)',
              roleEn: 'Governing Body',
              badgeColor: 'navy',
              dutiesHi: [
                'विद्यालय की नीतियाँ, प्रवेश मानक एवं गुणवत्ता नियंत्रण',
              ],
              dutiesEn: [
                'School policies, admission standards, and institutional quality assurance',
              ],
              children: [
                {
                  id: 'ycw-school-staff',
                  roleHi: 'स्कूल स्टाफ (शिक्षक एवं प्रशिक्षक)',
                  roleEn: 'School Staff',
                  badgeColor: 'emerald',
                  dutiesHi: [
                    'दैनिक शिक्षण, शारीरिक प्रशिक्षण, छात्र मार्गदर्शन एवं परिसर देखभाल',
                  ],
                  dutiesEn: [
                    'Daily classroom teaching, cadet drill training, mentoring, and campus care',
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'management-exec-committee',
      roleHi: 'प्रबंध कार्यकारिणी समिति',
      roleEn: 'Management Executive Committee',
      badgeColor: 'navy',
      dutiesHi: [
        'समीक्षा एवं लेखा परीक्षण (Audit)',
        'सामाजिक प्रभाव मूल्यांकन (Impact Assessment)',
      ],
      dutiesEn: [
        'Internal Review & Institutional Audit',
        'Program Impact Assessment & Governance Oversight',
      ],
    },
    {
      id: 'sports-committee',
      roleHi: 'खेल समिति',
      roleEn: 'Sports Committee',
      badgeColor: 'saffron',
      people: [
        {
          nameHi: 'श्री प्रबल सिंह पटेल',
          nameEn: 'Shri Prabal Singh Patel',
          initials: 'PP',
        },
      ],
      dutiesHi: [
        'युवा खेल प्रशिक्षण शिविर (Training Camps)',
        'सहयोग क्रीड़ा मंडल गोटेगांव (SKMG) के साथ कबड्डी टूर्नामेंट',
        'MP लीग एवं क्षेत्रीय खेल आयोजन',
      ],
      dutiesEn: [
        'Youth athletic training camps and grassroots coaching',
        'Kabaddi tournaments in collaboration with SKMG (Sahyog Kreeda Mandal Gotegaon)',
        'MP League and state-level sports championships',
      ],
    },
    {
      id: 'health-committee',
      roleHi: 'स्वास्थ्य समिति',
      roleEn: 'Health Committee',
      badgeColor: 'emerald',
      people: [
        {
          nameHi: 'सुश्री प्रतिज्ञा पटेल',
          nameEn: 'Ms. Pratigya Patel',
          initials: 'PP',
          photo: '/assets/aistudio/09_Ms._Pratigya_Patel_18d808d0.webp',
        },
      ],
      dutiesHi: [
        'निःशुल्क स्वास्थ्य एवं चिकित्सा शिविर (Free Health Camps)',
        'स्वैच्छिक रक्तदान शिविर (Blood Donation Camps)',
      ],
      dutiesEn: [
        'Free specialist medical & health checkup camps',
        'Voluntary blood donation drives across rural & urban centers',
      ],
    },
    {
      id: 'public-awareness-committee',
      roleHi: 'जनजागरण समिति',
      roleEn: 'Public Awareness Committee',
      badgeColor: 'emerald',
      people: [
        {
          nameHi: 'श्री राजू राजपूत जी',
          nameEn: 'Shri Raju Rajput Ji',
          initials: 'RR',
        },
        {
          nameHi: 'श्री सतीश पटेल जी',
          nameEn: 'Shri Satish Patel Ji',
          initials: 'SP',
        },
      ],
      dutiesHi: [
        'नशा मुक्ति जनजागरूकता अभियान (Addiction-Free Youth)',
        'पर्यावरण एवं नदी संरक्षण (Environment Conservation)',
        'नारी शक्ति एवं महिला सशक्तिकरण (Women Empowerment)',
      ],
      dutiesEn: [
        'De-addiction and youth awareness campaigns (Nasha Mukti)',
        'Environmental & river conservation outreach',
        'Women empowerment & Nari Shakti initiatives',
      ],
    },
  ],
};
