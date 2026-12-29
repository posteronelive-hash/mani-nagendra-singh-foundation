import React, { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, Images } from 'lucide-react';
type Language = 'hi' | 'en';
import { PhotoLightbox, type LightboxPhoto } from './PhotoLightbox';

interface JayantiProgramsSectionProps {
  lang: Language;
}

interface JayantiProgramPhoto {
  src: string;
  captionHi: string;
  captionEn: string;
}

interface JayantiProgramItem {
  id: string;
  timeHi: string;
  timeEn: string;
  status: 'completed' | 'ongoing' | 'upcoming';
  titleHi: string;
  titleEn: string;
  venueHi: string;
  venueEn: string;
  summaryHi: string;
  summaryEn: string;
  hashtags?: string[];
  highlights?: {
    labelHi: string;
    labelEn: string;
    tone: 'red' | 'indigo' | 'amber' | 'emerald';
  }[];
  photos: JayantiProgramPhoto[];
}

const JAYANTI_2026_PROGRAMS: JayantiProgramItem[] = [
  {
    id: 'smriti-sthal-tribute',
    timeHi: 'प्रातः 9:00 बजे · 28 दिसंबर 2026',
    timeEn: '9:00 AM · 28 December 2026',
    status: 'completed',
    titleHi: 'स्मृति स्थल पर श्रद्धांजलि कार्यक्रम',
    titleEn: 'Floral Tribute Program at Smriti Sthal',
    venueHi: 'स्मृति स्थल, गोटेगाँव',
    venueEn: 'Smriti Sthal, Gotegaon',
    summaryHi:
      'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती (28 दिसंबर 2026) के पावन अवसर पर स्मृति स्थल पर श्रद्धांजलि कार्यक्रम सम्पन्न हुआ। कार्यक्रम में इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन), परिवारजन एवं गणमान्यजनों ने पुष्पांजलि अर्पित कर भावपूर्ण नमन किया। मोनू भैया की स्मृतियाँ, उनका स्नेह और जनमानस के हृदय में बसा उनका स्थान सदैव अमर रहेगा। भावपूर्ण श्रद्धांजलि एवं शत्-शत् नमन।',
    summaryEn:
      'On the auspicious birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\') on 28 December 2026, a solemn tribute program was held at the Smriti Sthal. Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation), family members, and dignitaries offered floral tributes in loving remembrance. Monu Bhaiya’s memories, affection, and place in the hearts of the people will remain immortal forever.',
    hashtags: ['#मोनूभैया_अमररहें', '#जन्मजयंती_श्रद्धांजलि'],
    photos: [
      {
        src: '/assets/jayanti-2026/01-tribute.jpg',
        captionHi:
          'इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन) स्मृति स्थल पर पुष्प अर्पित कर नमन करते हुए (28 दिसंबर 2026)',
        captionEn:
          'Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation) paying floral tribute at Smriti Sthal (28 Dec 2026)',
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
          'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') का पुष्पमालाओं से सुसज्जित स्मृति स्थल',
        captionEn:
          'Smriti Sthal of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\') adorned with floral garlands',
      },
      {
        src: '/assets/jayanti-2026/04-portrait.jpg',
        captionHi:
          'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') — जन्म जयंती पर भावपूर्ण श्रद्धांजलि एवं शत्-शत् नमन',
        captionEn:
          'Heartfelt tribute and humble homage to Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\') on his birth anniversary',
      },
      {
        src: '/assets/jayanti-2026/05-group.jpg',
        captionHi:
          'स्मृति स्थल पर श्रद्धांजलि कार्यक्रम में इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन), परिवारजन व उपस्थित गणमान्यजन',
        captionEn:
          'Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation) with family members and dignitaries at the Smriti Sthal tribute program',
      },
    ],
  },
  {
    id: 'thakur-baba-mandir-tribute',
    timeHi: 'प्रातः 9:30 बजे · 28 दिसंबर 2026',
    timeEn: '9:30 AM · 28 December 2026',
    status: 'completed',
    titleHi: 'श्री देव ठाकुर बाबा मंदिर में पूजन-अर्चन एवं प्रतिमा माल्यार्पण',
    titleEn: 'Poojan & Statue Garlanding at Shri Dev Thakur Baba Mandir',
    venueHi: 'श्री देव ठाकुर बाबा मंदिर, गोटेगाँव',
    venueEn: 'Shri Dev Thakur Baba Mandir, Gotegaon',
    summaryHi:
      'दिनांक 28 दिसंबर 2026 को कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर नगर देवता श्री देव ठाकुर बाबा मंदिर, गोटेगाँव में ठाकुर बाबा महाराज का पूजन-अर्चन कर मोनू भैया की प्रतिमा पर माल्यार्पण कर श्रद्धांजलि कार्यक्रम सम्पन्न हुआ। इस अवसर पर मणिनागेंद्र सिंह फाउंडेशन के सचिव आदरणीय इंजीनियर श्री सरदार सिंह जी पटेल एवं समस्त मोनू भैया मित्र मंडल उपस्थित रहा। मोनू भैया अमर रहें।',
    summaryEn:
      'On 28 December 2026, on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\'), a solemn poojan of Shri Dev Thakur Baba Maharaj and floral garlanding of Monu Bhaiya’s statue was held at Shri Dev Thakur Baba Mandir, Gotegaon. Respected Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation) and the entire Monu Bhaiya Mitra Mandal were present on the occasion.',
    hashtags: ['#मोनूभैया_जन्मजयंती', '#मणिनागेंद्रसिंहपटेल'],
    photos: [
      {
        src: '/assets/jayanti-2026/thakur-baba/01.jpg',
        captionHi:
          'श्री देव ठाकुर बाबा मंदिर, गोटेगाँव में जन्म जयंती पूजन-अर्चन एवं श्रद्धांजलि (28 दिसंबर 2026)',
        captionEn:
          'Birth anniversary poojan and tribute at Shri Dev Thakur Baba Mandir, Gotegaon (28 Dec 2026)',
      },
      {
        src: '/assets/jayanti-2026/thakur-baba/02.jpg',
        captionHi:
          'इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन) व मोनू भैया मित्र मंडल की उपस्थिति में कार्यक्रम',
        captionEn:
          'Program in the presence of Engineer Shri Sardar Singh Ji Patel (Secretary) and Monu Bhaiya Mitra Mandal',
      },
      {
        src: '/assets/jayanti-2026/thakur-baba/03.jpg',
        captionHi:
          'मोनू भैया की प्रतिमा पर माल्यार्पण एवं पुष्पांजलि अर्पण',
        captionEn:
          'Garlanding and floral tribute at Monu Bhaiya’s statue',
      },
      {
        src: '/assets/jayanti-2026/thakur-baba/04.jpg',
        captionHi:
          'नगर देवता श्री देव ठाकुर बाबा मंदिर में श्रद्धांजलि कार्यक्रम की झलक',
        captionEn:
          'Glimpse of the tribute program at Shri Dev Thakur Baba Mandir',
      },
      {
        src: '/assets/jayanti-2026/thakur-baba/05.jpg',
        captionHi:
          'मोनू भैया मित्र मंडल व उपस्थित श्रद्धालुओं द्वारा भावपूर्ण नमन',
        captionEn:
          'Heartfelt homage offered by Monu Bhaiya Mitra Mandal and attendees',
      },
      {
        src: '/assets/jayanti-2026/thakur-baba/06.jpg',
        captionHi:
          'श्री देव ठाकुर बाबा मंदिर, गोटेगाँव में आयोजित श्रद्धांजलि कार्यक्रम (28 दिसंबर 2026)',
        captionEn:
          'Tribute program held at Shri Dev Thakur Baba Mandir, Gotegaon (28 Dec 2026)',
      },
    ],
  },
  {
    id: 'vriddhashram-blanket-distribution-2026',
    timeHi: 'प्रातः 9:45 बजे · 28 दिसंबर 2026',
    timeEn: '9:45 AM · 28 December 2026',
    status: 'completed',
    titleHi: 'परमहंसी (झोतेश्वर) स्थित वृद्धाश्रम में कंबल वितरण सेवा कार्य',
    titleEn: 'Blanket Distribution at Paramhansi (Jhoteshwar) Old Age Home',
    venueHi: 'परमहंसी (झोतेश्वर) स्थित वृद्धाश्रम',
    venueEn: 'Vriddhashram (Old Age Home), Paramhansi (Jhoteshwar)',
    summaryHi:
      'दिनांक 28 दिसंबर 2026 को कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर परमहंसी (झोतेश्वर) स्थित वृद्धाश्रम में मणिनागेंद्र सिंह एग्रीकल्चर फॉर्मर प्रोड्यूसर कंपनी द्वारा वृद्धजनों को कंबल वितरित किए गए। इस सेवा कार्य के माध्यम से वृद्धजनों के प्रति स्नेह, सम्मान एवं संवेदनशीलता व्यक्त करते हुए मोनू भैया की स्मृतियों को आत्मीयता के साथ नमन किया गया।',
    summaryEn:
      'On 28 December 2026, on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\'), blankets were distributed to elderly residents at the Vriddhashram (Old Age Home) in Paramhansi (Jhoteshwar) by Mani Nagendra Singh Agriculture Farmer Producer Company. Through this act of service, affection, respect, and compassion were expressed in loving remembrance of Monu Bhaiya.',
    hashtags: ['#मोनूभैया_जन्मजयंती', '#सेवा_ही_संकल्प'],
    highlights: [
      { labelHi: 'प्रातः 9:45 बजे · 28 दिसंबर 2026', labelEn: '9:45 AM · 28 Dec 2026', tone: 'amber' },
      { labelHi: 'वृद्धजनों को कंबल वितरण सेवा', labelEn: 'Blanket Distribution for Elderly', tone: 'emerald' },
      { labelHi: 'मणिनागेंद्र सिंह एग्रीकल्चर फॉर्मर प्रोड्यूसर कंपनी', labelEn: 'Mani Nagendra Singh Agriculture Farmer Producer Co.', tone: 'indigo' },
    ],
    photos: Array.from({ length: 7 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return {
        src: `/assets/jayanti-2026/vriddhashram/${num}.jpg`,
        captionHi: `परमहंसी (झोतेश्वर) वृद्धाश्रम में कंबल वितरण सेवा कार्य (28 दिसंबर 2026) · झलक ${i + 1}`,
        captionEn: `Blanket distribution at Paramhansi (Jhoteshwar) Vriddhashram (28 Dec 2026) · Photo ${i + 1}`,
      };
    }),
  },
  {
    id: 'blood-physio-camp-2026',
    timeHi: 'प्रातः 10:00 बजे · 28 दिसंबर 2026',
    timeEn: '10:00 AM · 28 December 2026',
    status: 'completed',
    titleHi: 'विशाल रक्तदान एवं निःशुल्क फिजियोथैरेपी शिविर (82 यूनिट रक्तदान · 125 परीक्षण)',
    titleEn: 'Blood Donation & Free Physiotherapy Camp (82 Units · 125 Checkups)',
    venueHi: 'सामुदायिक / शासकीय प्राथमिक स्वास्थ्य केंद्र, गोटेगाँव',
    venueEn: 'Community / Govt. Primary Health Center, Gotegaon',
    summaryHi:
      'दिनांक 28 दिसंबर 2026 को कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर विगत 15 वर्षों की भांति इस वर्ष भी मोनू भैया मित्र मंडल एवं मणिनागेंद्र सिंह फाउंडेशन द्वारा ओम फिजियोथैरेपी क्लिनिक, गोटेगाँव के सहयोग से विशाल रक्तदान शिविर एवं एक दिवसीय निःशुल्क फिजियोथैरेपी शिविर आयोजित किया गया। शिविर का शुभारंभ भगवान गणेश जी की पूजा-अर्चना, फीता काटकर तथा मोनू भैया के चित्र पर माल्यार्पण के साथ हुआ। शिविर प्रभारी नगर पालिका अध्यक्ष प्रतिनिधि श्री जितेंद्र ठाकुर जी ने बताया कि रक्तदान शिविर में कुल 82 यूनिट रक्तदान हुआ तथा 125 नागरिकों का निःशुल्क फिजियोथैरेपी स्वास्थ्य परीक्षण एवं परामर्श किया गया। इस अवसर पर मध्य प्रदेश शासन के पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल, मणिनागेंद्र सिंह फाउंडेशन के सचिव आदरणीय इंजीनियर श्री सरदार सिंह जी पटेल, क्षेत्रीय विधायक श्री महेंद्र नागेश जी, पूर्व विधायक श्री हाकम सिंह चढ़ार जी, नगर पालिका अध्यक्ष श्रीमती पूनम जितेंद्र ठाकुर जी, जनपद अध्यक्ष श्रीमती आरती सतीश पटेल जी, नगर मंडल अध्यक्ष श्रीमती अंजनी दीपक सोनी जी, श्री पंकज चौकसे जी, श्री राजकुमार जैन जी, श्री संतोष दुबे जी, डॉ. जितेंद्र चौबे जी (पार्षद), श्रीमती श्रद्धा चौकसे जी, सरपंच श्रीमती प्रियंका राहुल खेमरिया जी, एल्डरमैन श्री किशन पटेल जी, श्री देवदत्त पचौरी जी, श्री अर्जुन मालगुजार जी, जनपद सदस्य, पार्षदगण, पत्रकार बंधु एवं मोनू भैया मित्र मंडल उपस्थित रहा। फिजियोथैरेपी शिविर में वरिष्ठ फिजियोथैरेपिस्ट डॉ. नसरीन साहू, डॉ. ओम नारायण साहू, डॉ. सौरभकांत, डॉ. सामली सैनी सहित समस्त टीम ने तथा रक्तदान शिविर में नरसिंहपुर स्वास्थ्य विभाग की टीम (सीएमएचओ डॉ. मनीष कुमार मिश्रा, डॉ. त्रिभुवन कौरव, डॉ. निष्ठा अग्रवाल, बीएमओ डॉ. रजनी सिंह, डॉ. एस.एस. धुर्वे व मेडिकल स्टाफ) ने सेवाएं दीं। शिविर के सफल आयोजन में नगर पालिका कर्मचारियों का विशेष एवं सदैव निरंतर सहयोग रहा, साथ ही पुलिस प्रशासन एवं राजस्व विभाग की टीम ने भी व्यवस्थाओं में महत्वपूर्ण सहयोग प्रदान किया।',
    summaryEn:
      'On 28 December 2026, continuing a 15-year tradition on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\'), Monu Bhaiya Mitra Mandal and Mani Nagendra Singh Foundation, in collaboration with Om Physiotherapy Clinic, Gotegaon, organized a Mega Blood Donation Camp and Free Physiotherapy Camp at the Community / Govt. Primary Health Center, Gotegaon. Following Lord Ganesh poojan, ribbon-cutting, and floral garlanding of Monu Bhaiya’s portrait, Camp In-charge Shri Jitendra Thakur Ji reported a total of 82 units of blood donated and 125 citizens examined with free physiotherapy consultation and guidance. Attendees included Former Minister of State Hon’ble Shri Jalam Singh Ji Patel (Govt. of MP), Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation), MLA Shri Mahendra Nagesh Ji, former MLA Shri Hakam Singh Chadhar Ji, Municipal Council President Smt. Poonam Jitendra Thakur Ji, Janpad President Smt. Aarti Satish Patel Ji, Mandal President Smt. Anjani Deepak Soni Ji, Shri Pankaj Chouksey Ji, Shri Rajkumar Jain Ji, Shri Santosh Dubey Ji, Dr. Jitendra Choubey Ji, Smt. Shraddha Chouksey Ji, Sarpanch Smt. Priyanka Rahul Khemariya Ji, Alderman Shri Kishan Patel Ji, Shri Devdatt Pachouri Ji, Shri Arjun Malguzar Ji, councilors, journalists, and Monu Bhaiya Mitra Mandal. Medical services were provided by Om Physiotherapy Clinic (Dr. Nasreen Sahu, Dr. Om Narayan Sahu, Dr. Saurabhkant, Dr. Samli Saini & team) and the Narsinghpur Health Department team (CMHO Dr. Manish Kumar Mishra, Dr. Tribhuvan Kaurav, Dr. Nishtha Agrawal, BMO Dr. Rajni Singh, Dr. S.S. Dhurve & medical staff). Municipal Council (Nagar Palika) staff extended special and continuous support, alongside the Police Administration and Revenue Department teams.',
    hashtags: ['#मोनूभैया_जन्मजयंती', '#सेवा_और_समर्पण', '#82यूनिट_रक्तदान'],
    photos: Array.from({ length: 19 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return {
        src: `/assets/jayanti-2026/blood-physio/${num}.jpg`,
        captionHi: `रक्तदान एवं निःशुल्क फिजियोथैरेपी शिविर — गोटेगाँव (28 दिसंबर 2026) · झलक ${i + 1}`,
        captionEn: `Blood Donation & Free Physiotherapy Camp — Gotegaon (28 Dec 2026) · Photo ${i + 1}`,
      };
    }),
  },
  {
    id: 'cricket-tournament-2026',
    timeHi: 'दोपहर 1:00 बजे · 28 दिसंबर 2026',
    timeEn: '1:00 PM · 28 December 2026',
    status: 'ongoing',
    titleHi: 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट का भव्य शुभारंभ (16 टीमों का महा मुकाबला)',
    titleEn: 'Grand Inauguration: Tennis Ball Cricket Tournament (16 Teams)',
    venueHi: 'नेताजी सुभाषचंद्र बोस मिनी स्टेडियम, गोटेगाँव, जिला नरसिंहपुर (म.प्र.)',
    venueEn: 'Netaji Subhash Chandra Bose Mini Stadium, Gotegaon, Narsinghpur (M.P.)',
    summaryHi:
      'दिनांक 28 दिसंबर 2026 को कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर आयोजित विशाल टेनिस बॉल क्रिकेट टूर्नामेंट (16 टीमों का महा मुकाबला) का शुभारंभ पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल के करकमलों से सम्पन्न हुआ। शुभारंभ के पश्चात पहला मुकाबला प्रारंभ हुआ। स्थान: नेताजी सुभाषचंद्र बोस मिनी स्टेडियम, गोटेगाँव, जिला नरसिंहपुर (म.प्र.)। पुरस्कार राशि: विजेता – ₹2,00,000/- एवं ट्रॉफी, उपविजेता – ₹1,00,000/- एवं ट्रॉफी। मोनू भैया की जन्म जयंती पर आयोजित यह खेल महोत्सव उनके प्रति स्नेह, स्मृतियों और खेल भावना को समर्पित है।',
    summaryEn:
      'On 28 December 2026, on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\'), the grand Tennis Ball Cricket Tournament (16-team championship) was inaugurated by Former Minister of State Hon’ble Shri Jalam Singh Ji Patel at Netaji Subhash Chandra Bose Mini Stadium, Gotegaon, District Narsinghpur (M.P.). The opening match commenced immediately after the inauguration. Prizes: Winner – ₹2,00,000/- & Trophy, Runner-Up – ₹1,00,000/- & Trophy. This sports festival is dedicated to Monu Bhaiya’s affection, cherished memories, and the spirit of sportsmanship.',
    hashtags: ['#MonuBhaiya', '#CricketTournament'],
    highlights: [
      { labelHi: 'विजेता – ₹2,00,000/- एवं ट्रॉफी', labelEn: 'Winner – ₹2,00,000/- & Trophy', tone: 'red' },
      { labelHi: 'उपविजेता – ₹1,00,000/- एवं ट्रॉफी', labelEn: 'Runner-Up – ₹1,00,000/- & Trophy', tone: 'indigo' },
      { labelHi: '16 टीमों का महा मुकाबला', labelEn: '16-Team Championship', tone: 'amber' },
      { labelHi: 'शुभारंभ: पूर्व राज्य मंत्री श्री जालम सिंह जी पटेल', labelEn: 'Inaugurated by Hon’ble Shri Jalam Singh Ji Patel', tone: 'emerald' },
    ],
    photos: Array.from({ length: 10 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return {
        src: `/assets/jayanti-2026/cricket/${num}.jpg`,
        captionHi: `विशाल टेनिस बॉल क्रिकेट टूर्नामेंट शुभारंभ — नेताजी सुभाषचंद्र बोस मिनी स्टेडियम, गोटेगाँव (28 दिसंबर 2026) · झलक ${i + 1}`,
        captionEn: `Tennis Ball Cricket Tournament Inauguration — Netaji Subhash Chandra Bose Mini Stadium, Gotegaon (28 Dec 2026) · Photo ${i + 1}`,
      };
    }),
  },
  {
    id: 'fpo-tribute-2026',
    timeHi: '28 दिसंबर 2026',
    timeEn: '28 December 2026',
    status: 'completed',
    titleHi: 'मणिनागेंद्र सिंह एग्रीकल्चर फार्मर प्रोड्यूसर कंपनी लिमिटेड में श्रद्धांजलि एवं माल्यार्पण',
    titleEn: 'Tribute & Garlanding at Mani Nagendra Singh Agriculture FPO Ltd.',
    venueHi: 'मणिनागेंद्र सिंह एग्रीकल्चर फार्मर प्रोड्यूसर कंपनी लिमिटेड, गोटेगाँव',
    venueEn: 'Mani Nagendra Singh Agriculture Farmer Producer Co. Ltd., Gotegaon',
    summaryHi:
      'दिनांक 28 दिसंबर 2026 को कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर मणिनागेंद्र सिंह एग्रीकल्चर फार्मर प्रोड्यूसर कंपनी लिमिटेड में उनके चित्र पर माल्यार्पण कर श्रद्धासुमन अर्पित किए गए। इस अवसर पर मणिनागेंद्र सिंह फाउंडेशन के सचिव आदरणीय इंजीनियर श्री सरदार सिंह जी पटेल, फाउंडेशन के सह सचिव एवं पूर्व विधायक श्री हाकम सिंह जी चढ़ार, इंजी. श्री देवदत्त पचौरी जी, श्री राजेंद्र पटेल जी, श्री सतीश पटेल जी, श्री अशोक पटेल जी सहित एग्रीकल्चर फार्मर प्रोड्यूसर कंपनी लिमिटेड के समस्त सदस्यगण उपस्थित रहे।',
    summaryEn:
      'On 28 December 2026, on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\'), floral tributes and garlanding were offered at his portrait at Mani Nagendra Singh Agriculture Farmer Producer Company Limited, Gotegaon. Attendees included Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation), former MLA Shri Hakam Singh Ji Chadhar (Joint Secretary), Eng. Shri Devdatt Pachouri Ji, Shri Rajendra Patel Ji, Shri Satish Patel Ji, Shri Ashok Patel Ji, and all members of the Agriculture Farmer Producer Company Limited.',
    hashtags: ['#MonuBhaiya', '#जन्मजयंती', '#श्रद्धांजलि', '#ManinagendraSinghFoundation', '#समाजसेवा', '#Gotegaon'],
    highlights: [
      { labelHi: 'इंजीनियर श्री सरदार सिंह जी पटेल (सचिव)', labelEn: 'Eng. Shri Sardar Singh Ji Patel (Secretary)', tone: 'indigo' },
      { labelHi: 'श्री हाकम सिंह जी चढ़ार (सह सचिव एवं पूर्व विधायक)', labelEn: 'Shri Hakam Singh Ji Chadhar (Joint Secretary)', tone: 'amber' },
      { labelHi: 'मणिनागेंद्र सिंह एग्रीकल्चर FPO लिमिटेड', labelEn: 'Mani Nagendra Singh Agriculture FPO Ltd.', tone: 'emerald' },
    ],
    photos: Array.from({ length: 5 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return {
        src: `/assets/jayanti-2026/fpo/${num}.jpg`,
        captionHi: `मणिनागेंद्र सिंह एग्रीकल्चर फार्मर प्रोड्यूसर कंपनी लिमिटेड, गोटेगाँव में श्रद्धांजलि एवं माल्यार्पण (28 दिसंबर 2026) · झलक ${i + 1}`,
        captionEn: `Tribute & garlanding at Mani Nagendra Singh Agriculture FPO Ltd., Gotegaon (28 Dec 2026) · Photo ${i + 1}`,
      };
    }),
  },
  {
    id: 'sainik-school-tribute-2026',
    timeHi: '28 दिसंबर 2026',
    timeEn: '28 December 2026',
    status: 'completed',
    titleHi: 'मणिनागेंद्र सिंह सैनिक स्कूल (सीनियर एवं जूनियर विंग) द्वारा जन्म जयंती श्रद्धांजलि',
    titleEn: 'Birth Anniversary Tribute by Mani Nagendra Singh Sainik School (Senior & Junior Wing)',
    venueHi: 'स्मृति स्थल एवं मणिनागेंद्र सिंह सैनिक स्कूल, जूनियर विंग, गोटेगाँव',
    venueEn: 'Smriti Sthal & Mani Nagendra Singh Sainik School, Junior Wing, Gotegaon',
    summaryHi:
      'दिनांक 28 दिसंबर 2026 को कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर मणिनागेंद्र सिंह सैनिक स्कूल (सीनियर विंग) के कैप्टन श्री भरत कुमार शर्मा एवं विद्यालय स्टाफ द्वारा स्मृति स्थल पर श्रद्धांजलि अर्पित कर उनका पुण्य स्मरण किया गया। मोनू भैया के आदर्श, विचार एवं शिक्षा के प्रति उनका सपना सदैव हम सभी को प्रेरणा देता रहेगा। उनके सपनों को साकार करना ही उनके प्रति सच्ची श्रद्धांजलि है। साथ ही मणिनागेंद्र सिंह सैनिक स्कूल, जूनियर विंग गोटेगाँव में भी प्रिय मोनू भैया की जन्म जयंती पर श्रद्धांजलि एवं स्मरण कार्यक्रम की सुंदर झलकियाँ आयोजित हुईं।',
    summaryEn:
      'On 28 December 2026, on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\'), Captain Shri Bharat Kumar Sharma and the staff of Mani Nagendra Singh Sainik School (Senior Wing) paid floral tributes at the Smriti Sthal in loving remembrance. Monu Bhaiya’s ideals, thoughts, and dream for education will continue to inspire everyone forever. Alongside this, glimpses of the birth anniversary remembrance program were also shared from Mani Nagendra Singh Sainik School, Junior Wing, Gotegaon.',
    hashtags: ['#मोनूभैया', '#जन्मजयंती', '#मणिनागेंद्रसिंहफाउंडेशन', '#मणिनागेंद्रसिंहसैनिकस्कूल', '#श्रद्धांजलि'],
    highlights: [
      { labelHi: 'कैप्टन श्री भरत कुमार शर्मा एवं सीनियर विंग स्टाफ', labelEn: 'Capt. Shri Bharat Kumar Sharma & Senior Wing Staff', tone: 'indigo' },
      { labelHi: 'सीनियर विंग (प्रथम 3 फ़ोटो)', labelEn: 'Senior Wing (First 3 Photos)', tone: 'amber' },
      { labelHi: 'जूनियर विंग, गोटेगाँव (अंतिम 4 फ़ोटो)', labelEn: 'Junior Wing, Gotegaon (Last 4 Photos)', tone: 'emerald' },
    ],
    photos: [
      {
        src: '/assets/jayanti-2026/sainik-school/01.jpg',
        captionHi: 'सीनियर विंग — कैप्टन श्री भरत कुमार शर्मा एवं विद्यालय स्टाफ द्वारा स्मृति स्थल पर श्रद्धांजलि (28 दिसंबर 2026) · झलक 1',
        captionEn: 'Senior Wing — Tribute at Smriti Sthal by Capt. Shri Bharat Kumar Sharma & school staff (28 Dec 2026) · Photo 1',
      },
      {
        src: '/assets/jayanti-2026/sainik-school/02.jpg',
        captionHi: 'सीनियर विंग — मणिनागेंद्र सिंह सैनिक स्कूल स्टाफ द्वारा मोनू भैया को नमन (28 दिसंबर 2026) · झलक 2',
        captionEn: 'Senior Wing — Mani Nagendra Singh Sainik School staff paying homage to Monu Bhaiya (28 Dec 2026) · Photo 2',
      },
      {
        src: '/assets/jayanti-2026/sainik-school/03.jpg',
        captionHi: 'सीनियर विंग — स्मृति स्थल पर जन्म जयंती श्रद्धांजलि कार्यक्रम (28 दिसंबर 2026) · झलक 3',
        captionEn: 'Senior Wing — Birth anniversary tribute program at Smriti Sthal (28 Dec 2026) · Photo 3',
      },
      {
        src: '/assets/jayanti-2026/sainik-school/04.jpg',
        captionHi: 'मणिनागेंद्र सिंह सैनिक स्कूल, जूनियर विंग गोटेगाँव — मोनू भैया की जन्म जयंती की सुंदर झलकियाँ (28 दिसंबर 2026) · झलक 1',
        captionEn: 'Mani Nagendra Singh Sainik School, Junior Wing Gotegaon — Birth anniversary glimpses (28 Dec 2026) · Photo 1',
      },
      {
        src: '/assets/jayanti-2026/sainik-school/05.jpg',
        captionHi: 'मणिनागेंद्र सिंह सैनिक स्कूल, जूनियर विंग गोटेगाँव — मोनू भैया की जन्म जयंती की सुंदर झलकियाँ (28 दिसंबर 2026) · झलक 2',
        captionEn: 'Mani Nagendra Singh Sainik School, Junior Wing Gotegaon — Birth anniversary glimpses (28 Dec 2026) · Photo 2',
      },
      {
        src: '/assets/jayanti-2026/sainik-school/06.jpg',
        captionHi: 'मणिनागेंद्र सिंह सैनिक स्कूल, जूनियर विंग गोटेगाँव — मोनू भैया की जन्म जयंती की सुंदर झलकियाँ (28 दिसंबर 2026) · झलक 3',
        captionEn: 'Mani Nagendra Singh Sainik School, Junior Wing Gotegaon — Birth anniversary glimpses (28 Dec 2026) · Photo 3',
      },
      {
        src: '/assets/jayanti-2026/sainik-school/07.jpg',
        captionHi: 'मणिनागेंद्र सिंह सैनिक स्कूल, जूनियर विंग गोटेगाँव — मोनू भैया की जन्म जयंती की सुंदर झलकियाँ (28 दिसंबर 2026) · झलक 4',
        captionEn: 'Mani Nagendra Singh Sainik School, Junior Wing Gotegaon — Birth anniversary glimpses (28 Dec 2026) · Photo 4',
      },
    ],
  },
  {
    id: 'sneh-bhoj-2026',
    timeHi: '28 दिसंबर 2026',
    timeEn: '28 December 2026',
    status: 'completed',
    titleHi: 'स्नेह भोज (वाटी-भर्ता) कार्यक्रम',
    titleEn: 'Sneh Bhoj (Vati-Bharta) Community Feast',
    venueHi: 'श्री परशुराम भवन, जिला फाटक के पास, गोंहचर (गोटेगाँव)',
    venueEn: 'Shri Parshuram Bhawan, near Jila Phatak, Gohchar (Gotegaon)',
    summaryHi:
      'दिनांक 28 दिसंबर 2026 को श्री परशुराम भवन, जिला फाटक के पास, गोंहचर (गोटेगाँव) में कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर आयोजित स्नेह भोज (वाटी-भर्ता) कार्यक्रम सम्पन्न हुआ। इस अवसर पर मणिनागेंद्र सिंह फाउंडेशन के सचिव आदरणीय इंजीनियर श्री सरदार सिंह जी पटेल शामिल रहे। मोनू भैया की स्मृतियों को आत्मीयता से संजोते हुए सभी ने स्नेह एवं श्रद्धा के साथ सहभागिता की।',
    summaryEn:
      'On 28 December 2026, on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\'), a Sneh Bhoj (Vati-Bharta) community feast was held at Shri Parshuram Bhawan, near Jila Phatak, Gohchar (Gotegaon). Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation) attended the program along with local residents and well-wishers, cherishing Monu Bhaiya’s memories with warmth and reverence.',
    hashtags: ['#मोनूभैया_जन्मजयंती', '#स्नेहभोज'],
    highlights: [
      { labelHi: 'स्नेह भोज (वाटी-भर्ता)', labelEn: 'Sneh Bhoj (Vati-Bharta)', tone: 'amber' },
      { labelHi: 'इंजीनियर श्री सरदार सिंह जी पटेल (सचिव)', labelEn: 'Eng. Shri Sardar Singh Ji Patel (Secretary)', tone: 'indigo' },
      { labelHi: 'श्री परशुराम भवन, गोंहचर (गोटेगाँव)', labelEn: 'Shri Parshuram Bhawan, Gohchar', tone: 'emerald' },
    ],
    photos: Array.from({ length: 9 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return {
        src: `/assets/jayanti-2026/sneh-bhoj/${num}.jpg`,
        captionHi: `स्नेह भोज (वाटी-भर्ता) — श्री परशुराम भवन, गोंहचर (गोटेगाँव) (28 दिसंबर 2026) · झलक ${i + 1}`,
        captionEn: `Sneh Bhoj (Vati-Bharta) — Shri Parshuram Bhawan, Gohchar (Gotegaon) (28 Dec 2026) · Photo ${i + 1}`,
      };
    }),
  },
];

