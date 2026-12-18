import { FOUNDATION_LOGO, ORGANIZATION_INFO } from '../data/foundationData';
import { MemorialTributeFrame } from './MemorialTributeFrame';

interface AboutSectionProps {
  lang: 'en' | 'hi';
}

export function AboutSection({ lang }: AboutSectionProps) {
  const credentials = [
    {
      label: lang === 'hi' ? 'स्थापना तिथि' : 'Date of Establishment',
      value: lang === 'hi' ? ORGANIZATION_INFO.establishedHi : ORGANIZATION_INFO.established,
    },
    {
      label: lang === 'hi' ? 'सोसाइटी पंजीकरण क्रमांक' : 'Society Registration No.',
      value: ORGANIZATION_INFO.registrationNo,
      mono: true,
    },
    {
      label: lang === 'hi' ? 'पंजीकरण अधिनियम' : 'Governing Statute',
      value: lang === 'hi' ? ORGANIZATION_INFO.establishedActHi : ORGANIZATION_INFO.establishedAct,
    },
    {
      label: lang === 'hi' ? 'नीति आयोग (एनजीओ दर्पण) आईडी' : 'NITI Aayog (NGO Darpan) ID',
      value: ORGANIZATION_INFO.nitiAayogId,
      mono: true,
    },
    {
      label: lang === 'hi' ? 'आयकर छूट प्रमाणन' : 'Income Tax Exemption',
      value: lang === 'hi' ? ORGANIZATION_INFO.taxStatusHi : ORGANIZATION_INFO.taxStatus,
    },
    {
      label: lang === 'hi' ? 'मुख्यालय' : 'Head Office',
      value: lang === 'hi' ? ORGANIZATION_INFO.addressHi : ORGANIZATION_INFO.address,
    },
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-[#F4F2EE] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Narrative Column (70% Editorial Measure) */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#E65100]">
              {lang === 'hi' ? '01. संस्था का परिचय एवं उद्देश्य' : '01. About Us & Vision'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] tracking-tight text-balance">
              {lang === 'hi'
                ? 'श्री मणिनागेंद्र सिंह पटेल ("मोनू भैया") के सेवा संकल्प को समर्पित'
                : 'Inspired by the Service Vision of Shri Mani Nagendra Singh Patel ("Monu Bhaiya")'}
            </h2>

            <div className="mt-6 space-y-5 text-base text-stone-700 leading-relaxed max-w-prose">
              <p>
                {lang === 'hi'
                  ? 'मणिनागेंद्र सिंह फाउंडेशन की स्थापना 25 मई 2023 को गोटेगांव (जिला नरसिंहपुर, मध्य प्रदेश) में समाज के प्रत्येक वर्ग के उत्थान, ग्रामीण युवाओं की प्रतिभा को अवसर देने, माँ नर्मदा एवं स्थानीय नदियों के संरक्षण तथा ग्रामीण मध्य प्रदेश में उच्च-स्तरीय शैक्षणिक अधोसंरचना निर्माण के संकल्प के साथ की गई।'
                  : 'Established on 25 May 2023 in Gotegaon, District Narsinghpur, Mani Nagendra Singh Foundation carries forward the compassionate vision and public-service legacy of Shri Mani Nagendra Singh Patel ("Monu Bhaiya"). Our mission is rooted in uplifting every section of society without distinction, nurturing rural youth talent, protecting sacred rivers like Maa Narmada and Singri, and establishing world-class educational institutions in rural Madhya Pradesh.'}
              </p>
              <p>
                {lang === 'hi'
                  ? '190 से अधिक समर्पित सदस्यों, चिकित्सकों, प्रशिक्षकों एवं जनभागीदारी के बल पर फाउंडेशन ने स्वास्थ्य, निःशुल्क प्रतियोगी परीक्षा कोचिंग, राज्य स्तरीय खेल प्रतियोगिताओं, जल पुनर्जीवन और आपदा राहत में अनुकरणीय परिणाम स्थापित किए हैं।'
                  : 'Powered by more than 190 dedicated foundation members, specialist medical collaborators, national sports mentors, and civic volunteers, the Foundation bridges the gap between rural potential and modern opportunity — from inaugurating a 10.5-acre Sainik School campus to rejuvenating 6 kilometers of the Singri River through transparent community stewardship.'}
              </p>
            </div>

            {/* Editorial Pull Quote — Clean Top & Bottom Hairline Rules */}
            <blockquote className="mt-8 py-6 border-y border-stone-300">
              <p
                className={`${
                  lang === 'hi' ? 'font-devanagari' : ''
                } text-lg sm:text-xl font-semibold text-[#1A237E] leading-relaxed`}
              >
                {lang === 'hi'
                  ? '“सेवा केवल सहायता नहीं, अपितु समाज के अंतिम व्यक्ति को आत्मनिर्भर, स्वस्थ और संस्कारित बनाने का सामूहिक संकल्प है।”'
                  : '“Service is not merely charity; it is a collective resolve to make the last person in society self-reliant, healthy, and rooted in values.”'}
              </p>
              <footer className="mt-2 text-sm text-stone-600">
                {lang === 'hi'
                  ? '— संकल्प वाक्य, मणिनागेंद्र सिंह फाउंडेशन, गोटेगांव'
                  : '— Guiding Charter, Mani Nagendra Singh Foundation, Gotegaon'}
              </footer>
            </blockquote>

            {/* Core Values Row */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-bold text-stone-900">
                  {lang === 'hi' ? 'संस्थान निर्माण एवं अनुशासन' : 'Institution Building & Discipline'}
                </h3>
                <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                  {lang === 'hi'
                    ? 'सैनिक स्कूल एवं विधायक पाठशाला के माध्यम से दीर्घकालिक शैक्षणिक सशक्तिकरण।'
                    : 'Long-term educational assets including our Sainik School campus and free Vidhayak Pathshala.'}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-bold text-stone-900">
                  {lang === 'hi' ? 'पारदर्शिता एवं जनभागीदारी' : 'Transparency & Public Stewardship'}
                </h3>
                <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                  {lang === 'hi'
                    ? 'नीति आयोग दर्पण पंजीकृत, 12A व 80G प्रमाणित एवं वार्षिक साधारण सभा में लेखा-जोखा।'
                    : 'NITI Aayog Darpan registered, 12A & 80G certified, and accountable to members every Foundation Day.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Dignified Memorial Tribute + Statutory Credentials Ledger */}
          <div className="lg:col-span-5 space-y-6">
            <MemorialTributeFrame lang={lang} variant="about" />

            <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
              <div className="pb-5 border-b border-stone-200 flex items-center gap-4">
                <img
                  src={FOUNDATION_LOGO}
                  alt={
                    lang === 'hi'
                      ? 'मणिनागेंद्र सिंह फाउंडेशन का आधिकारिक प्रतीक चिह्न'
                      : 'Mani Nagendra Singh Foundation official crest honoring Shri Mani Nagendra Singh Patel'
                  }
                  className="w-16 h-16 rounded-full object-contain bg-white border border-stone-200 p-1 shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold text-[#2E7D32]">
                    {lang === 'hi' ? 'वैधानिक पंजीकरण एवं मान्यताएं' : 'Statutory Credentials & Registry'}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#1A237E]">
                    {lang === 'hi' ? 'संस्थागत विवरण' : 'Official Institutional Record'}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500">
                    {lang === 'hi' ? 'स्थापना 2023 · गोटेगांव, नरसिंहपुर' : 'Estd. 2023 · Gotegaon, Narsinghpur'}
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-stone-200">
                {credentials.map((item) => (
                  <div key={item.label} className="py-3.5">
                    <dt className="text-xs font-medium text-stone-500">{item.label}</dt>
                    <dd
                      className={`mt-1 text-sm font-semibold text-stone-900 ${
                        item.mono ? 'font-mono tracking-tight text-[#1A237E]' : ''
                      }`}
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
