import { MessageSquareQuote, Newspaper, Share2 } from 'lucide-react';
import { ORGANIZATION_INFO } from '../data/foundationData';

interface MediaAndTestimonialsSectionProps {
  lang: 'en' | 'hi';
}

export function MediaAndTestimonialsSection({ lang }: MediaAndTestimonialsSectionProps) {
  const isHi = lang === 'hi';

  const mediaHighlights = [
    {
      dateHi: '28 दिसंबर 2026',
      dateEn: '28 Dec 2026',
      titleHi: 'मोनू भैया जन्म जयंती पर विशाल रक्तदान शिविर — 82 यूनिट रक्तदान, 125 निःशुल्क परीक्षण',
      titleEn: 'Mega Blood Donation Camp on Monu Bhaiya Birth Anniversary — 82 Units & 125 Checkups',
      href: '#jayanti-2026-programs',
    },
    {
      dateHi: '28 दिसंबर 2026',
      dateEn: '28 Dec 2026',
      titleHi: 'विशाल टेनिस बॉल क्रिकेट टूर्नामेंट (16 टीमें) का नेताजी सुभाषचंद्र बोस स्टेडियम में शुभारंभ',
      titleEn: 'Grand Tennis Ball Cricket Tournament (16 Teams) Inaugurated at Mini Stadium, Gotegaon',
      href: '#jayanti-2026-programs',
    },
    {
      dateHi: '25 दिसंबर 2026',
      dateEn: '25 Dec 2026',
      titleHi: 'श्रद्धेय अटल बिहारी वाजपेयी जी की 102वीं जयंती पर विराट कवि सम्मेलन सम्पन्न',
      titleEn: 'Virat Kavi Sammelan Held on 102nd Birth Anniversary of Shri Atal Bihari Vajpayee Ji',
      href: '#kavi-sammelan',
    },
  ];

  const waMediaHref = `https://wa.me/${ORGANIZATION_INFO.whatsappNumber}?text=${encodeURIComponent(
    isHi
      ? 'नमस्ते जी, मैं मणिनागेंद्र सिंह फाउंडेशन के समाचार कटिंग / अनुभव (Testimonial) साझा करना चाहता/चाहती हूँ।'
      : 'Hello, I would like to share a press clipping / community testimonial for Mani Nagendra Singh Foundation.'
  )}`;

  return (
    <section
      id="media-press"
      className="py-12 lg:py-16 bg-white border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Media & Press Coverage */}
          <div className="rounded-2xl border border-stone-200 bg-[#FAFAFA] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E65100]/10 border border-[#E65100]/25 text-[#E65100] text-xs font-bold">
                <Newspaper className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'मीडिया एवं प्रेस कवरेज' : 'Media & Press Coverage'}</span>
              </div>
              <h2 className={`text-xl sm:text-2xl font-extrabold text-[#1A237E] ${isHi ? 'font-devanagari' : ''}`}>
                {isHi ? 'प्रमुख समाचार एवं कार्यक्रम कवरेज' : 'Featured News & Event Coverage'}
              </h2>
              <div className="space-y-2.5">
                {mediaHighlights.map((item) => (
                  <a
                    key={item.titleEn}
                    href={item.href}
                    className="block rounded-xl border border-stone-200 bg-white hover:border-[#E65100] p-3.5 transition-colors"
                  >
                    <p className="text-[11px] font-bold text-[#B91C1C]">
                      {isHi ? item.dateHi : item.dateEn}
                    </p>
                    <p className={`mt-1 text-sm font-bold text-stone-900 leading-snug ${isHi ? 'font-devanagari' : ''}`}>
                      {isHi ? item.titleHi : item.titleEn}
                    </p>
                  </a>
                ))}
              </div>
            </div>
            <p className={`text-xs text-stone-500 pt-2 border-t border-stone-200 ${isHi ? 'font-devanagari' : ''}`}>
              {isHi
                ? 'अख़बारों की प्रेस कटिंग्स उपलब्ध होते ही सीधे इस सेक्शन में अपलोड की जाएंगी।'
                : 'Verified newspaper press clippings will be added directly to this archive as they are uploaded.'}
            </p>
          </div>

          {/* RIGHT: Community Voices & Testimonials */}
          <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50/60 via-white to-stone-50 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1A237E]/10 border border-[#1A237E]/20 text-[#1A237E] text-xs font-bold">
                <MessageSquareQuote className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'जनमानस के विचार एवं अनुभव' : 'Community Voices & Testimonials'}</span>
              </div>
              <h2 className={`text-xl sm:text-2xl font-extrabold text-[#1A237E] ${isHi ? 'font-devanagari' : ''}`}>
                {isHi ? 'अपने अनुभव साझा करें' : 'Share Your Experience With Us'}
              </h2>
              <p className={`text-sm text-stone-700 leading-relaxed ${isHi ? 'font-devanagari' : ''}`}>
                {isHi
                  ? 'यदि आपने मणिनागेंद्र सिंह फाउंडेशन के किसी शिविर (रक्तदान, फिजियोथैरेपी, खेल महोत्सव या शिक्षा प्रकल्प) में भाग लिया है, तो अपने विचार या समाचार कटिंग हमारे साथ साझा करें — सत्यापित अनुभव यहाँ प्रकाशित किए जाएंगे।'
                  : 'If you have participated in any Mani Nagendra Singh Foundation camp, sports festival, or education program, share your verified feedback or press clippings with us to be featured here.'}
              </p>
            </div>
            <div className="pt-2 border-t border-amber-200/80">
              <a
                href={waMediaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1A237E] hover:bg-[#212D94] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'प्रेस कटिंग / अनुभव भेजें' : 'Submit Clipping / Testimonial'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
