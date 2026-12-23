import { type FormEvent, useEffect, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Droplets,
  MapPin,
  Share2,
  UserPlus,
  X,
} from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { ORGANIZATION_INFO } from '../data/foundationData';
import { db } from '../firebase';

interface BloodDonationModalProps {
  isOpen: boolean;
  lang: 'en' | 'hi';
  onClose: () => void;
}

interface BloodDonorRecord {
  registrationId: string;
  fullName: string;
  mobile: string;
  bloodGroup: string;
  age: string;
  district: string;
  wardAddress: string;
  timeSlot: string;
  wantsPhysio: boolean;
  note: string;
  issuedDate: string;
}

const BLOOD_GROUPS = [
  'A+',
  'A-',
  'B+',
  'B-',
  'O+',
  'O-',
  'AB+',
  'AB-',
  'पता नहीं (Unknown)',
] as const;

const TIME_SLOTS_HI = [
  'सुबह 10:00 – 11:30 बजे',
  '11:30 – दोपहर 01:00 बजे',
  'दोपहर 01:00 – 03:00 बजे',
  'कोई भी समय',
] as const;

const TIME_SLOTS_EN = [
  '10:00 – 11:30 AM',
  '11:30 AM – 01:00 PM',
  '01:00 – 03:00 PM',
  'Any Time',
] as const;

const STORAGE_KEY = 'mnsf_blood_donor_reg_2026_v1';

