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
    id: 'blood-physio-camp-2026',
    timeHi: 'प्रातः 10:00 बजे · 28 दिसंबर 2026',
    timeEn: '10:00 AM · 28 December 2026',
    status: 'completed',
    titleHi: 'रक्तदान शिविर एवं निःशुल्क फिजियोथैरेपी शिविर',
    titleEn: 'Blood Donation & Free Physiotherapy Camp',
    venueHi: 'शासकीय प्राथमिक स्वास्थ्य केंद्र, गोटेगाँव',
    venueEn: 'Govt. Primary Health Center, Gotegaon',
    summaryHi:
      'दिनांक 28 दिसंबर 2026 को कीर्तिशेष श्री मणिनागेंद्र सिंह जी पटेल (\'मोनू भैया\') की जन्म जयंती के पावन अवसर पर प्रतिवर्ष की भांति इस वर्ष भी शासकीय प्राथमिक स्वास्थ्य केंद्र, गोटेगाँव में रक्तदान शिविर एवं फिजियोथैरेपी शिविर का आयोजन किया गया। इस अवसर पर मणिनागेंद्र सिंह फाउंडेशन के सचिव आदरणीय इंजीनियर श्री सरदार सिंह जी पटेल, पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल (मध्यप्रदेश शासन), गोटेगाँव विधायक श्री महेंद्र नागेश जी, पूर्व विधायक श्री हाकम सिंह चढ़ार जी सहित श्री पंकज चौकसे जी (सांसद प्रतिनिधि एवं जिला अध्यक्ष, कल्चुरी कलार समाज नरसिंहपुर), श्री राजकुमार जैन जी, श्री संतोष दुबे जी, श्री पंडित जितेंद्र चौबे जी (पार्षद), नगर मंडल अध्यक्ष श्रीमती अंजनी दीपक सोनी जी, नगर पालिका अध्यक्ष श्रीमती पूनम जितेंद्र ठाकुर जी, श्रीमती श्रद्धा चौकसे जी, श्रीमती प्रियंका राहुल खेमरिया जी (सरपंच), श्री देवदत्त पचौरी जी, श्री अर्जुन मालगुजार जी एवं समस्त मोनू भैया मित्र मंडल, क्षेत्रवासी, मातृशक्ति गण एवं वरिष्ठजन उपस्थित रहे। शिविर के सुव्यवस्थित एवं सफल आयोजन में शिविर प्रभारी श्री जितेंद्र ठाकुर जी का विशेष योगदान रहा।',
    summaryEn:
      'On 28 December 2026, on the birth anniversary of Shri Mani Nagendra Singh Ji Patel (\'Monu Bhaiya\'), a Blood Donation Camp and Free Physiotherapy Camp were organized at the Govt. Primary Health Center, Gotegaon. Attendees included Engineer Shri Sardar Singh Ji Patel (Secretary, Mani Nagendra Singh Foundation), Former Minister of State Hon’ble Shri Jalam Singh Ji Patel (Govt. of MP), Gotegaon MLA Shri Mahendra Nagesh Ji, former MLA Shri Hakam Singh Chadhar Ji, Shri Pankaj Chouksey Ji, Shri Rajkumar Jain Ji, Shri Santosh Dubey Ji, Shri Pandit Jitendra Choubey Ji, Smt. Anjani Deepak Soni Ji, Smt. Poonam Jitendra Thakur Ji, Smt. Shraddha Chouksey Ji, Smt. Priyanka Rahul Khemariya Ji, Shri Devdatt Pachouri Ji, Shri Arjun Malguzar Ji, Monu Bhaiya Mitra Mandal, and local residents. Camp in-charge Shri Jitendra Thakur Ji played a special role in the smooth and successful organization of the camp.',
    hashtags: ['#मोनूभैया_जन्मजयंती', '#सेवा_और_समर्पण'],
    photos: Array.from({ length: 10 }, (_, i) => {
      const num = String(i + 1).padStart(2, '0');
      return {
        src: `/assets/jayanti-2026/blood-physio/${num}.jpg`,
        captionHi: `रक्तदान एवं निःशुल्क फिजियोथैरेपी शिविर — शासकीय प्राथमिक स्वास्थ्य केंद्र, गोटेगाँव (28 दिसंबर 2026) · झलक ${i + 1}`,
        captionEn: `Blood Donation & Free Physiotherapy Camp — Govt. Primary Health Center, Gotegaon (28 Dec 2026) · Photo ${i + 1}`,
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

                <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-devanagari">
                  {lang === 'hi' ? program.summaryHi : program.summaryEn}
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
