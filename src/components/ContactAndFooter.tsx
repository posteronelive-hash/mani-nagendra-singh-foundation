import { type FormEvent, useEffect, useMemo, useState } from 'react';
import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Globe,
  Info,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { FOUNDATION_LOGO } from '../data/foundationData';
import { useCms } from '../context/CmsContext';
import { getTournamentsWithEffectiveStatus } from '../data/khelMahotsavData';
import { db } from '../firebase';
import { OfficeLocationMap } from './OfficeLocationMap';
import { VisitorCounter } from './VisitorCounter';
import {
  VolunteerDigitalCard,
  type VolunteerRegistrationRecord,
} from './VolunteerDigitalCard';

interface ContactSectionProps {
  lang: 'en' | 'hi';
  prefilledEventNote: string;
}

interface SiteFooterProps {
  lang: 'en' | 'hi';
  onOpenAdminModal: () => void;
}

interface ContactAndFooterProps {
  lang: 'en' | 'hi';
  prefilledEventNote: string;
  onOpenAdminModal: () => void;
}

const VOLUNTEER_STORAGE_KEY = 'mnsf_volunteer_card_v1';

interface SelectOption {
  id: string;
  labelHi: string;
  labelEn: string;
}

const DUTY_ROLE_OPTIONS: SelectOption[] = [
  {
    id: 'ground-coordination',
    labelHi: 'मैदान, मंच एवं कार्यक्रम व्यवस्था ड्यूटी',
    labelEn: 'Ground, Stage & Event Operations Duty',
  },
  {
    id: 'hospitality-crowd',
    labelHi: 'अतिथि सत्कार, दर्शक एवं बैठक प्रबंधन',
    labelEn: 'Guest Hospitality & Spectator Management',
  },
  {
    id: 'registration-desk',
    labelHi: 'पंजीकरण, जांच एवं स्कोर सहायता कक्ष',
    labelEn: 'Registration, Verification & Score Desk',
  },
  {
    id: 'medical-water',
    labelHi: 'चिकित्सा सहायता, पेयजल एवं जलपान व्यवस्था',
    labelEn: 'Medical Aid, Drinking Water & Refreshments',
  },
  {
    id: 'media-coordination',
    labelHi: 'सोशल मीडिया, फोटोग्राफी एवं सूचना प्रसारण',
    labelEn: 'Media, Photography & Public Information',
  },
];

type SocialChannelId = 'whatsapp' | 'facebook' | 'instagram' | 'x';

