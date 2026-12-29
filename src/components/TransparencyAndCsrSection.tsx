import { Building2, FileCheck2, FileText, Handshake, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { ORGANIZATION_INFO } from '../data/foundationData';

interface TransparencyAndCsrSectionProps {
  lang: 'en' | 'hi';
}

export function TransparencyAndCsrSection({ lang }: TransparencyAndCsrSectionProps) {
  const isHi = lang === 'hi';

  const complianceItems = [
    {
      labelHi: 'संस्था पंजीकरण संख्या',
      labelEn: 'Society Registration No.',
      value: ORGANIZATION_INFO.registrationNo,
    },
    {
      labelHi: 'नीति आयोग (NGO Darpan) आईडी',
      labelEn: 'NITI Aayog (NGO Darpan) ID',
      value: ORGANIZATION_INFO.nitiAayogId,
    },
    {
      labelHi: 'कर छूट स्थिति',
      labelEn: 'Tax Exemption Status',
      value: isHi ? '12A एवं 80G पंजीकृत' : ORGANIZATION_INFO.taxStatus,
    },
    {
      labelHi: 'स्थापना वर्ष',
      labelEn: 'Established',
      value: ORGANIZATION_INFO.established,
    },
  ];

  const reportSlots = [
    {
      titleHi: '12A एवं 80G प्रमाण-पत्र',
      titleEn: '12A & 80G Certificates',
      descHi: 'आयकर छूट प्रमाण-पत्र (अनुरोध पर ईमेल/व्हाट्सएप द्वारा उपलब्ध)',
      descEn: 'Income tax exemption certificates (available via email/WhatsApp upon request)',
    },
    {
      titleHi: 'वार्षिक रिपोर्ट एवं ऑडिट विवरण',
      titleEn: 'Annual Reports & Audited Accounts',
      descHi: 'FY 2023–24, 2024–25 एवं 2025–26 के वार्षिक कार्य एवं वित्तीय विवरण शीघ्र PDF रूप में अपलोड किए जाएंगे।',
      descEn: 'Annual activity and audited financial reports for FY 2023–24, 2024–25, and 2025–26 will be published as PDFs shortly.',
    },
  ];

  const waHref = `https://wa.me/${ORGANIZATION_INFO.whatsappNumber}?text=${encodeURIComponent(
    isHi
      ? 'नमस्ते जी, मैं मणिनागेंद्र सिंह फाउंडेशन के साथ CSR साझेदारी / वार्षिक रिपोर्ट के विषय में जानकारी चाहता/चाहती हूँ।'
      : 'Hello, I would like to inquire about CSR partnership / Annual Reports with Mani Nagendra Singh Foundation.'
  )}`;

  return (
    <section
      id="transparency-csr"
      className="py-12 lg:py-16 bg-gradient-to-b from-white via-[#FAFAFA] to-blue-50/40 border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Governance, Transparency & Annual Reports */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'वित्तीय पारदर्शिता एवं अभिलेख' : 'Governance & Transparency'}</span>
              </div>
              <h2 className={`text-xl sm:text-2xl font-extrabold text-[#1A237E] ${isHi ? 'font-devanagari' : ''}`}>
                {isHi ? 'आधिकारिक पंजीकरण एवं वार्षिक रिपोर्ट' : 'Official Compliance & Annual Reports'}
              </h2>
              <p className={`text-sm text-stone-600 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {isHi
                  ? 'मणिनागेंद्र सिंह फाउंडेशन पूर्ण पारदर्शिता एवं जन-जवाबदेही के साथ कार्य करने के लिए प्रतिबद्ध है।'
                  : 'Mani Nagendra Singh Foundation is committed to full statutory compliance, transparency, and public accountability.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {complianceItems.map((item) => (
                  <div
                    key={item.labelEn}
                    className="rounded-xl border border-stone-200 bg-[#FAFAFA] px-3.5 py-2.5"
                  >
                    <p className={`text-[11px] font-semibold text-stone-500 ${isHi ? 'font-devanagari' : ''}`}>
                      {isHi ? item.labelHi : item.labelEn}
                    </p>
                    <p className="mt-0.5 text-sm font-bold font-mono text-[#1A237E] break-all">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-2">
                {reportSlots.map((slot) => (
                  <div
                    key={slot.titleEn}
                    className="flex items-start gap-3 rounded-xl border border-dashed border-stone-300 bg-stone-50/70 p-3.5"
                  >
                    <FileText className="w-5 h-5 text-[#1A237E] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className={`text-sm font-bold text-stone-900 ${isHi ? 'font-devanagari' : ''}`}>
                        {isHi ? slot.titleHi : slot.titleEn}
                      </p>
                      <p className={`text-xs text-stone-600 mt-0.5 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                        {isHi ? slot.descHi : slot.descEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-stone-500 pt-2 border-t border-stone-100">
              <FileCheck2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span className={isHi ? 'font-devanagari' : ''}>
                {isHi
                  ? 'ऑडिटेड रिपोर्ट या प्रमाण-पत्र की सत्यापित प्रति हेतु आधिकारिक ईमेल पर संपर्क करें।'
                  : 'For verified copies of certificates or audited statements, contact our official email.'}
              </span>
            </div>
          </div>

          {/* RIGHT: CSR Partnership & Corporate Giving */}
          <div className="rounded-2xl bg-gradient-to-br from-[#1A237E] via-[#212D94] to-[#0D47A1] text-white p-6 sm:p-7 shadow-md flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFB300]/20 border border-[#FFB300]/50 text-[#FFE082] text-xs font-bold">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'CSR साझेदारी · कॉर्पोरेट सहयोग' : 'CSR Partnership & Corporate Giving'}</span>
              </div>
              <h2 className={`text-xl sm:text-2xl font-extrabold text-white ${isHi ? 'font-devanagari' : ''}`}>
                {isHi
                  ? 'हमारे साथ जनकल्याण के कार्यों में सहभागी बनें'
                  : 'Partner With Us for Lasting Community Impact'}
              </h2>
              <p className={`text-sm text-white/85 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {isHi
                  ? 'हम कंपनियों, संस्थानों एवं कॉर्पोरेट समूहों को शिक्षा, स्वास्थ्य, खेल प्रतिभा विकास, नर्मदा नदी संरक्षण तथा सामाजिक उत्थान परियोजनाओं में CSR साझेदारी हेतु सादर आमंत्रित करते हैं।'
                  : 'We invite corporations, institutions, and philanthropic partners to collaborate under CSR initiatives across Education, Healthcare, Sports Development, River Conservation, and Social Welfare.'}
              </p>

              <ul className={`space-y-2 text-xs sm:text-sm text-white/90 ${isHi ? 'font-devanagari' : ''}`}>
                <li className="flex items-center gap-2">
                  <Handshake className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
                  <span>
                    {isHi ? 'शिक्षा एवं छात्रवृत्ति कार्यक्रम (सैनिक स्कूल एवं ग्रामीण विद्यालय)' : 'Education & Scholarships (Sainik School & Rural Schools)'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Handshake className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
                  <span>
                    {isHi ? 'निःशुल्क चिकित्सा, रक्तदान एवं फिजियोथैरेपी शिविर' : 'Free Medical, Blood Donation & Physiotherapy Camps'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Handshake className="w-4 h-4 text-[#FFB300] shrink-0" aria-hidden="true" />
                  <span>
                    {isHi ? 'नरसिंह खेल महोत्सव एवं ग्रामीण युवा खेल प्रोत्साहन' : 'Narsingh Khel Mahotsav & Rural Youth Sports'}
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-white/15">
              <a
                href={`mailto:${ORGANIZATION_INFO.email}?subject=${encodeURIComponent(
                  'CSR Partnership Inquiry - Mani Nagendra Singh Foundation'
                )}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFB300] hover:bg-[#FFA000] text-[#1A237E] text-xs sm:text-sm font-extrabold transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'CSR ईमेल भेजें' : 'Email for CSR'}</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'व्हाट्सएप पर संपर्क' : 'Connect on WhatsApp'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
