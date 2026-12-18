import { useState } from 'react';
import { Download, ShieldCheck } from 'lucide-react';
import { FOUNDATION_LOGO, ORGANIZATION_INFO } from '../data/foundationData';

export interface VolunteerRegistrationRecord {
  volunteerId: string;
  fullName: string;
  mobile: string;
  district: string;
  wardAddress: string;
  eventChoiceHi: string;
  eventChoiceEn: string;
  dutyRoleHi: string;
  dutyRoleEn: string;
  interestNote: string;
  issuedDateHi: string;
  issuedDateEn: string;
}

interface VolunteerDigitalCardProps {
  record: VolunteerRegistrationRecord;
  lang: 'en' | 'hi';
}

export function VolunteerDigitalCard({ record, lang }: VolunteerDigitalCardProps) {
  const isHi = lang === 'hi';
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1120;
      canvas.height = 680;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clean ivory base card
      ctx.fillStyle = '#FFFDF9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Outer border
      ctx.strokeStyle = '#1A237E';
      ctx.lineWidth = 10;
      ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);

      // Top Deep Indigo Header Band
      ctx.fillStyle = '#1A237E';
      ctx.fillRect(23, 23, canvas.width - 46, 150);

      // Saffron-gold accent stripe below header
      ctx.fillStyle = '#E65100';
      ctx.fillRect(23, 173, canvas.width - 46, 10);

      // Load crest logo safely (same-origin local asset)
      const loadLogo = () =>
        new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = FOUNDATION_LOGO;
        });

      const logoImg = await loadLogo();
      if (logoImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(105, 98, 46, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.clip();
        ctx.drawImage(logoImg, 59, 52, 92, 92);
        ctx.restore();
      }

      // Header text
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'left';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText(
        isHi ? 'मणिनागेंद्र सिंह फाउंडेशन' : 'MANI NAGENDRA SINGH FOUNDATION',
        175,
        82
      );

      ctx.fillStyle = '#FFB300';
      ctx.font = 'bold 21px sans-serif';
      ctx.fillText(
        isHi
          ? 'आधिकारिक डिजिटल स्वयंसेवक एवं प्राथमिकता कार्ड'
          : 'OFFICIAL DIGITAL VOLUNTEER & PRIORITY ACCESS CARD',
        175,
        120
      );

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '16px sans-serif';
      ctx.fillText(
        isHi
          ? `गोटेगांव, जिला नरसिंहपुर (म.प्र.) · पंजीकरण: ${ORGANIZATION_INFO.registrationNo}`
          : `Gotegaon, Dist. Narsinghpur (M.P.) · Reg.: ${ORGANIZATION_INFO.registrationNo}`,
        175,
        150
      );

      // Priority Ribbon Box on right side of header
      ctx.fillStyle = '#E65100';
      ctx.fillRect(canvas.width - 300, 48, 250, 46);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 17px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(record.volunteerId, canvas.width - 175, 77);

      // Card Body
      ctx.textAlign = 'left';
      ctx.fillStyle = '#57534E';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(isHi ? 'स्वयंसेवक का नाम' : 'VOLUNTEER NAME', 56, 236);

      ctx.fillStyle = '#1A237E';
      ctx.font = 'bold 38px sans-serif';
      ctx.fillText(record.fullName, 56, 282);

      // Divider
      ctx.strokeStyle = '#E7E5E4';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(56, 306);
      ctx.lineTo(canvas.width - 56, 306);
      ctx.stroke();

      // 2-column metadata grid
      const leftX = 56;
      const rightX = 580;

      ctx.fillStyle = '#78716C';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(isHi ? 'मोबाइल / व्हाट्सएप' : 'MOBILE / WHATSAPP', leftX, 344);
      ctx.fillText(isHi ? 'जिला एवं पता' : 'DISTRICT & ADDRESS', rightX, 344);

      ctx.fillStyle = '#18181B';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(record.mobile, leftX, 378);

      const addrText = `${record.district} · ${record.wardAddress}`;
      ctx.font = '20px sans-serif';
      ctx.fillText(addrText.slice(0, 42), rightX, 378);

      ctx.fillStyle = '#78716C';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(isHi ? 'आगामी कार्यक्रम ड्यूटी' : 'UPCOMING EVENT ASSIGNMENT', leftX, 434);
      ctx.fillText(isHi ? 'इच्छित सेवा दायित्व' : 'PREFERRED DUTY ROLE', rightX, 434);

      ctx.fillStyle = '#BF360C';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText((isHi ? record.eventChoiceHi : record.eventChoiceEn).slice(0, 42), leftX, 468);

      ctx.fillStyle = '#1A237E';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText((isHi ? record.dutyRoleHi : record.dutyRoleEn).slice(0, 42), rightX, 468);

      // Priority Benefit Footer Banner
      ctx.fillStyle = '#ECFDF5';
      ctx.fillRect(46, 512, canvas.width - 92, 82);
      ctx.strokeStyle = '#2E7D32';
      ctx.lineWidth = 2;
      ctx.strokeRect(46, 512, canvas.width - 92, 82);

      ctx.fillStyle = '#1B5E20';
      ctx.font = 'bold 19px sans-serif';
      ctx.fillText(
        isHi
          ? 'विशेष लाभ: फाउंडेशन के सभी कार्यक्रमों में यह डिजिटल कार्ड दिखाने पर प्राथमिकता दी जाएगी।'
          : 'PRIORITY BENEFIT: Presenting this Digital Card grants priority access & duty preference at all Foundation events.',
        66,
        548
      );
      ctx.fillStyle = '#2E7D32';
      ctx.font = '16px sans-serif';
      ctx.fillText(
        isHi
          ? `जारी तिथि: ${record.issuedDateHi} · आगामी कार्यक्रमों की ड्यूटी सूचना व्हाट्सएप के माध्यम से दी जाएगी।`
          : `Issued: ${record.issuedDateEn} · Event duty schedule will be coordinated via official WhatsApp desk.`,
        66,
        578
      );

      // Bottom Signature Row
      ctx.fillStyle = '#57534E';
      ctx.font = '15px sans-serif';
      ctx.fillText(ORGANIZATION_INFO.domain, 56, 634);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#1A237E';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(
        isHi ? 'आधिकारिक स्वयंसेवक प्रकोष्ठ · गोटेगांव' : 'Official Volunteer Desk · Gotegaon',
        canvas.width - 56,
        634
      );

      const link = document.createElement('a');
      link.download = `MNSF_Volunteer_Card_${record.volunteerId}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Live Visual Preview of Digital Volunteer Priority Card */}
      <div className="rounded-xl overflow-hidden border-2 border-[#1A237E] bg-[#FFFDF9] text-left shadow-md">
        <div className="bg-[#1A237E] px-4 sm:px-5 py-3.5 border-b-4 border-[#E65100] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={FOUNDATION_LOGO}
              alt={
                isHi
                  ? 'मणिनागेंद्र सिंह फाउंडेशन प्रतीक चिह्न'
                  : 'Mani Nagendra Singh Foundation Crest'
              }
              className="w-10 h-10 rounded-full object-contain bg-white p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <p
                className={`text-xs sm:text-sm font-extrabold text-white truncate ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {isHi ? ORGANIZATION_INFO.nameHi : ORGANIZATION_INFO.nameEn}
              </p>
              <p className="text-[11px] font-bold text-[#FFB300] truncate">
                {isHi
                  ? 'डिजिटल स्वयंसेवक एवं प्राथमिकता कार्ड'
                  : 'Digital Volunteer & Priority Access Card'}
              </p>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded bg-[#E65100] text-white font-mono text-[11px] font-bold shrink-0 tabular-nums">
            {record.volunteerId}
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-stone-200">
            <div>
              <p className="text-[11px] font-semibold text-stone-500">
                {isHi ? 'स्वयंसेवक का नाम' : 'Volunteer Name'}
              </p>
              <p
                className={`text-lg sm:text-xl font-extrabold text-[#1A237E] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {record.fullName}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-[11px] font-semibold text-stone-500">
                {isHi ? 'जारी तिथि' : 'Issued On'}
              </p>
              <p className="text-xs font-mono font-semibold text-stone-700 tabular-nums">
                {isHi ? record.issuedDateHi : record.issuedDateEn}
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-stone-500 font-medium">
                {isHi ? 'मोबाइल / व्हाट्सएप' : 'Mobile / WhatsApp'}
              </dt>
              <dd className="mt-0.5 font-mono font-bold text-stone-900 tabular-nums">
                {record.mobile}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500 font-medium">
                {isHi ? 'जिला एवं पता' : 'District & Address'}
              </dt>
              <dd className="mt-0.5 font-semibold text-stone-900">
                {record.district} · {record.wardAddress}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500 font-medium">
                {isHi ? 'आगामी कार्यक्रम' : 'Upcoming Event'}
              </dt>
              <dd className="mt-0.5 font-bold text-[#BF360C]">
                {isHi ? record.eventChoiceHi : record.eventChoiceEn}
              </dd>
            </div>
            <div>
              <dt className="text-stone-500 font-medium">
                {isHi ? 'सेवा / ड्यूटी दायित्व' : 'Duty Role'}
              </dt>
              <dd className="mt-0.5 font-bold text-[#1A237E]">
                {isHi ? record.dutyRoleHi : record.dutyRoleEn}
              </dd>
            </div>
          </dl>

          <div className="rounded-lg bg-[#ECFDF5] border border-[#2E7D32]/30 p-3 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-[#1B5E20] font-semibold leading-relaxed">
              {isHi
                ? 'फाउंडेशन के सभी कार्यक्रमों में यह डिजिटल कार्ड दिखाने वाले स्वयंसेवक को प्रवेश, बैठक एवं सेवा ड्यूटी में विशेष प्राथमिकता दी जाएगी।'
                : 'Presenting this Digital Card grants priority access, seating, duty preference, and recognition across all Foundation events.'}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleDownloadPng}
        disabled={downloading}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1A237E] hover:bg-[#111859] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>
          {downloading
            ? isHi
              ? 'डिजिटल कार्ड तैयार हो रहा है...'
              : 'Generating Digital Card...'
            : isHi
              ? 'डिजिटल स्वयंसेवक कार्ड डाउनलोड करें'
              : 'Download Digital Volunteer Card'}
        </span>
      </button>
    </div>
  );
}