function SocialChannelIcon({
  id,
  variant = 'light',
}: {
  id: SocialChannelId;
  variant?: 'light' | 'dark';
}) {
  if (id === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#25D366] shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .15 5.34.15 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.46-8.43zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 0 1-1.52-5.27c0-5.46 4.45-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#1877F2] shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.235 2.686.235v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.269h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#E1306C] shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className={`w-4 h-4 shrink-0 ${variant === 'dark' ? 'text-white' : 'text-stone-900'}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ContactSection({ lang, prefilledEventNote }: ContactSectionProps) {
  const { orgInfo: ORGANIZATION_INFO } = useCms();
  const isHi = lang === 'hi';

  const upcomingEventOptions: SelectOption[] = useMemo(() => {
    const khelUpcoming = getTournamentsWithEffectiveStatus()
      .filter((t) => t.status === 'upcoming')
      .map((t) => ({
      id: `khel-${t.id}`,
      labelHi: `${t.titleHi} (${t.dateHi})`,
      labelEn: `${t.titleEn} (${t.dateEn})`,
    }));

    return [
      {
        id: 'all-upcoming',
        labelHi: 'आगामी सभी कार्यक्रम एवं आयोजन (सामान्य ड्यूटी)',
        labelEn: 'All Upcoming Foundation Events (General Duty)',
      },
      ...khelUpcoming,
      {
        id: 'pro-kabaddi-jan',
        labelHi: 'अखिल भारतीय प्रो कबड्डी टूर्नामेंट (20–23 जनवरी, गोटेगांव)',
        labelEn: 'National Pro Kabaddi Tournament (20–23 Jan, Gotegaon)',
      },
      {
        id: 'medical-blood-camp',
        labelHi: 'आगामी निःशुल्क चिकित्सा एवं रक्तदान शिविर',
        labelEn: 'Upcoming Free Medical & Blood Donation Camps',
      },
      {
        id: 'river-seva',
        labelHi: 'माँ नर्मदा एवं सींगरी नदी स्वच्छता अभियान',
        labelEn: 'Maa Narmada & Singri River Stewardship Drive',
      },
      {
        id: 'sewa-saptah',
        labelHi: 'वार्षिक सेवा सप्ताह एवं सांस्कृतिक आयोजन',
        labelEn: 'Annual Sewa Saptah & Cultural Programs',
      },
    ];
  }, []);

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState('');
  const [wardAddress, setWardAddress] = useState('');
  const [selectedEventId, setSelectedEventId] = useState('all-upcoming');
  const [selectedDutyId, setSelectedDutyId] = useState(DUTY_ROLE_OPTIONS[0].id);
  const [interestNote, setInterestNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [savedCard, setSavedCard] = useState<VolunteerRegistrationRecord | null>(() => {
    try {
      const raw = window.localStorage.getItem(VOLUNTEER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as VolunteerRegistrationRecord) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (prefilledEventNote) {
      setSavedCard(null);
      setInterestNote(
        isHi
          ? `चयनित कार्यक्रम ड्यूटी: ${prefilledEventNote}`
          : `Selected Event Duty: ${prefilledEventNote}`
      );
    }
  }, [prefilledEventNote, isHi]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim().slice(0, 120);
    const cleanMobile = mobile.trim().slice(0, 20);
    const cleanDistrict = district.trim().slice(0, 80);
    const cleanAddress = wardAddress.trim().slice(0, 240);

    if (
      cleanName.length < 2 ||
      cleanMobile.length < 8 ||
      cleanDistrict.length < 2 ||
      cleanAddress.length < 2
    ) {
      setSubmitError(
        isHi
          ? 'कृपया पूरा नाम, 8+ अंकों का मोबाइल नंबर, जिला और वार्ड/पता सही भरें।'
          : 'Please enter valid Full Name, 8+ digit Mobile, District, and Address.'
      );
      return;
    }

    setSubmitError('');
    setIsSubmitting(true);

    const chosenEvent =
      upcomingEventOptions.find((ev) => ev.id === selectedEventId) ?? upcomingEventOptions[0];
    const chosenDuty =
      DUTY_ROLE_OPTIONS.find((d) => d.id === selectedDutyId) ?? DUTY_ROLE_OPTIONS[0];
    const now = new Date();
    const volunteerId = `MNSF-VOL-${Date.now().toString().slice(-6)}`;

    const record: VolunteerRegistrationRecord = {
      volunteerId,
      fullName: cleanName,
      mobile: cleanMobile,
      district: cleanDistrict,
      wardAddress: cleanAddress,
      eventChoiceHi: (prefilledEventNote || chosenEvent.labelHi).slice(0, 200),
      eventChoiceEn: (prefilledEventNote || chosenEvent.labelEn).slice(0, 200),
      dutyRoleHi: chosenDuty.labelHi.slice(0, 140),
      dutyRoleEn: chosenDuty.labelEn.slice(0, 140),
      interestNote: interestNote.trim().slice(0, 500),
      issuedDateHi: now.toLocaleDateString('hi-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      issuedDateEn: now.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      await setDoc(doc(db, 'volunteerRegistrations', volunteerId), {
        volunteerId,
        fullName: record.fullName,
        mobile: record.mobile,
        district: record.district,
        wardAddress: record.wardAddress,
        eventChoice: (isHi ? record.eventChoiceHi : record.eventChoiceEn).slice(0, 200),
        dutyRole: (isHi ? record.dutyRoleHi : record.dutyRoleEn).slice(0, 140),
        interestNote: record.interestNote,
        status: 'new',
        createdAt: serverTimestamp(),
      });

      try {
        window.localStorage.setItem(VOLUNTEER_STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage quota errors cleanly
      }
      setSavedCard(record);
    } catch (err) {
      console.error('Failed to save volunteer registration:', err);
      setSubmitError(
        isHi
          ? 'पंजीयन सहेजने में अस्थायी त्रुटि आई। कृपया पुनः प्रयास करें।'
          : 'Could not save registration right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappRegistrationUrl = (record: VolunteerRegistrationRecord) => {
    const body = isHi
      ? `नमस्ते मणिनागेंद्र सिंह फाउंडेशन,\nनया स्वयंसेवक पंजीयन व डिजिटल कार्ड (${record.volunteerId}):\n\nनाम: ${record.fullName}\nमोबाइल: ${record.mobile}\nजिला: ${record.district}\nपता: ${record.wardAddress}\nआगामी कार्यक्रम: ${record.eventChoiceHi}\nसेवा दायित्व: ${record.dutyRoleHi}\nटिप्पणी: ${record.interestNote || 'आगामी कार्यक्रमों में ड्यूटी हेतु उपलब्ध'}`
      : `Namaste Mani Nagendra Singh Foundation,\nNew Event Volunteer Registration & Digital Card (${record.volunteerId}):\n\nName: ${record.fullName}\nMobile/WhatsApp: ${record.mobile}\nDistrict: ${record.district}\nWard/Address: ${record.wardAddress}\nUpcoming Event: ${record.eventChoiceEn}\nPreferred Duty Role: ${record.dutyRoleEn}\nNote: ${record.interestNote || 'Available for upcoming event duty'}`;
    return `https://wa.me/${ORGANIZATION_INFO.whatsappNumber}?text=${encodeURIComponent(body)}`;
  };

  const quickWhatsAppUrl = `https://wa.me/${ORGANIZATION_INFO.whatsappNumber}?text=${encodeURIComponent(
    isHi
      ? 'नमस्ते मणिनागेंद्र सिंह फाउंडेशन, मैं आपके आगामी कार्यक्रमों में स्वयंसेवक के रूप में जुड़ना चाहता/चाहती हूँ।'
      : 'Namaste Mani Nagendra Singh Foundation, I would like to connect regarding volunteering for your upcoming initiatives.'
  )}`;

  return (
    /* SECTION G: VOLUNTEER REGISTRATION, DIGITAL PRIORITY CARD & GOOGLE MAP */
    <section id="contact" className="py-16 lg:py-24 bg-[#F4F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#E65100]">
              {isHi
                ? '07. स्वयंसेवक पंजीयन, डिजिटल कार्ड एवं संपर्क'
                : '07. Event Volunteer Registration, Digital Card & Contact'}
            </p>
            <h2
              className={`mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] tracking-tight ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {isHi
                ? 'आगामी कार्यक्रमों के लिए स्वयंसेवक बनें'
                : 'Serve as an Event Volunteer with the Foundation'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Membership Closed Notice + Volunteer Form + Digital Card */}
            <div className="lg:col-span-6 bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
              <div className="pb-5 border-b border-stone-200">
                <h3
                  className={`text-xl font-bold text-[#1A237E] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {isHi
                    ? 'स्वयंसेवक पंजीयन एवं डिजिटल कार्ड फॉर्म'
                    : 'Event Volunteer Form & Digital Priority Card'}
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  {isHi
                    ? 'आगामी कार्यक्रमों में ड्यूटी आवंटन एवं कार्यक्रमों में प्राथमिकता वाले डिजिटल कार्ड हेतु पंजीयन करें।'
                    : 'Register to receive event duty assignments for upcoming programs and an instant Digital Volunteer Priority Card.'}
                </p>
              </div>

              {/* Official Notice: Foundation Membership Currently Closed */}
              <div className="mt-5 rounded-lg bg-[#FFF8EC] border border-[#FFB300]/50 p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-[#E65100] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs sm:text-sm space-y-1">
                  <p className="font-bold text-[#9A3412]">
                    {isHi
                      ? 'सदस्यता सूचना: नई सदस्यता वर्तमान में बंद है'
                      : 'Membership Notice: Enrollment Currently Closed'}
                  </p>
                  <p className="text-stone-700 leading-relaxed">
                    {isHi
                      ? 'वर्तमान में फाउंडेशन की सदस्यता पंजीयन बंद चल रही है। कार्यकारिणी की बैठक के पश्चात जब भी सदस्यता पुनः प्रारंभ होगी, उसकी जानकारी यहाँ दी जाएगी। अभी जुड़ने के इच्छुक व्यक्ति केवल आगामी कार्यक्रमों के लिए स्वयंसेवक के रूप में आवेदन कर सकते हैं।'
                      : 'Foundation membership enrollment is currently paused. Official updates will be announced once the Executive Committee finalizes the reopening schedule. Citizens wishing to contribute right now may register strictly as Event Volunteers for upcoming programs.'}
                  </p>
                </div>
              </div>

              {savedCard ? (
                <div className="mt-6 space-y-5">
                  <div className="flex items-center gap-2.5 text-[#2E7D32]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h4 className="text-base sm:text-lg font-bold text-[#1A237E]">
                      {isHi
                        ? 'स्वयंसेवक पंजीयन सफल! आपका डिजिटल कार्ड तैयार है'
                        : 'Volunteer Registered! Your Digital Priority Card Is Ready'}
                    </h4>
                  </div>

                  <VolunteerDigitalCard record={savedCard} lang={lang} />

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={whatsappRegistrationUrl(savedCard)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2E7D32] hover:bg-[#1B5E20] rounded-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {isHi
                          ? 'ड्यूटी हेतु व्हाट्सएप पर भेजें'
                          : 'Send for Duty Assignment on WhatsApp'}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSavedCard(null);
                        setFullName('');
                        setMobile('');
                        setDistrict('');
                        setWardAddress('');
                        setInterestNote('');
                      }}
                      className="px-4 py-2.5 text-sm font-semibold text-stone-700 border border-stone-300 rounded-md hover:bg-stone-50 cursor-pointer whitespace-nowrap"
                    >
                      {isHi ? 'नया स्वयंसेवक जोड़ें' : 'Register Another Volunteer'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="mem-name"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        {lang === 'hi' ? 'पूरा नाम *' : 'Full Name *'}
                      </label>
                      <input
                        id="mem-name"
                        required
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={lang === 'hi' ? 'अपना पूरा नाम लिखें' : 'Your full name'}
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="mem-mobile"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        {lang === 'hi' ? 'मोबाइल / व्हाट्सएप नंबर *' : 'Mobile / WhatsApp Number *'}
                      </label>
                      <input
                        id="mem-mobile"
                        required
                        type="tel"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="+91 9XXXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="vol-district"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        {isHi ? 'जिला *' : 'District *'}
                      </label>
                      <input
                        id="vol-district"
                        required
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder={isHi ? 'नरसिंहपुर' : 'Narsinghpur'}
                        className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vol-duty"
                        className="block text-xs font-semibold text-stone-700 mb-1"
                      >
                        {isHi ? 'पसंदीदा सेवा / ड्यूटी क्षेत्र *' : 'Preferred Duty Role *'}
                      </label>
                      <select
                        id="vol-duty"
                        value={selectedDutyId}
                        onChange={(e) => setSelectedDutyId(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                      >
                        {DUTY_ROLE_OPTIONS.map((duty) => (
                          <option key={duty.id} value={duty.id}>
                            {isHi ? duty.labelHi : duty.labelEn}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="vol-event"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      {isHi
                        ? 'आगामी कार्यक्रम चुनें (ड्यूटी आवंटन हेतु) *'
                        : 'Select Upcoming Event (For Duty Assignment) *'}
                    </label>
                    <select
                      id="vol-event"
                      value={selectedEventId}
                      onChange={(e) => setSelectedEventId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                    >
                      {upcomingEventOptions.map((ev) => (
                        <option key={ev.id} value={ev.id}>
                          {isHi ? ev.labelHi : ev.labelEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mem-address"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      {isHi
                        ? 'वार्ड / ग्राम / पूरा पता *'
                        : 'Ward / Village / Full Address *'}
                    </label>
                    <input
                      id="mem-address"
                      required
                      type="text"
                      value={wardAddress}
                      onChange={(e) => setWardAddress(e.target.value)}
                      placeholder={
                        isHi
                          ? 'उदा. नेहरू वार्ड, गोटेगांव, जिला नरसिंहपुर'
                          : 'e.g. Nehru Ward, Gotegaon, Dist. Narsinghpur'
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mem-note"
                      className="block text-xs font-semibold text-stone-700 mb-1"
                    >
                      {isHi
                        ? 'ड्यूटी समय उपलब्धता / अतिरिक्त विवरण (वैकल्पिक)'
                        : 'Availability / Duty Notes (Optional)'}
                    </label>
                    <textarea
                      id="mem-note"
                      rows={2}
                      value={interestNote}
                      onChange={(e) => setInterestNote(e.target.value)}
                      placeholder={
                        isHi
                          ? 'उदा. शाम के समय उपलब्ध, खेल मैदान या चिकित्सा शिविर ड्यूटी हेतु...'
                          : 'e.g. Available evening shifts, sports arena or medical desk duty...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-[#1A237E] focus:ring-2 focus:ring-[#1A237E]/20 resize-none"
                    />
                  </div>

                  {/* Volunteer Priority Benefits Highlight */}
                  <div className="rounded-lg bg-[#EEF2FF] border border-[#C7D2FE] p-3.5 space-y-2 text-xs text-[#1E1B4B]">
                    <div className="flex items-start gap-2">
                      <CalendarCheck2 className="w-4 h-4 text-[#1A237E] shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="leading-relaxed">
                        <span className="font-bold">
                          {isHi ? 'आगामी कार्यक्रमों में ड्यूटी:' : 'Upcoming Event Duty:'}
                        </span>{' '}
                        {isHi
                          ? 'पंजीकृत स्वयंसेवकों को आने वाले कार्यक्रमों में उनकी उपलब्धता अनुसार ड्यूटी सौंपी जाएगी।'
                          : 'Registered volunteers are assigned active duties across upcoming Foundation programs.'}
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="leading-relaxed">
                        <span className="font-bold text-[#1B5E20]">
                          {isHi ? 'डिजिटल कार्ड पर प्राथमिकता:' : 'Digital Card Priority Benefit:'}
                        </span>{' '}
                        {isHi
                          ? 'फाउंडेशन के सभी कार्यक्रमों में डिजिटल स्वयंसेवक कार्ड दिखाने वाले व्यक्ति को प्रवेश, बैठक एवं सेवा में विशेष प्राथमिकता दी जाएगी।'
                          : 'Volunteers presenting their Digital Card at any Foundation program receive priority preference in access, seating, and duty allocation.'}
                      </p>
                    </div>
                  </div>

                  {submitError && (
                    <p className="text-xs font-medium text-[#C62828] bg-red-50 border border-red-200 rounded-md px-3 py-2">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isSubmitting
                        ? isHi
                          ? 'पंजीयन सहेजा जा रहा है...'
                          : 'Submitting...'
                        : isHi
                          ? 'स्वयंसेवक पंजीयन करें व डिजिटल कार्ड प्राप्त करें'
                          : 'Register as Volunteer & Get Digital Card'}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Head Office Contact Details & Live Google Map */}
            <div className="lg:col-span-6 space-y-6">
              <OfficeLocationMap lang={lang} />

              <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-7">
                <h3 className="text-lg font-bold text-[#1A237E]">
                  {lang === 'hi' ? 'मुख्यालय एवं संपर्क विवरण' : 'Head Office & Official Desk'}
                </h3>

                <div className="mt-4 space-y-4 text-sm text-stone-700">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#E65100] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <p className="leading-relaxed">
                      {lang === 'hi' ? ORGANIZATION_INFO.addressHi : ORGANIZATION_INFO.address}
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#1A237E] mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs sm:text-sm">
                      {ORGANIZATION_INFO.phones.slice(0, 2).map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="font-semibold text-stone-900 hover:text-[#E65100]"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#1A237E] shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${ORGANIZATION_INFO.email}`}
                      className="font-medium text-stone-900 hover:text-[#E65100] break-all"
                    >
                      {ORGANIZATION_INFO.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-[#2E7D32] shrink-0" aria-hidden="true" />
                    <span className="font-medium text-stone-800">{ORGANIZATION_INFO.domain}</span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-stone-200 flex flex-col gap-2.5">
                  {[
                    { id: 'whatsapp' as const, href: quickWhatsAppUrl, hover: 'hover:text-[#25D366]' },
                    { id: 'facebook' as const, href: ORGANIZATION_INFO.facebookUrl, hover: 'hover:text-[#1877F2]' },
                    { id: 'instagram' as const, href: ORGANIZATION_INFO.instagramUrl, hover: 'hover:text-[#E1306C]' },
                    { id: 'x' as const, href: ORGANIZATION_INFO.xUrl, hover: 'hover:text-stone-900' },
                  ].map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-xs font-semibold text-[#1A237E] ${item.hover} transition-colors w-fit`}
                    >
                      <SocialChannelIcon id={item.id} variant="light" />
                      <span className="underline decoration-stone-300">
                        MANINAGENDRA SINGH FOUNDATION
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}

function FooterLiveClock({ lang }: { lang: 'en' | 'hi' }) {
  const isHi = lang === 'hi';
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const dateText = useMemo(
    () =>
      new Intl.DateTimeFormat(isHi ? 'hi-IN' : 'en-IN', {
        timeZone: 'Asia/Kolkata',
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(now),
    [isHi, now]
  );

  const timeText = useMemo(
    () =>
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now).toUpperCase(),
    [now]
  );

  return (
    <div className="mt-4 rounded-xl bg-white/[0.06] border border-white/15 px-4 py-3 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
      <div className="flex items-center gap-2 text-xs text-white/85">
        <span className="inline-flex h-2 w-2 rounded-full bg-[#4ADE80] animate-pulse shrink-0" aria-hidden="true" />
        <span className="font-bold uppercase tracking-wider text-[#FFB300]">
          {isHi ? 'लाइव तिथि एवं समय' : 'Live Date & Time'}
        </span>
        <span className="text-white/40" aria-hidden="true">·</span>
        <span className={`font-medium text-white ${isHi ? 'font-devanagari' : ''}`}>
          {dateText}
        </span>
      </div>

      <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1 rounded-lg bg-[#0D1347]/70 border border-white/15">
        <Clock className="w-3.5 h-3.5 text-[#FFB300] shrink-0" aria-hidden="true" />
        <span className="font-mono text-xs sm:text-sm font-bold text-white tabular-nums tracking-wide">
          {timeText}
        </span>
        <span className="text-[10px] font-bold text-[#FFE082] tracking-wider">IST</span>
      </div>
    </div>
  );
}

export function SiteFooter({ lang, onOpenAdminModal }: SiteFooterProps) {
  const { orgInfo: ORGANIZATION_INFO } = useCms();
  const isHi = lang === 'hi';
  const footerWhatsAppUrl = `https://wa.me/${ORGANIZATION_INFO.whatsappNumber}?text=${encodeURIComponent(
    isHi
      ? 'नमस्ते, मैं मणिनागेंद्र सिंह फाउंडेशन से जुड़ना/जानकारी प्राप्त करना चाहता हूँ।'
      : 'Namaste, I would like to connect with Mani Nagendra Singh Foundation.'
  )}`;
  const footerSocialButtons: {
    id: SocialChannelId;
    label: string;
    href: string;
    borderHover: string;
  }[] = [
    {
      id: 'facebook',
      label: 'Facebook',
      href: ORGANIZATION_INFO.facebookUrl,
      borderHover: 'hover:border-[#1877F2]/70 hover:bg-[#1877F2]/15',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: ORGANIZATION_INFO.instagramUrl,
      borderHover: 'hover:border-[#E1306C]/70 hover:bg-[#E1306C]/15',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: footerWhatsAppUrl,
      borderHover: 'hover:border-[#25D366]/70 hover:bg-[#25D366]/15',
    },
    {
      id: 'x',
      label: 'X',
      href: ORGANIZATION_INFO.xUrl,
      borderHover: 'hover:border-white/50 hover:bg-white/15',
    },
  ];

  return (
      /* OFFICIAL INSTITUTIONAL FOOTER */
      <footer className="bg-[#111859] text-white/85 border-t border-white/10 pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <img
                  src={FOUNDATION_LOGO}
                  alt={
                    lang === 'hi'
                      ? 'मणिनागेंद्र सिंह फाउंडेशन का आधिकारिक प्रतीक चिह्न'
                      : 'Mani Nagendra Singh Foundation official logo'
                  }
                  className="w-16 h-16 rounded-full object-contain bg-white p-0.5 shrink-0"
                />
                <div>
                  <h3
                    className={`${
                      lang === 'hi' ? 'font-devanagari' : ''
                    } text-xl font-extrabold text-white`}
                  >
                    {lang === 'hi' ? ORGANIZATION_INFO.nameHi : ORGANIZATION_INFO.nameEn}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#FFB300]">
                    {lang === 'hi'
                      ? 'गोटेगांव, जिला नरसिंहपुर, मध्य प्रदेश'
                      : 'Gotegaon, District Narsinghpur, Madhya Pradesh'}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-white/75 leading-relaxed max-w-md">
                {lang === 'hi'
                  ? `${ORGANIZATION_INFO.establishedActHi}। ${ORGANIZATION_INFO.establishedHi} से गोटेगांव, जिला नरसिंहपुर एवं मध्य प्रदेश में शिक्षा, स्वास्थ्य, ग्रामीण खेल, नदी संरक्षण और सांस्कृतिक विरासत के क्षेत्र में निरंतर सेवारत।`
                  : `${ORGANIZATION_INFO.establishedAct}. Empowering Gotegaon, District Narsinghpur, and Madhya Pradesh through Education, Healthcare, Rural Sports, River Conservation, and Cultural Heritage since ${ORGANIZATION_INFO.established}.`}
              </p>
              <div className="mt-5 space-y-1 text-xs font-mono text-white/75">
                <p>
                  {lang === 'hi'
                    ? `सोसाइटी पंजीकरण क्रमांक: ${ORGANIZATION_INFO.registrationNo}`
                    : `Society Registration No.: ${ORGANIZATION_INFO.registrationNo}`}
                </p>
                <p>
                  {lang === 'hi'
                    ? `नीति आयोग (एनजीओ दर्पण) आईडी: ${ORGANIZATION_INFO.nitiAayogId}`
                    : `NITI Aayog (NGO Darpan) ID: ${ORGANIZATION_INFO.nitiAayogId}`}
                </p>
                <p className="text-[#FFB300] font-sans font-semibold">
                  {lang === 'hi' ? ORGANIZATION_INFO.taxStatusHi : ORGANIZATION_INFO.taxStatus}
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFB300]">
                {lang === 'hi' ? 'मुख्य लिंक' : 'Navigation'}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    {lang === 'hi' ? 'होम — मुख्य पृष्ठ' : 'Home'}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    {lang === 'hi' ? 'हमारे बारे में एवं कार्यकारिणी' : 'About Us & Executive Body'}
                  </a>
                </li>
                <li>
                  <a href="#khel-mahotsav" className="hover:text-white transition-colors">
                    {lang === 'hi' ? 'नरसिंह खेल महोत्सव 2026-27' : 'Narsingh Khel Mahotsav 2026-27'}
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-white transition-colors">
                    {lang === 'hi' ? 'सेवा कार्य एवं 55 प्रकल्प अभिलेख' : 'Service Pillars & 55 Projects'}
                  </a>
                </li>
                <li>
                  <a href="#facebook-feed" className="hover:text-white transition-colors">
                    {lang === 'hi' ? 'लाइव फेसबुक फ़ीड एवं अपडेट्स' : 'Live Facebook Feed'}
                  </a>
                </li>
                <li>
                  <a href="#donate" className="hover:text-white transition-colors">
                    {lang === 'hi' ? 'दान (80G) एवं बैंक विवरण' : 'Donate (80G) & Bank Details'}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    {lang === 'hi' ? 'स्वयंसेवक पंजीयन एवं संपर्क' : 'Volunteer & Contact'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFB300]">
                {lang === 'hi' ? 'आधिकारिक संपर्क एवं माध्यम' : 'Official Contact & Channels'}
              </h4>
              <p className="mt-4 text-sm text-white/80 leading-relaxed">
                {lang === 'hi' ? ORGANIZATION_INFO.addressHi : ORGANIZATION_INFO.address}
              </p>
              <div className="mt-4 space-y-1.5 text-sm">
                <p className="font-mono text-xs text-white/90">
                  {ORGANIZATION_INFO.phones.slice(0, 2).join(' · ')}
                </p>
                <p>
                  <a
                    href={`mailto:${ORGANIZATION_INFO.email}`}
                    className="hover:text-white underline decoration-white/30"
                  >
                    {ORGANIZATION_INFO.email}
                  </a>
                </p>
                <p className="text-xs text-white/70 pt-2">
                  {lang === 'hi' ? 'फेसबुक · इंस्टाग्राम · एक्स:' : 'Facebook · Instagram · X:'}{' '}
                  <a
                    href={ORGANIZATION_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-medium hover:text-[#FFB300] underline decoration-white/30"
                  >
                    {ORGANIZATION_INFO.socialHandle}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 -mb-4 rounded-xl bg-white/[0.06] border border-white/15 px-5 py-4 sm:px-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#FFB300]">
                {isHi ? 'हमसे जुड़ें · आधिकारिक सोशल मीडिया' : 'Connect With Us · Official Social Media'}
              </p>
              <p className="mt-0.5 text-xs text-white/75">
                {isHi
                  ? 'मणिनागेंद्र सिंह फाउंडेशन के ताज़ा कार्यक्रमों और अपडेट्स से जुड़ें'
                  : 'Follow Mani Nagendra Singh Foundation updates across Facebook, Instagram, WhatsApp & X'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {footerSocialButtons.map((btn) => (
                <a
                  key={btn.id}
                  href={btn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.08] border border-white/15 text-xs font-semibold text-white transition-colors ${btn.borderHover}`}
                >
                  <SocialChannelIcon id={btn.id} variant="dark" />
                  <span>{btn.label}</span>
                  <span className="hidden sm:inline text-white/55 font-normal">
                    · MANINAGENDRA SINGH FOUNDATION
                  </span>
                </a>
              ))}
            </div>
          </div>

          <VisitorCounter lang={lang} />

          <FooterLiveClock lang={lang} />

          <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
            <p>
              {lang === 'hi'
                ? `© ${new Date().getFullYear()} ${ORGANIZATION_INFO.nameHi}। सर्वाधिकार सुरक्षित।`
                : `© ${new Date().getFullYear()} ${ORGANIZATION_INFO.nameEn}. All rights reserved.`}
            </p>
            <p className="text-white/80 font-medium">
              {lang === 'hi' ? 'डिज़ाइन: तुलसी गोस्वामी' : 'Designed by Tulsi Goswami'}{' '}
              <span aria-hidden="true" className="text-white/45">·</span>{' '}
              <a
                href="tel:+918359807175"
                className="font-mono hover:text-[#FFB300] transition-colors underline decoration-white/30"
              >
                8359807175
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span>{ORGANIZATION_INFO.domain}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <button
                type="button"
                onClick={onOpenAdminModal}
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#FFB300] underline decoration-white/30 transition-colors cursor-pointer"
              >
                <Lock className="w-3 h-3" aria-hidden="true" />
                <span>{isHi ? 'कार्यालय एडमिन पोर्टल' : 'Office Admin Portal'}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
  );
}

export function ContactAndFooter({
  lang,
  prefilledEventNote,
  onOpenAdminModal,
}: ContactAndFooterProps) {
  return (
    <>
      <ContactSection lang={lang} prefilledEventNote={prefilledEventNote} />
      <SiteFooter lang={lang} onOpenAdminModal={onOpenAdminModal} />
    </>
  );
}
