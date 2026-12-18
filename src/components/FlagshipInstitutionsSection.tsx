import { type FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MessageCircle,
  Trophy,
  X,
} from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ORGANIZATION_INFO } from '../data/foundationData';
import { db } from '../firebase';

interface FlagshipInstitutionsSectionProps {
  lang: 'en' | 'hi';
  onExploreSports: () => void;
}

interface SportsPreviewPhoto {
  id: string;
  src: string;
  captionEn: string;
  captionHi: string;
}

const SPORTS_GALLERY_STRIP: SportsPreviewPhoto[] = [
  {
    id: 'skm-kabaddi-pro',
    src: '/assets/aistudio/605715732_122252763074385753_2634629670655701984_n_6ed56628.jpg',
    captionEn: 'All India National Kabaddi Tournament 2025–26 · Sahyog Kreeda Mandal, Gotegaon',
    captionHi: 'ऑल इंडिया राष्ट्रीय कबड्डी टूर्नामेंट 2025–26 · सहयोग क्रीड़ा मंडल, गोटेगांव',
  },
  {
    id: 'skm-cricket-pitch',
    src: '/assets/aistudio/484816080_1205311717627124_8350620821296873092_n_57bbe507.jpg',
    captionEn: 'Cricket Tournament Pitch Inauguration & Dignitaries · Gotegaon',
    captionHi: 'क्रिकेट टूर्नामेंट शुभारंभ एवं अतिथिगण · गोटेगांव',
  },
  {
    id: 'skm-kabaddi-winners',
    src: '/assets/aistudio/480139494_3577638072533278_3079201690665222902_n_8d69d8ae.jpg',
    captionEn: 'All India Kabaddi Tournament Winners & Trophy Felicitation · Gotegaon',
    captionHi: 'ऑल इंडिया कबड्डी टूर्नामेंट विजेता टीम एवं पुरस्कार सम्मान · गोटेगांव',
  },
  {
    id: 'skm-womens-volleyball',
    src: '/assets/aistudio/606894250_1427715038720123_6079375562079523795_n_f75b9162.jpg',
    captionEn: 'State Level Women’s Volleyball Championship Trophy Ceremony',
    captionHi: 'राज्य स्तरीय महिला वॉलीबॉल प्रतियोगिता पुरस्कार वितरण समारोह',
  },
  {
    id: 'skm-kabaddi-opening',
    src: '/assets/aistudio/484901078_1205991927559103_1845542126816524519_n_949faf35.jpg',
    captionEn: 'All India Pro Kabaddi Tournament Opening Ceremony · Gotegaon',
    captionHi: 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट भव्य उद्घाटन समारोह · गोटेगांव',
  },
  {
    id: 'skm-kabaddi-raid-tackle',
    src: '/assets/aistudio/484899991_1205995497558746_2466789182258991680_n_cb9a40ef.jpg',
    captionEn: 'High-Intensity Kabaddi Raid & Defence Action · Pro Kabaddi Gotegaon',
    captionHi: 'प्रो कबड्डी गोटेगांव · मैट पर रोमांचक रेड एवं टैकल मुकाबला',
  },
  {
    id: 'skm-kabaddi-blessings',
    src: '/assets/aistudio/484903789_1205995164225446_8284075792824514226_n_d957113e.jpg',
    captionEn: 'Young Kabaddi Players Seeking Blessings on the Mat · Gotegaon',
    captionHi: 'मैट पर वरिष्ठजनों का आशीर्वाद लेते युवा कबड्डी खिलाड़ी · गोटेगांव',
  },
  {
    id: 'skm-dignitary-stage',
    src: '/assets/aistudio/484921604_1205995460892083_2942292942050591651_n_a9895211.jpg',
    captionEn: 'Patron & Senior Mentors at SKMG Pro Kabaddi Stage · Gotegaon',
    captionHi: 'सहयोग क्रीड़ा मंडल प्रो कबड्डी मंच पर वरिष्ठ अभिभावकगण · गोटेगांव',
  },
  {
    id: 'skm-kabaddi-live-raid',
    src: '/assets/aistudio/485129754_1205995410892088_6353912461235674041_n_f8c0624f.jpg',
    captionEn: 'Packed Stadium Spectators Witnessing Live Pro Kabaddi Raid · Gotegaon',
    captionHi: 'खचाखच भरे स्टेडियम में अखिल भारतीय प्रो कबड्डी का लाइव मुकाबला · गोटेगांव',
  },
  {
    id: 'skm-prahlad-child',
    src: '/assets/aistudio/484868956_1205995427558753_827769065126738386_n_99767a82.jpg',
    captionEn: 'Warm Community Moments at Gotegaon Pro Kabaddi Festival',
    captionHi: 'गोटेगांव प्रो कबड्डी महाकुंभ के आत्मीय पारिवारिक क्षण',
  },
  {
    id: 'skm-dignitaries-mat',
    src: '/assets/aistudio/484780876_1205995490892080_6946181815956501113_n_f938bf4c.jpg',
    captionEn: 'Chief Guests, Organizing Committee & Mentors · Pro Kabaddi Gotegaon',
    captionHi: 'प्रो कबड्डी गोटेगांव मैट पर मुख्य अतिथि एवं आयोजन समिति सदस्यगण',
  },
];

