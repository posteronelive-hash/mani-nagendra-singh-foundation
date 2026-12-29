import { ArrowRight, ExternalLink, HeartHandshake, Trophy, Users } from 'lucide-react';
import { ORGANIZATION_INFO } from '../data/foundationData';
import { FacebookFeedWidget } from './FacebookFeedWidget';

interface FacebookFeedPageProps {
  lang: 'en' | 'hi';
}

export function FacebookFeedPage({ lang }: FacebookFeedPageProps) {
  const isHi = lang === 'hi';

  return (
    <section
      id="facebook-feed-page"
      className="py-12 lg:py-20 bg-[#FAFAFA] border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#1877F2]">
            {isHi ? 'आधिकारिक सोशल मीडिया फ़ीड' : 'Official Social Media Feed'}
          </p>
          <h1
            className={`mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] tracking-tight text-balance ${
              isHi ? 'font-devanagari' : ''
            }`}
          >
            {isHi
              ? 'मणिनागेंद्र सिंह फाउंडेशन — लाइव फेसबुक अपडेट्स'
              : 'Mani Nagendra Singh Foundation — Live Facebook Updates'}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
            {isHi
              ? 'नरसिंहपुर एवं गोटेगांव में आयोजित खेल महोत्सव, निःशुल्क स्वास्थ्य शिविर, शैक्षणिक पहल तथा सामाजिक कार्यक्रमों के सीधे और ताज़ा अपडेट्स यहाँ पढ़ें।'
              : 'Follow real-time updates, field photographs, medical camp notices, and sports dispatches published directly on our official Facebook page.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Live Facebook Feed */}
          <div className="lg:col-span-7">
            <FacebookFeedWidget lang={lang} />
          </div>

          {/* Official Channels & Quick Cross-Navigation */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-stone-200 rounded-xl p-6">
              <h2
                className={`text-lg font-bold text-[#1A237E] ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {isHi ? 'आधिकारिक सोशल चैनल' : 'Official Social Channels'}
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
                {isHi
                  ? 'फाउंडेशन के प्रत्येक अभियान से जुड़ने के लिए आधिकारिक पेजों का अनुसरण करें।'
                  : 'Connect with verified Foundation channels for live videos, schedules, and announcements.'}
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={ORGANIZATION_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-white bg-[#1877F2] hover:bg-[#145DBF] rounded-md transition-colors"
                >
                  <span>
                    {isHi ? 'फेसबुक पेज खोलें (MANINAGENDRASINGHFOUNDATION)' : 'Open Official Facebook Page'}
                  </span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={ORGANIZATION_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold text-[#1A237E] bg-[#FAFAFA] hover:bg-stone-100 border border-stone-200 rounded-md transition-colors"
                  >
                    <span>Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#E1306C]" aria-hidden="true" />
                  </a>
                  <a
                    href={ORGANIZATION_INFO.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-semibold text-[#1A237E] bg-[#FAFAFA] hover:bg-stone-100 border border-stone-200 rounded-md transition-colors"
                  >
                    <span>X (Twitter)</span>
                    <ExternalLink className="w-3.5 h-3.5 text-stone-700" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#F4F2EE] border border-stone-200 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-[#1A237E]">
                {isHi ? 'अन्य प्रमुख अनुभाग देखें' : 'Explore Related Sections'}
              </h3>

              <a
                href="#khel-mahotsav"
                className="flex items-center justify-between gap-3 p-3.5 bg-white border border-stone-200 hover:border-[#E65100] rounded-lg transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-[#1A237E]">
                  <Trophy className="w-4 h-4 text-[#E65100] shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'नरसिंह खेल महोत्सव 2026-27' : 'Narsingh Khel Mahotsav 2026-27'}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="flex items-center justify-between gap-3 p-3.5 bg-white border border-stone-200 hover:border-[#1A237E] rounded-lg transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-[#1A237E]">
                  <Users className="w-4 h-4 text-[#1A237E] shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'क्रमवार जनकल्याणकारी प्रकल्प एवं कार्यक्रम' : 'Chronological Works Archive'}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#donate"
                className="flex items-center justify-between gap-3 p-3.5 bg-white border border-stone-200 hover:border-[#2E7D32] rounded-lg transition-colors"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold text-[#1A237E]">
                  <HeartHandshake className="w-4 h-4 text-[#2E7D32] shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'सहयोग एवं दान (80G कर-मुक्त)' : 'Donate — Section 80G'}</span>
                </span>
                <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
