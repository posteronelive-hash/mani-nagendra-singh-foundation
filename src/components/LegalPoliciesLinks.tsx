import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ShieldCheck, X } from 'lucide-react';
import { ORGANIZATION_INFO } from '../data/foundationData';

type PolicyKey = 'privacy' | 'terms' | 'refund';

interface LegalPoliciesLinksProps {
  lang: 'en' | 'hi';
}

const POLICIES: Record<
  PolicyKey,
  {
    labelHi: string;
    labelEn: string;
    titleHi: string;
    titleEn: string;
    bodyHi: string[];
    bodyEn: string[];
  }
> = {
  privacy: {
    labelHi: 'गोपनीयता नीति',
    labelEn: 'Privacy Policy',
    titleHi: 'गोपनीयता नीति (Privacy Policy)',
    titleEn: 'Privacy Policy',
    bodyHi: [
      `${ORGANIZATION_INFO.nameHi} आपकी व्यक्तिगत जानकारी की सुरक्षा के लिए प्रतिबद्ध है।`,
      'वेबसाइट पर स्वयंसेवक (Volunteer), रक्तदान पंजीकरण, या संपर्क फ़ॉर्म के माध्यम से दी गई जानकारी (नाम, मोबाइल नंबर, ईमेल, शहर आदि) केवल कार्यक्रम समन्वय, 80G दान रसीद एवं आधिकारिक संवाद के लिए उपयोग की जाती है।',
      'हम आपकी व्यक्तिगत जानकारी किसी भी बाहरी संस्था या व्यावसायिक उद्देश्य के लिए साझा या विक्रय नहीं करते।',
      `किसी भी जानकारी में सुधार या हटवाने के लिए आप हमसे आधिकारिक ईमेल ${ORGANIZATION_INFO.email} या फ़ोन नंबरों पर संपर्क कर सकते हैं।`,
    ],
    bodyEn: [
      `${ORGANIZATION_INFO.nameEn} is committed to protecting your personal information.`,
      'Information submitted through volunteer registration, blood donation forms, 80G receipt requests, or contact forms (name, phone number, email, city) is used strictly for event coordination, official receipts, and communication.',
      'We never sell, rent, or share your personal data with third parties for commercial purposes.',
      `To request corrections or removal of your details, please contact us at ${ORGANIZATION_INFO.email}.`,
    ],
  },
  terms: {
    labelHi: 'नियम एवं शर्तें',
    labelEn: 'Terms & Conditions',
    titleHi: 'नियम एवं शर्तें (Terms & Conditions)',
    titleEn: 'Terms & Conditions',
    bodyHi: [
      `यह वेबसाइट ${ORGANIZATION_INFO.nameHi} (गोटेगाँव, जिला नरसिंहपुर, म.प्र.) का आधिकारिक सूचना पोर्टल है।`,
      'इस वेबसाइट पर प्रकाशित सभी कार्यक्रम विवरण, फ़ोटो, खेल महोत्सव तिथियाँ एवं रिपोर्ट्स जनहित एवं सूचना के उद्देश्य से प्रस्तुत किए गए हैं।',
      'किसी भी कार्यक्रम के समय या स्थान में प्रशासनिक/स्थानीय परिस्थितियों के अनुसार परिवर्तन संभव है; कृपया अंतिम पुष्टि हेतु हमारे आधिकारिक सोशल मीडिया चैनल या कार्यालय से संपर्क रखें।',
      'वेबसाइट की सामग्री व फ़ोटो का बिना पूर्व अनुमति के व्यावसायिक दुरुपयोग वर्जित है।',
    ],
    bodyEn: [
      `This website is the official information portal of ${ORGANIZATION_INFO.nameEn} (Gotegaon, District Narsinghpur, Madhya Pradesh).`,
      'All event schedules, photos, sports festival listings, and archive records published here are provided for public awareness and transparency.',
      'Event timings and venues may change due to administrative or local conditions; please verify via our official social channels or office.',
      'Unauthorized commercial use or misrepresentation of Foundation photos and content is strictly prohibited.',
    ],
  },
  refund: {
    labelHi: 'दान रिफंड नीति',
    labelEn: 'Donation Refund Policy',
    titleHi: 'दान एवं रिफंड नीति (Donation Refund & Cancellation Policy)',
    titleEn: 'Donation Refund & Cancellation Policy',
    bodyHi: [
      `${ORGANIZATION_INFO.nameHi} एक 12A एवं 80G पंजीकृत गैर-लाभकारी संस्था है। सभी दान स्वेच्छा से जनकल्याणकारी कार्यों (शिक्षा, स्वास्थ्य, खेल, नर्मदा संरक्षण एवं समाज सेवा) हेतु किए जाते हैं।`,
      'सामान्यतः दान की गई राशि नॉन-रिफंडेबल होती है। किंतु यदि किसी तकनीकी त्रुटि या दोहरे भुगतान (Duplicate Transaction) के कारण अतिरिक्त राशि कट गई हो, तो आप लेनदेन की तिथि से 7 कार्यदिवसों के भीतर रसीद/UTR विवरण सहित हमारे आधिकारिक ईमेल पर आवेदन कर सकते हैं।',
      'सत्यापन के उपरांत स्वीकृत रिफंड उसी बैंक खाते में 7–14 कार्यदिवसों के भीतर वापस कर दिया जाएगा।',
      `संपर्क ईमेल: ${ORGANIZATION_INFO.email} · व्हाट्सएप डेस्क: +${ORGANIZATION_INFO.whatsappNumber}`,
    ],
    bodyEn: [
      `${ORGANIZATION_INFO.nameEn} is a 12A & 80G registered non-profit organization. All donations are made voluntarily to support Education, Healthcare, Sports, River Conservation, and Social Welfare initiatives.`,
      'Donations are generally non-refundable. However, in the event of a technical error or duplicate transaction, donors may submit a written request with transaction/UTR details within 7 working days of the payment date.',
      'Upon verification, approved refunds are processed back to the original payment source within 7–14 working days.',
      `Contact Email: ${ORGANIZATION_INFO.email} · WhatsApp Desk: +${ORGANIZATION_INFO.whatsappNumber}`,
    ],
  },
};