export function FlagshipInstitutionsSection({
  lang,
  onExploreSports,
}: FlagshipInstitutionsSectionProps) {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedGalleryPhoto, setSelectedGalleryPhoto] = useState<SportsPreviewPhoto | null>(
    null
  );

  // Sainik School Admission Inquiry form state
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [targetClass, setTargetClass] = useState('Class 6');
  const [location, setLocation] = useState('');
  const [queryNote, setQueryNote] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!inquiryOpen && !selectedGalleryPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInquiryOpen(false);
        setSelectedGalleryPhoto(null);
      } else if (selectedGalleryPhoto && e.key === 'ArrowRight') {
        const idx = SPORTS_GALLERY_STRIP.findIndex((p) => p.id === selectedGalleryPhoto.id);
        setSelectedGalleryPhoto(SPORTS_GALLERY_STRIP[(idx + 1) % SPORTS_GALLERY_STRIP.length]);
      } else if (selectedGalleryPhoto && e.key === 'ArrowLeft') {
        const idx = SPORTS_GALLERY_STRIP.findIndex((p) => p.id === selectedGalleryPhoto.id);
        setSelectedGalleryPhoto(
          SPORTS_GALLERY_STRIP[(idx - 1 + SPORTS_GALLERY_STRIP.length) % SPORTS_GALLERY_STRIP.length]
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inquiryOpen, selectedGalleryPhoto]);

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanStudent = studentName.trim().slice(0, 120);
    const cleanParent = parentName.trim().slice(0, 120);
    const cleanMobile = mobile.trim().slice(0, 20);
    const cleanLocation = location.trim().slice(0, 160);

    if (
      cleanStudent.length < 2 ||
      cleanParent.length < 2 ||
      cleanMobile.length < 8 ||
      cleanLocation.length < 2
    ) {
      setSubmitError(
        lang === 'hi'
          ? 'कृपया विद्यार्थी, अभिभावक, मोबाइल नंबर (न्यूनतम 8 अंक) एवं स्थान की सही जानकारी भरें।'
          : 'Please enter valid Student Name, Parent Name, Mobile (8+ digits), and Location.'
      );
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);
    const inquiryId = `MNSF-SS-${Date.now().toString().slice(-6)}`;

    try {
      await setDoc(doc(db, 'admissionInquiries', inquiryId), {
        inquiryId,
        studentName: cleanStudent,
        parentName: cleanParent,
        mobile: cleanMobile,
        targetClass: targetClass.trim().slice(0, 60) || 'Class 6',
        location: cleanLocation,
        queryNote: queryNote.trim().slice(0, 500),
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setSubmittedRef(inquiryId);
    } catch (err) {
      console.error('Failed to save Sainik School inquiry:', err);
      setSubmitError(
        lang === 'hi'
          ? 'प्रवेश पूछताछ सहेजने में समस्या आई। कृपया पुनः प्रयास करें।'
          : 'Unable to save inquiry right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppInquiryUrl = () => {
    const text = encodeURIComponent(
      `Namaste Mani Nagendra Singh Sainik School,\nAdmission Inquiry (${submittedRef ?? 'Web'}):\n\nStudent Name: ${studentName}\nParent/Guardian: ${parentName}\nClass Applying For: ${targetClass}\nMobile/WhatsApp: ${mobile}\nVillage/City: ${location}\nNote: ${queryNote || 'Admission details & campus visit inquiry'}`
    );
    return `https://wa.me/${ORGANIZATION_INFO.whatsappNumber}?text=${text}`;
  };

  const closeInquiryModal = () => {
    setInquiryOpen(false);
    setSubmittedRef(null);
  };

  return (
    <section
      id="institutions"
      className="py-16 lg:py-24 bg-[#F4F2EE] border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#E65100]">
            {lang === 'hi'
              ? 'प्रमुख संस्थान एवं सहयोगी संस्थाएं'
              : 'Flagship Institutions & Associate Bodies'}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] tracking-tight text-balance">
            {lang === 'hi'
              ? 'खेल और सैनिक शिक्षा के दो सशक्त आधारस्तंभ'
              : 'Enduring Pillars of Regional Athletics & Disciplined Education'}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* CARD 1: SAHYOG KREEDA MANDAL, GOTEGAON */}
          <article className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold tracking-wider text-[#E65100]">
                  {lang === 'hi' ? 'सहयोगी खेल संस्था' : 'Associate Sports Body'}
                </p>
                <Trophy className="w-5 h-5 text-[#E65100]/80 shrink-0" aria-hidden="true" />
              </div>

              <h3
                className={`mt-2 text-2xl font-extrabold text-[#1A237E] tracking-tight ${
                  lang === 'hi' ? 'font-devanagari' : ''
                }`}
              >
                {lang === 'hi'
                  ? 'सहयोग क्रीड़ा मंडल, गोटेगांव'
                  : 'Sahyog Kreeda Mandal, Gotegaon'}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                {lang === 'hi'
                  ? 'क्षेत्रीय खेलों की धड़कन, जो वर्ष भर युवाओं में खेल भावना और फिटनेस को बढ़ावा देती है। 20 से 23 जनवरी तक आयोजित होने वाले भव्य राष्ट्रीय प्रो कबड्डी टूर्नामेंट की प्रमुख आयोजक संस्था।'
                  : 'The heartbeat of regional sports, dedicated to promoting fitness and competitive spirit all year round. Home to the flagship National Pro Kabaddi Tournament (20–23 January), drawing national star players and thousands of fans.'}
              </p>

              {/* Sports Gallery Preview Strip (11 Real Event Photos) */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-stone-500 mb-2.5">
                  {lang === 'hi'
                    ? `प्रमुख खेल झलकियाँ (${SPORTS_GALLERY_STRIP.length} फ़ोटो)`
                    : `Sports Gallery Preview (${SPORTS_GALLERY_STRIP.length} Photos)`}
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {SPORTS_GALLERY_STRIP.map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSelectedGalleryPhoto(photo)}
                      aria-label={lang === 'hi' ? photo.captionHi : photo.captionEn}
                      className="group aspect-[16/10] rounded-lg overflow-hidden border border-stone-200 bg-stone-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                    >
                      <img
                        src={photo.src}
                        alt={lang === 'hi' ? photo.captionHi : photo.captionEn}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.05]"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium text-stone-500">
                {lang === 'hi'
                  ? 'प्रमुख आयोजन: 20–23 जनवरी राष्ट्रीय प्रो कबड्डी'
                  : 'Flagship Event: 20–23 Jan National Pro Kabaddi'}
              </span>
              <button
                type="button"
                onClick={onExploreSports}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1A237E] hover:bg-[#111859] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1A237E]"
              >
                <span>{lang === 'hi' ? 'खेल गतिविधियाँ देखें' : 'Explore Sports & Events'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* CARD 2: MANI NAGENDRA SINGH SAINIK SCHOOL */}
          <article className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold tracking-wider text-[#2E7D32]">
                  {lang === 'hi' ? 'प्रमुख शैक्षणिक प्रकल्प' : 'Flagship Educational Institution'}
                </p>
                <GraduationCap
                  className="w-5 h-5 text-[#1A237E]/80 shrink-0"
                  aria-hidden="true"
                />
              </div>

              <h3
                className={`mt-2 text-2xl font-extrabold text-[#1A237E] tracking-tight ${
                  lang === 'hi' ? 'font-devanagari' : ''
                }`}
              >
                {lang === 'hi'
                  ? 'मणिनागेंद्र सिंह सैनिक स्कूल'
                  : 'Mani Nagendra Singh Sainik School'}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                {lang === 'hi'
                  ? 'मोनू भैया की पावन स्मृति में 10.5 एकड़ के विशाल परिसर में स्थापित। उत्कृष्ट शिक्षा, अनुशासन और राष्ट्रसेवा के संस्कारों के साथ भविष्य के सैनिक व नेतृत्वकर्ता तैयार करने के लिए समर्पित। वर्तमान में विद्यालय का दूसरा शैक्षणिक वर्ष संचालित है, अतः अभी कक्षा 7वीं तक ही प्रवेश उपलब्ध हैं।'
                  : 'Established in the inspiring memory of Monu Bhaiya across a lush 10.5-acre campus. Committed to academic excellence, physical discipline, and shaping the future soldiers and leaders of India. Currently in its 2nd academic year, admissions are open up to Class 7 only.'}
              </p>

              {/* Campus Visual Showcase */}
              <div className="mt-6 aspect-[16/9] rounded-lg overflow-hidden border border-stone-200 bg-stone-100 relative">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-16_at_5.31.55_PM_098f350f.jpeg"
                  alt={
                    lang === 'hi'
                      ? 'मणिनागेंद्र सिंह सैनिक स्कूल 10.5 एकड़ परिसर गोटेगांव'
                      : 'Mani Nagendra Singh Sainik School 10.5-acre campus Gotegaon'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 py-3 text-xs text-white/95 flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#FFB300]">
                    {lang === 'hi' ? '10.5 एकड़ हरित परिसर' : '10.5-Acre Lush Campus'}
                  </span>
                  <span className="truncate text-white/85">
                    {lang === 'hi'
                      ? 'गोटेगांव-लठगांव बायपास'
                      : 'Gotegaon-Lathgaon Bypass'}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium text-stone-500">
                {lang === 'hi'
                  ? 'शुभारंभ: 28 जून 2025 (श्री प्रहलाद सिंह पटेल जी के जन्मदिवस पर) · गोटेगांव'
                  : 'Inaugurated: 28 June 2025 (Shri Prahlad Singh Patel Ji’s Birthday) · Gotegaon'}
              </span>
              <button
                type="button"
                onClick={() => setInquiryOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E65100]"
              >
                <span>
                  {lang === 'hi' ? 'प्रवेश एवं जानकारी' : 'Learn More / Admission Inquiry'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* SPORTS THUMBNAIL LIGHTBOX */}
      {selectedGalleryPhoto && (() => {
        const currentIdx = SPORTS_GALLERY_STRIP.findIndex(
          (p) => p.id === selectedGalleryPhoto.id
        );
        const goPrev = () => {
          const prevIdx =
            (currentIdx - 1 + SPORTS_GALLERY_STRIP.length) % SPORTS_GALLERY_STRIP.length;
          setSelectedGalleryPhoto(SPORTS_GALLERY_STRIP[prevIdx]);
        };
        const goNext = () => {
          const nextIdx = (currentIdx + 1) % SPORTS_GALLERY_STRIP.length;
          setSelectedGalleryPhoto(SPORTS_GALLERY_STRIP[nextIdx]);
        };

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="skm-photo-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
            onClick={() => setSelectedGalleryPhoto(null)}
          >
            <div
              className="bg-white rounded-xl border border-stone-200 max-w-3xl w-full overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200">
                <p id="skm-photo-title" className="text-sm font-bold text-[#1A237E]">
                  {lang === 'hi'
                    ? 'सहयोग क्रीड़ा मंडल, गोटेगांव'
                    : 'Sahyog Kreeda Mandal, Gotegaon'}{' '}
                  <span className="ml-1.5 text-xs font-semibold text-stone-500 tabular-nums">
                    ({currentIdx + 1} / {SPORTS_GALLERY_STRIP.length})
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedGalleryPhoto(null)}
                  aria-label={lang === 'hi' ? 'बंद करें' : 'Close photo'}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative bg-stone-950 flex items-center justify-center h-[min(65vh,480px)]">
                <img
                  src={selectedGalleryPhoto.src}
                  alt={
                    lang === 'hi'
                      ? selectedGalleryPhoto.captionHi
                      : selectedGalleryPhoto.captionEn
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={lang === 'hi' ? 'पिछली फ़ोटो' : 'Previous photo'}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={lang === 'hi' ? 'अगली फ़ोटो' : 'Next photo'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="px-5 py-3.5 text-sm font-medium text-stone-700 bg-white">
                {lang === 'hi'
                  ? selectedGalleryPhoto.captionHi
                  : selectedGalleryPhoto.captionEn}
              </div>
            </div>
          </div>
        );
      })()}

      {/* SAINIK SCHOOL ADMISSION INQUIRY MODAL */}
      {inquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sainik-inquiry-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={closeInquiryModal}
        >
          <div
            className="bg-white rounded-xl border border-stone-200 max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 sticky top-0 bg-white z-10">
              <div>
                <p className="text-xs font-semibold text-[#2E7D32]">
                  {lang === 'hi'
                    ? '10.5 एकड़ परिसर · गोटेगांव, नरसिंहपुर'
                    : '10.5-Acre Campus · Gotegaon, Narsinghpur'}
                </p>
                <h3
                  id="sainik-inquiry-title"
                  className={`text-lg font-bold text-[#1A237E] ${
                    lang === 'hi' ? 'font-devanagari' : ''
                  }`}
                >
                  {lang === 'hi'
                    ? 'मणिनागेंद्र सिंह सैनिक स्कूल — प्रवेश एवं जानकारी'
                    : 'Mani Nagendra Singh Sainik School — Admission Inquiry'}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeInquiryModal}
                aria-label={lang === 'hi' ? 'बंद करें' : 'Close inquiry modal'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {submittedRef ? (
                <div className="py-4 text-center">
                  <CheckCircle2
                    className="w-12 h-12 text-[#2E7D32] mx-auto"
                    aria-hidden="true"
                  />
                  <h4 className="mt-3 text-xl font-bold text-[#1A237E]">
                    {lang === 'hi'
                      ? 'प्रवेश पूछताछ सफलतापूर्वक दर्ज हुई'
                      : 'Admission Inquiry Submitted'}
                  </h4>
                  <p className="mt-1 text-xs font-mono font-semibold text-stone-600">
                    {lang === 'hi'
                      ? `संदर्भ क्रमांक: ${submittedRef}`
                      : `Reference ID: ${submittedRef}`}
                  </p>
                  <p className="mt-3 text-sm text-stone-600 leading-relaxed max-w-md mx-auto">
                    {lang === 'hi'
                      ? 'धन्यवाद! हमारी प्रवेश समिति शीघ्र आपसे संपर्क करेगी। त्वरित जानकारी व परिसर भ्रमण के लिए आप यह विवरण सीधे व्हाट्सएप पर भी भेज सकते हैं।'
                      : 'Thank you for your interest in Mani Nagendra Singh Sainik School. Our admissions desk will connect with you shortly, or you may send your inquiry directly via WhatsApp for immediate guidance.'}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppInquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2E7D32] hover:bg-[#1B5E20] rounded-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {lang === 'hi' ? 'व्हाट्सएप पर भेजें' : 'Send on WhatsApp'}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStudentName('');
                        setParentName('');
                        setMobile('');
                        setLocation('');
                        setQueryNote('');
                        closeInquiryModal();
                      }}
                      className="px-4 py-2.5 text-sm font-medium text-stone-700 border border-stone-300 rounded-md hover:bg-stone-50 cursor-pointer"
                    >
                      {lang === 'hi' ? 'पूर्ण' : 'Done'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="bg-[#FAFAFA] border border-stone-200 rounded-lg p-4 text-xs text-stone-700 leading-relaxed">
                    {lang === 'hi'
                      ? 'वर्तमान में मणिनागेंद्र सिंह सैनिक स्कूल का दूसरा शैक्षणिक वर्ष संचालित है, इसलिए अभी केवल कक्षा 7वीं तक ही प्रवेश लिए जा रहे हैं। सीबीएसई पाठ्यक्रम, अनुशासित कैडेट प्रशिक्षण, खेल एवं आवासीय सुविधाओं की विस्तृत जानकारी हेतु नीचे विवरण दर्ज करें।'
                      : 'Mani Nagendra Singh Sainik School is currently in its 2nd academic year, so admissions are open up to Class 7 only. Submit your details below for prospectus information, CBSE curriculum overview, cadet discipline program, and campus visit scheduling.'}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="ss-student"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        {lang === 'hi' ? 'विद्यार्थी का नाम *' : 'Student Name *'}
                      </label>
                      <input
                        id="ss-student"
                        required
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder={lang === 'hi' ? 'विद्यार्थी का पूरा नाम' : 'Full name of student'}
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ss-parent"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        {lang === 'hi' ? 'अभिभावक का नाम *' : 'Parent / Guardian Name *'}
                      </label>
                      <input
                        id="ss-parent"
                        required
                        type="text"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder={lang === 'hi' ? 'पिता / अभिभावक का नाम' : 'Father / Guardian name'}
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="ss-mobile"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        {lang === 'hi' ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp Number *'}
                      </label>
                      <input
                        id="ss-mobile"
                        required
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="+91 9XXXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ss-class"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        {lang === 'hi'
                          ? 'प्रवेश हेतु कक्षा (7वीं तक) *'
                          : 'Class Applying For (Up to 7th) *'}
                      </label>
                      <select
                        id="ss-class"
                        value={targetClass}
                        onChange={(e) => setTargetClass(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                      >
                        <option value="Nursery / KG">
                          {lang === 'hi' ? 'नर्सरी / केजी' : 'Nursery / KG'}
                        </option>
                        <option value="Class 1">{lang === 'hi' ? 'कक्षा 1' : 'Class 1'}</option>
                        <option value="Class 2">{lang === 'hi' ? 'कक्षा 2' : 'Class 2'}</option>
                        <option value="Class 3">{lang === 'hi' ? 'कक्षा 3' : 'Class 3'}</option>
                        <option value="Class 4">{lang === 'hi' ? 'कक्षा 4' : 'Class 4'}</option>
                        <option value="Class 5">{lang === 'hi' ? 'कक्षा 5' : 'Class 5'}</option>
                        <option value="Class 6">{lang === 'hi' ? 'कक्षा 6' : 'Class 6'}</option>
                        <option value="Class 7">{lang === 'hi' ? 'कक्षा 7' : 'Class 7'}</option>
                        <option value="Other / General Inquiry">
                          {lang === 'hi' ? 'अन्य / सामान्य जानकारी' : 'Other / General Inquiry'}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ss-location"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      {lang === 'hi' ? 'ग्राम / नगर एवं जिला *' : 'Village / City & District *'}
                    </label>
                    <input
                      id="ss-location"
                      required
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={
                        lang === 'hi'
                          ? 'उदा. गोटेगांव, जिला नरसिंहपुर'
                          : 'e.g. Gotegaon, District Narsinghpur'
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ss-note"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      {lang === 'hi' ? 'अतिरिक्त प्रश्न (वैकल्पिक)' : 'Questions / Notes (Optional)'}
                    </label>
                    <textarea
                      id="ss-note"
                      rows={3}
                      value={queryNote}
                      onChange={(e) => setQueryNote(e.target.value)}
                      placeholder={
                        lang === 'hi'
                          ? 'प्रवेश प्रक्रिया, शुल्क, छात्रावास या परिसर भ्रमण से संबंधित प्रश्न...'
                          : 'Questions regarding admissions, hostel facilities, scholarships, or campus tour...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20 resize-none"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs font-medium text-[#C62828] bg-red-50 border border-red-200 rounded-md px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={closeInquiryModal}
                      className="px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-md cursor-pointer"
                    >
                      {lang === 'hi' ? 'रद्द करें' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                    >
                      {isSubmitting
                        ? lang === 'hi'
                          ? 'सहेजा जा रहा है...'
                          : 'Submitting...'
                        : lang === 'hi'
                          ? 'प्रवेश पूछताछ जमा करें'
                          : 'Submit Admission Inquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