export function BloodDonationModal({ isOpen, lang, onClose }: BloodDonationModalProps) {
  const isHi = lang === 'hi';

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [bloodGroup, setBloodGroup] = useState<string>('O+');
  const [age, setAge] = useState('');
  const [district, setDistrict] = useState(isHi ? 'गोटेगांव, नरसिंहपुर' : 'Gotegaon, Narsinghpur');
  const [wardAddress, setWardAddress] = useState('');
  const [timeSlot, setTimeSlot] = useState<string>(isHi ? TIME_SLOTS_HI[0] : TIME_SLOTS_EN[0]);
  const [wantsPhysio, setWantsPhysio] = useState(false);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [savedRecord, setSavedRecord] = useState<BloodDonorRecord | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BloodDonorRecord) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setTimeSlot(isHi ? TIME_SLOTS_HI[0] : TIME_SLOTS_EN[0]);
  }, [isHi]);

  if (!isOpen) return null;

  const handleResetForNew = () => {
    setSavedRecord(null);
    setFullName('');
    setMobile('');
    setAge('');
    setWardAddress('');
    setNote('');
    setWantsPhysio(false);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim().slice(0, 120);
    const cleanMobile = mobile.trim().slice(0, 20);
    const cleanDistrict = district.trim().slice(0, 80);
    const cleanAddress = wardAddress.trim().slice(0, 240);
    const cleanAge = age.trim();
    const parsedAge = Number(cleanAge);

    if (cleanName.length < 2) {
      setError(isHi ? 'कृपया अपना पूरा नाम दर्ज करें।' : 'Please enter your full name.');
      return;
    }
    if (cleanMobile.length < 8) {
      setError(
        isHi ? 'कृपया सही मोबाइल नंबर (कम से कम 8 अंक) दर्ज करें।' : 'Please enter a valid mobile number (8+ digits).'
      );
      return;
    }
    if (!cleanAge || Number.isNaN(parsedAge) || parsedAge < 18 || parsedAge > 65) {
      setError(
        isHi
          ? 'रक्तदान हेतु आयु 18 से 65 वर्ष के बीच होनी चाहिए।'
          : 'Age for blood donation should be between 18 and 65 years.'
      );
      return;
    }
    if (cleanDistrict.length < 2 || cleanAddress.length < 2) {
      setError(
        isHi ? 'कृपया शहर/जिला और पूरा पता/वार्ड दर्ज करें।' : 'Please enter your City/District and Address.'
      );
      return;
    }

    setError('');
    setIsSubmitting(true);

    const registrationId = `MNSF-BLD-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
    const now = new Date();
    const record: BloodDonorRecord = {
      registrationId,
      fullName: cleanName,
      mobile: cleanMobile,
      bloodGroup,
      age: String(parsedAge),
      district: cleanDistrict,
      wardAddress: cleanAddress,
      timeSlot,
      wantsPhysio,
      note: note.trim().slice(0, 240),
      issuedDate: now.toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    const interestSummary = [
      `Blood Group: ${record.bloodGroup}`,
      `Age: ${record.age}`,
      `Slot: ${record.timeSlot}`,
      `Physio Camp: ${record.wantsPhysio ? 'Yes' : 'No'}`,
      record.note ? `Note: ${record.note}` : '',
    ]
      .filter(Boolean)
      .join(' | ')
      .slice(0, 500);

    try {
      await setDoc(doc(db, 'volunteerRegistrations', registrationId), {
        volunteerId: registrationId,
        fullName: record.fullName,
        mobile: record.mobile,
        district: record.district,
        wardAddress: record.wardAddress,
        eventChoice: 'Blood Donation Camp — 28 Dec 2026 (Monu Bhaiya Janm Jayanti)',
        dutyRole: `Blood Donor (${record.bloodGroup})`.slice(0, 140),
        interestNote: interestSummary,
        status: 'new',
        createdAt: serverTimestamp(),
      });

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Ignore storage restrictions
      }
      setSavedRecord(record);
    } catch (err) {
      console.error('Blood donation registration failed:', err);
      setError(
        isHi
          ? 'पंजीकरण सेव करने में समस्या आई। कृपया पुनः प्रयास करें या WhatsApp (+91 9425467999) पर विवरण भेजें।'
          : 'Could not save registration. Please retry or send details on WhatsApp (+91 9425467999).'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppConfirmUrl = (rec: BloodDonorRecord) => {
    const lines = [
      '🙏 मोनू भैया जन्मजयंती — रक्तदान शिविर पंजीकरण 🙏',
      `पंजीकरण क्रमांक: ${rec.registrationId}`,
      `नाम: ${rec.fullName}`,
      `मोबाइल: ${rec.mobile}`,
      `रक्त समूह (Blood Group): ${rec.bloodGroup}`,
      `आयु: ${rec.age} वर्ष`,
      `जिला/शहर: ${rec.district}`,
      `पता: ${rec.wardAddress}`,
      `पसंदीदा समय: ${rec.timeSlot}`,
      `निःशुल्क फिजियोथेरेपी परामर्श: ${rec.wantsPhysio ? 'हाँ' : 'नहीं'}`,
      rec.note ? `नोट: ${rec.note}` : '',
      '',
      'दिनांक: 28 दिसंबर 2026 (सोमवार) · प्रातः 10:00 बजे',
      'स्थान: शासकीय सामुदायिक स्वास्थ्य केंद्र, गोटेगांव',
    ].filter(Boolean);
    return `https://wa.me/${ORGANIZATION_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blood-donation-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border-2 border-[#B91C1C]/35 w-full max-w-lg max-h-[92vh] overflow-y-auto shadow-2xl text-stone-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#E65100] text-white px-5 py-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#FFE082]">
              <Droplets className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isHi
                  ? 'मोनू भैया जन्मजयंती सेवा सप्ताह · 28 दिसंबर 2026'
                  : 'Monu Bhaiya Janm Jayanti Sewa Saptah · 28 Dec 2026'}
              </span>
            </p>
            <h3
              id="blood-donation-modal-title"
              className={`mt-1 text-lg sm:text-xl font-extrabold leading-snug ${
                isHi ? 'font-devanagari' : ''
              }`}
            >
              {savedRecord
                ? isHi
                  ? 'रक्तदान पंजीकरण सफल हुआ!'
                  : 'Registration Confirmed!'
                : isHi
                  ? 'रक्तदान शिविर — पंजीकरण फ़ॉर्म'
                  : 'Blood Donation Camp — Registration'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isHi ? 'रजिस्ट्रेशन विंडो बंद करें' : 'Close registration window'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Event Info Bar */}
        <div className="px-5 py-2.5 bg-[#FEF2F2] border-b border-[#DC2626]/20 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#991B1B]">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {isHi ? '28 दिसंबर 2026 (सोमवार)' : '28 Dec 2026 (Monday)'}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {isHi ? 'प्रातः 10:00 बजे से' : '10:00 AM onwards'}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {isHi ? 'शासकीय अस्पताल, गोटेगांव' : 'Govt. Hospital, Gotegaon'}
          </span>
        </div>

        <div className="p-5 sm:p-6">
          {savedRecord ? (
            /* CONFIRMATION / DIGITAL DONOR PASS */
            <div className="space-y-4">
              <div className="rounded-xl bg-[#F0FDF4] border border-[#2E7D32]/35 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#2E7D32] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0 text-sm text-[#14532D]">
                  <p className="font-bold">
                    {isHi
                      ? `धन्यवाद ${savedRecord.fullName} जी! आपका रक्तदान पंजीकरण दर्ज हो गया है।`
                      : `Thank you ${savedRecord.fullName}! Your blood donation registration is saved.`}
                  </p>
                  <p className="mt-1 text-xs text-[#166534]">
                    {isHi
                      ? 'आपका एक यूनिट खून किसी की जिंदगी बचा सकता है। कृपया शिविर दिवस पर समय से पधारें।'
                      : 'One unit of blood can save a life. Please arrive on time at the camp venue.'}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border-2 border-[#B91C1C]/30 bg-gradient-to-br from-[#FFFBEB] via-white to-[#FEF2F2] p-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-stone-200">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                      {isHi ? 'डिजिटल रक्तदाता पास' : 'Digital Donor Pass'}
                    </p>
                    <p className="font-mono text-sm font-extrabold text-[#1A237E]">
                      {savedRecord.registrationId}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#B91C1C] text-white text-sm font-extrabold">
                    <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                    {savedRecord.bloodGroup}
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                  <div>
                    <dt className="text-stone-500 text-xs">{isHi ? 'नाम' : 'Name'}</dt>
                    <dd className="font-bold text-stone-900">{savedRecord.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-500 text-xs">{isHi ? 'मोबाइल नंबर' : 'Mobile'}</dt>
                    <dd className="font-mono font-bold text-stone-900">{savedRecord.mobile}</dd>
                  </div>
                  <div>
                    <dt className="text-stone-500 text-xs">{isHi ? 'आयु' : 'Age'}</dt>
                    <dd className="font-semibold text-stone-800">
                      {isHi ? `${savedRecord.age} वर्ष` : `${savedRecord.age} yrs`}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-stone-500 text-xs">{isHi ? 'पसंदीदा समय' : 'Time Slot'}</dt>
                    <dd className="font-semibold text-stone-800">{savedRecord.timeSlot}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-stone-500 text-xs">{isHi ? 'पता' : 'Address'}</dt>
                    <dd className="font-semibold text-stone-800">
                      {savedRecord.wardAddress}, {savedRecord.district}
                    </dd>
                  </div>
                  {savedRecord.wantsPhysio && (
                    <div className="sm:col-span-2">
                      <dd className="inline-flex items-center px-2.5 py-1 rounded bg-[#EEF2FF] text-[#1A237E] text-xs font-bold">
                        {isHi
                          ? '✓ निःशुल्क फिजियोथेरेपी परामर्श भी शामिल'
                          : '✓ Free Physiotherapy Consultation requested'}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={buildWhatsAppConfirmUrl(savedRecord)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isHi ? 'WhatsApp पर पास भेजें' : 'Send Pass on WhatsApp'}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleResetForNew}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#1A237E] bg-stone-100 hover:bg-stone-200 rounded-lg cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'अन्य व्यक्ति जोड़ें' : 'Register Another'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2 text-xs font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
              >
                {isHi ? 'बंद करें' : 'Close'}
              </button>
            </div>
          ) : (
            /* REGISTRATION FORM */
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {isHi
                  ? 'रक्तदान महादान है! कृपया नीचे अपना विवरण भरकर पूर्व-पंजीकरण करें। (आयु: 18–65 वर्ष)'
                  : 'Blood donation saves lives! Pre-register below for the 28 December camp. (Eligible age: 18–65 years)'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="bld-full-name"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    {isHi ? 'पूरा नाम *' : 'Full Name *'}
                  </label>
                  <input
                    id="bld-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={isHi ? 'उदा. राहुल पटेल' : 'e.g. Rahul Patel'}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bld-mobile"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    {isHi ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="bld-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder={isHi ? '10 अंकों का मोबाइल नंबर' : '10-digit mobile number'}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bld-age"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    {isHi ? 'आयु (वर्ष) *' : 'Age (Years) *'}
                  </label>
                  <input
                    id="bld-age"
                    type="number"
                    min={18}
                    max={65}
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder={isHi ? '18 से 65' : '18 to 65'}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bld-group"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    {isHi ? 'रक्त समूह (Blood Group) *' : 'Blood Group *'}
                  </label>
                  <select
                    id="bld-group"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                  >
                    {BLOOD_GROUPS.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bld-slot"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    {isHi ? 'पसंदीदा समय' : 'Preferred Time Slot'}
                  </label>
                  <select
                    id="bld-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                  >
                    {(isHi ? TIME_SLOTS_HI : TIME_SLOTS_EN).map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bld-district"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    {isHi ? 'शहर / जिला *' : 'City / District *'}
                  </label>
                  <input
                    id="bld-district"
                    type="text"
                    required
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder={isHi ? 'गोटेगांव, नरसिंहपुर' : 'Gotegaon, Narsinghpur'}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bld-address"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    {isHi ? 'वार्ड / गाँव / पता *' : 'Ward / Village / Address *'}
                  </label>
                  <input
                    id="bld-address"
                    type="text"
                    required
                    value={wardAddress}
                    onChange={(e) => setWardAddress(e.target.value)}
                    placeholder={isHi ? 'वार्ड क्र. या मोहल्ला' : 'Ward or locality'}
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-start gap-2.5 p-3 rounded-lg bg-[#EEF2FF]/70 border border-[#1A237E]/15 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wantsPhysio}
                      onChange={(e) => setWantsPhysio(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#1A237E]"
                    />
                    <span className="text-xs font-semibold text-[#1A237E]">
                      {isHi
                        ? 'मैं निःशुल्क फिजियोथेरेपी परामर्श शिविर (ओम फिजियोथेरेपी क्लिनिक) का भी लाभ लेना चाहता/चाहती हूँ।'
                        : 'I would also like to consult the Free Physiotherapy Camp (Om Physiotherapy Clinic).'}
                    </span>
                  </label>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="bld-note"
                    className="block text-xs font-bold text-stone-700 mb-1"
                  >
                    {isHi ? 'अतिरिक्त संदेश / नोट (वैकल्पिक)' : 'Additional Note (Optional)'}
                  </label>
                  <input
                    id="bld-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      isHi
                        ? 'जैसे: पहली बार रक्तदान कर रहा हूँ / दोस्तों के साथ आ रहा हूँ'
                        : 'e.g. First-time donor / Coming with friends'
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B91C1C]"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] border border-[#DC2626]/30 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#B91C1C] hover:bg-[#991B1B] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                >
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isSubmitting
                      ? isHi
                        ? 'पंजीकरण हो रहा है...'
                        : 'Registering...'
                      : isHi
                        ? 'रक्तदान हेतु रजिस्ट्रेशन सबमिट करें'
                        : 'Submit Blood Donor Registration'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-3 text-sm font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg cursor-pointer"
                >
                  {isHi ? 'रद्द करें' : 'Cancel'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