export function LegalPoliciesLinks({ lang }: LegalPoliciesLinksProps) {
  const isHi = lang === 'hi';
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  const activeData = activePolicy ? POLICIES[activePolicy] : null;

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
        {(['privacy', 'terms', 'refund'] as PolicyKey[]).map((key, idx) => (
          <span key={key} className="inline-flex items-center gap-3">
            {idx > 0 && (
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
            )}
            <button
              type="button"
              onClick={() => setActivePolicy(key)}
              className="text-white/75 hover:text-[#FFB300] underline decoration-white/25 hover:decoration-[#FFB300] transition-colors cursor-pointer"
            >
              {isHi ? POLICIES[key].labelHi : POLICIES[key].labelEn}
            </button>
          </span>
        ))}
      </div>

      {activeData &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isHi ? activeData.titleHi : activeData.titleEn}
            className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActivePolicy(null)}
          >
            <div
              className="w-full max-w-lg rounded-2xl bg-white border border-stone-200 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#1A237E] text-white">
                <div className="flex items-center gap-2 min-w-0">
                  <ShieldCheck className="w-5 h-5 text-[#FFB300] shrink-0" aria-hidden="true" />
                  <h3 className={`text-sm sm:text-base font-bold truncate ${isHi ? 'font-devanagari' : ''}`}>
                    {isHi ? activeData.titleHi : activeData.titleEn}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  aria-label={isHi ? 'बंद करें' : 'Close'}
                  className="w-8 h-8 rounded-md bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className={`p-5 sm:p-6 space-y-3 text-sm text-stone-700 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {(isHi ? activeData.bodyHi : activeData.bodyEn).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <div className="pt-3 border-t border-stone-200 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActivePolicy(null)}
                    className="px-4 py-2 rounded-lg bg-[#1A237E] text-white text-xs font-bold hover:bg-[#212D94] cursor-pointer transition-colors"
                  >
                    {isHi ? 'ठीक है' : 'Close'}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