export const JayantiProgramsSection: React.FC<JayantiProgramsSectionProps> = ({ lang }) => {
  const [lightboxState, setLightboxState] = useState<{
    photos: LightboxPhoto[];
    index: number;
  } | null>(null);

  const openProgramLightbox = (program: JayantiProgramItem, idx: number) => {
    setLightboxState({
      photos: program.photos.map((p, i) => ({
        src: p.src,
        caption: lang === 'hi' ? p.captionHi : p.captionEn,
        subCaption: lang === 'hi' ? program.titleHi : program.titleEn,
        downloadName: `${program.id}-${String(i + 1).padStart(2, '0')}.jpg`,
      })),
      index: idx,
    });
  };

  return (
    <section
      id="jayanti-2026-programs"
      className="py-12 lg:py-16 bg-gradient-to-b from-amber-50/70 via-white to-stone-50 border-b border-amber-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B91C1C]/10 border border-[#B91C1C]/20 text-[#B91C1C] text-xs font-bold tracking-wide mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? '28 दिसंबर 2026 · जन्म जयंती विशेष' : '28 December 2026 · Birth Anniversary Special'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1A237E] font-devanagari tracking-tight">
              {lang === 'hi'
                ? 'जन्म जयंती कार्यक्रम — 28 दिसंबर 2026'
                : 'Birth Anniversary Programs — 28 December 2026'}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600 font-devanagari max-w-3xl">
              {lang === 'hi'
                ? 'कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर आयोजित कार्यक्रमों की झलकियाँ व ताज़ा अपडेट।'
                : 'Highlights and updates from programs organized on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\').'}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {JAYANTI_2026_PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="rounded-2xl border border-amber-200 bg-white shadow-sm overflow-hidden"
            >
              <div className="p-5 sm:p-6 lg:p-7 space-y-5">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {lang === 'hi' ? 'सम्पन्न' : 'Completed'}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600">
                        <Calendar className="w-3.5 h-3.5 text-[#B91C1C]" />
                        {lang === 'hi' ? program.timeHi : program.timeEn}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-600">
                        <MapPin className="w-3.5 h-3.5 text-[#1A237E]" />
                        {lang === 'hi' ? program.venueHi : program.venueEn}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-stone-900 font-devanagari">
                      {lang === 'hi' ? program.titleHi : program.titleEn}
                    </h3>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 shrink-0">
                    <Images className="w-4 h-4 text-[#B91C1C]" />
                    <span>
                      {lang === 'hi'
                        ? `${program.photos.length} फ़ोटो`
                        : `${program.photos.length} Photos`}
                    </span>
                  </div>
                </div>

                {program.highlights && program.highlights.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {program.highlights.map((item) => {
                      const toneClasses: Record<typeof item.tone, string> = {
                        red: 'bg-[#B91C1C]/10 text-[#991B1B] border-[#B91C1C]/30',
                        indigo: 'bg-[#1A237E]/10 text-[#1A237E] border-[#1A237E]/25',
                        amber: 'bg-amber-100 text-amber-900 border-amber-300',
                        emerald: 'bg-emerald-50 text-emerald-800 border-emerald-300',
                      };
                      return (
                        <span
                          key={item.labelHi}
                          className={`inline-flex items-center px-3 py-1 rounded-full border text-xs sm:text-sm font-extrabold font-devanagari ${toneClasses[item.tone]}`}
                        >
                          {lang === 'hi' ? item.labelHi : item.labelEn}
                        </span>
                      );
                    })}
                  </div>
                )}

                <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-devanagari">
                  {(() => {
                    const text = lang === 'hi' ? program.summaryHi : program.summaryEn;
                    const rules: { phrase: string; className: string }[] = [
                      // Numbers & key impact stats (crimson bold)
                      { phrase: '82 यूनिट रक्तदान', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: '82 units of blood donated', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: '125 नागरिकों का निःशुल्क फिजियोथैरेपी स्वास्थ्य परीक्षण एवं परामर्श', className: 'font-extrabold text-[#1A237E]' },
                      { phrase: '125 citizens examined', className: 'font-extrabold text-[#1A237E]' },
                      { phrase: 'विगत 15 वर्षों', className: 'font-extrabold text-amber-800' },
                      { phrase: '15-year tradition', className: 'font-extrabold text-amber-800' },
                      // Special support & municipal staff (emerald bold)
                      { phrase: 'नगर पालिका कर्मचारियों का विशेष एवं सदैव निरंतर सहयोग', className: 'font-extrabold text-emerald-700' },
                      { phrase: 'Municipal Council (Nagar Palika) staff extended special and continuous support', className: 'font-extrabold text-emerald-700' },
                      // Key dates & occasion (crimson bold)
                      { phrase: '28 दिसंबर 2026', className: 'font-bold text-[#B91C1C]' },
                      { phrase: '28 December 2026', className: 'font-bold text-[#B91C1C]' },
                      // Respectful names & leaders (indigo bold)
                      { phrase: 'श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\')', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: 'Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\')', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: 'इंजीनियर श्री सरदार सिंह जी पटेल (सचिव, मणिनागेंद्र सिंह फाउंडेशन)', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation)', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'इंजीनियर श्री सरदार सिंह जी पटेल', className: 'font-extrabold text-[#1A237E]' },
                      { phrase: 'Engineer Shri Sardar Singh Ji Patel', className: 'font-extrabold text-[#1A237E]' },
                      { phrase: 'पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'Former Minister of State Hon’ble Shri Jalam Singh Ji Patel', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'मोनू भैया मित्र मंडल', className: 'font-bold text-[#E65100]' },
                      { phrase: 'Monu Bhaiya Mitra Mandal', className: 'font-bold text-[#E65100]' },
                      { phrase: 'मणिनागेंद्र सिंह फाउंडेशन', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'Mani Nagendra Singh Foundation', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'श्री देव ठाकुर बाबा मंदिर, गोटेगाँव', className: 'font-bold text-[#E65100]' },
                      { phrase: 'Shri Dev Thakur Baba Mandir, Gotegaon', className: 'font-bold text-[#E65100]' },
                      { phrase: 'ओम फिजियोथैरेपी क्लिनिक, गोटेगाँव', className: 'font-bold text-emerald-700' },
                      { phrase: 'Om Physiotherapy Clinic, Gotegaon', className: 'font-bold text-emerald-700' },
                      { phrase: 'शिविर प्रभारी नगर पालिका अध्यक्ष प्रतिनिधि श्री जितेंद्र ठाकुर जी', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'Camp In-charge Shri Jitendra Thakur Ji', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'मोनू भैया अमर रहें।', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: 'भावपूर्ण श्रद्धांजलि एवं शत्-शत् नमन।', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: '₹2,00,000/- एवं ट्रॉफी', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: '₹2,00,000/- & Trophy', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: '₹1,00,000/- एवं ट्रॉफी', className: 'font-extrabold text-[#1A237E]' },
                      { phrase: '₹1,00,000/- & Trophy', className: 'font-extrabold text-[#1A237E]' },
                      { phrase: '16 टीमों का महा मुकाबला', className: 'font-extrabold text-amber-800' },
                      { phrase: 'नेताजी सुभाषचंद्र बोस मिनी स्टेडियम, गोटेगाँव, जिला नरसिंहपुर (म.प्र.)', className: 'font-bold text-[#E65100]' },
                      { phrase: 'Netaji Subhash Chandra Bose Mini Stadium, Gotegaon, District Narsinghpur (M.P.)', className: 'font-bold text-[#E65100]' },
                      { phrase: 'मणिनागेंद्र सिंह एग्रीकल्चर फार्मर प्रोड्यूसर कंपनी लिमिटेड', className: 'font-bold text-emerald-700' },
                      { phrase: 'Mani Nagendra Singh Agriculture Farmer Producer Company Limited', className: 'font-bold text-emerald-700' },
                      { phrase: 'श्री हाकम सिंह जी चढ़ार', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'Shri Hakam Singh Ji Chadhar', className: 'font-bold text-[#1A237E]' },
                      { phrase: 'मणिनागेंद्र सिंह सैनिक स्कूल (सीनियर विंग)', className: 'font-bold text-amber-800' },
                      { phrase: 'मणिनागेंद्र सिंह सैनिक स्कूल, जूनियर विंग गोटेगाँव', className: 'font-bold text-emerald-700' },
                      { phrase: 'Mani Nagendra Singh Sainik School (Senior Wing)', className: 'font-bold text-amber-800' },
                      { phrase: 'Mani Nagendra Singh Sainik School, Junior Wing, Gotegaon', className: 'font-bold text-emerald-700' },
                      { phrase: 'कैप्टन श्री भरत कुमार शर्मा', className: 'font-extrabold text-[#1A237E]' },
                      { phrase: 'Captain Shri Bharat Kumar Sharma', className: 'font-extrabold text-[#1A237E]' },
                      { phrase: 'परमहंसी (झोतेश्वर) स्थित वृद्धाश्रम', className: 'font-bold text-emerald-700' },
                      { phrase: 'कंबल वितरित', className: 'font-extrabold text-[#B91C1C]' },
                      { phrase: 'Vriddhashram (Old Age Home) in Paramhansi (Jhoteshwar)', className: 'font-bold text-emerald-700' },
                    ];

                    const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const pattern = new RegExp(`(${rules.map((r) => escapeRegExp(r.phrase)).join('|')})`, 'g');
                    const parts = text.split(pattern);
                    const lookup = new Map(rules.map((r) => [r.phrase, r.className]));

                    return parts.map((part, i) => {
                      const cls = lookup.get(part);
                      return cls ? (
                        <span key={i} className={cls}>
                          {part}
                        </span>
                      ) : (
                        <React.Fragment key={i}>{part}</React.Fragment>
                      );
                    });
                  })()}
                </p>

                {program.hashtags && program.hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {program.hashtags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-bold text-[#1A237E] bg-[#1A237E]/5 border border-[#1A237E]/15 px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {program.photos.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-1">
                    {program.photos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => openProgramLightbox(program, idx)}
                        className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-stone-200 bg-stone-100 hover:border-[#B91C1C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C]"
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
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightboxState && (
        <PhotoLightbox
          photos={lightboxState.photos}
          index={lightboxState.index}
          onChangeIndex={(nextIdx) =>
            setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
          }
          onClose={() => setLightboxState(null)}
          lang={lang}
        />
      )}
    </section>
  );
};
