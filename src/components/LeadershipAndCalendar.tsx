import { useState } from 'react';
import { CalendarDays, ChevronRight, GitBranch, MapPin, Users, X } from 'lucide-react';
import {
  ANNUAL_CALENDAR,
  EXECUTIVE_MEMBERS,
  LEADERSHIP_PRINCIPAL,
  type CalendarMilestone,
  type LeaderProfile,
} from '../data/foundationData';

interface LeadershipAndCalendarProps {
  lang: 'en' | 'hi';
  onVolunteerForEvent: (eventTitle: string) => void;
  showLeadership?: boolean;
  showCalendar?: boolean;
}

export function LeadershipAndCalendar({
  lang,
  onVolunteerForEvent,
  showLeadership = true,
  showCalendar = true,
}: LeadershipAndCalendarProps) {
  const [selectedEvent, setSelectedEvent] = useState<CalendarMilestone | null>(null);
  const [selectedPortrait, setSelectedPortrait] = useState<LeaderProfile | null>(null);

  return (
    <>
      {/* SECTION D: LEADERSHIP & GOVERNING BODY */}
      {showLeadership && (
      <section id="leadership" className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#E65100]">
              {lang === 'hi' ? '04. प्रबंध कार्यकारिणी' : '04. Leadership & Governing Body'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A237E] tracking-tight">
              {lang === 'hi'
                ? 'प्रबंध कार्यकारिणी एवं वरिष्ठ संरक्षक मंडल'
                : 'Guided by Public Leadership & Community Stewardship'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
              {lang === 'hi'
                ? 'मणिनागेंद्र सिंह फाउंडेशन के समस्त सेवा प्रकल्पों का संचालन अनुभवी पदाधिकारियों एवं समर्पित कार्यकारिणी सदस्यों के मार्गदर्शन में किया जाता है।'
                : 'Every initiative of Mani Nagendra Singh Foundation is overseen by our registered Governing Body and Executive Committee, ensuring disciplined execution and full financial transparency.'}
            </p>
            <a
              href="#org-chart"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFF3E0] border border-[#E65100]/30 text-xs font-bold text-[#BF360C] hover:bg-[#E65100] hover:text-white transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {lang === 'hi'
                  ? 'संगठन चार्ट एवं 7 समितियाँ देखें'
                  : 'View Interactive Organization Chart'}
              </span>
            </a>
          </div>

          {/* Principal Office Bearers Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP_PRINCIPAL.map((leader, idx) => (
              <div
                key={leader.name}
                className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    {leader.photo ? (
                      <button
                        type="button"
                        onClick={() => setSelectedPortrait(leader)}
                        aria-label={`View larger photo of ${leader.name}`}
                        className="relative z-0 hover:z-30 w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden border border-stone-200 bg-white shrink-0 shadow-xs transition-transform duration-200 ease-out hover:scale-[1.45] hover:shadow-xl hover:ring-2 hover:ring-[#1A237E]/25 origin-top-left cursor-zoom-in motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                      >
                        <img
                          src={leader.photo}
                          alt={leader.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    ) : (
                      <div
                        aria-hidden="true"
                        className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-sm tracking-wide shrink-0 ${
                          idx === 0
                            ? 'bg-[#1A237E] text-[#FFB300]'
                            : idx === 1
                              ? 'bg-[#E65100] text-white'
                              : 'bg-[#F4F2EE] text-[#1A237E] border border-stone-200'
                        }`}
                      >
                        {leader.initials}
                      </div>
                    )}
                    <span className="font-mono text-xs font-semibold text-stone-400 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 text-lg font-bold text-[#1A237E] ${
                      lang === 'hi' && leader.nameHi ? 'font-devanagari' : ''
                    }`}
                  >
                    {lang === 'hi' && leader.nameHi ? leader.nameHi : leader.name}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-semibold text-[#E65100] ${
                      lang === 'hi' ? 'font-devanagari' : ''
                    }`}
                  >
                    {lang === 'hi' ? leader.designationHi : leader.designationEn}
                  </p>
                </div>

                {(lang === 'hi' ? leader.credentialHi || leader.credential : leader.credential) && (
                  <p className="mt-4 pt-4 border-t border-stone-100 text-xs text-stone-600 leading-relaxed">
                    {lang === 'hi' && leader.credentialHi
                      ? leader.credentialHi
                      : leader.credential}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Executive Committee Directory */}
          <div className="mt-12 bg-white border border-stone-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-stone-200">
              <div>
                <h3 className="text-lg font-bold text-[#1A237E]">
                  {lang === 'hi' ? 'कार्यकारिणी सदस्य' : 'Executive Committee Members'}
                </h3>
                <p className="mt-1 text-xs text-stone-500">
                  {lang === 'hi'
                    ? 'गोटेगांव, नरसिंहपुर एवं सहयोगी क्षेत्रों में जमीनी कार्यक्रमों के संवाहक'
                    : 'Dedicated members coordinating on-ground camps, sports training, river conservation, and outreach.'}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 tabular-nums shrink-0">
                <Users className="w-4 h-4 text-[#E65100]" aria-hidden="true" />
                <span>
                  {lang === 'hi'
                    ? `${EXECUTIVE_MEMBERS.length} कार्यकारिणी सदस्य`
                    : `${EXECUTIVE_MEMBERS.length} Committee Members`}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
              {EXECUTIVE_MEMBERS.map((member, idx) => {
                const serialNumber = String(LEADERSHIP_PRINCIPAL.length + idx + 1).padStart(2, '0');
                return (
                  <div
                    key={member.name}
                    className="py-3 border-b border-stone-100 flex items-center gap-3.5"
                  >
                    <span className="font-mono text-xs font-semibold text-stone-400 tabular-nums w-5 shrink-0">
                      {serialNumber}
                    </span>
                    {member.photo ? (
                      <button
                        type="button"
                        onClick={() => setSelectedPortrait(member)}
                        aria-label={`View larger photo of ${member.name}`}
                        className="relative z-0 hover:z-30 w-16 h-16 rounded-xl overflow-hidden border border-stone-200 bg-white shrink-0 shadow-xs transition-transform duration-200 ease-out hover:scale-[2.25] hover:shadow-xl hover:ring-2 hover:ring-[#1A237E]/25 origin-left cursor-zoom-in motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                      >
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="w-16 h-16 rounded-xl bg-[#F4F2EE] border border-stone-200 text-[#1A237E] font-bold text-sm tracking-wide flex items-center justify-center shrink-0"
                      >
                        {member.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p
                        className={`text-sm font-bold text-stone-900 leading-snug ${
                          lang === 'hi' ? 'font-devanagari' : ''
                        }`}
                      >
                        {lang === 'hi' && member.nameHi ? member.nameHi : member.name}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-500">
                        {lang === 'hi' ? member.designationHi : member.designationEn}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* SECTION E: ANNUAL EVENT CALENDAR & TIMELINE */}
      {showCalendar && (
      <section id="calendar" className="py-16 lg:py-24 bg-[#1A237E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#FFB300]">
              {lang === 'hi'
                ? '05. वार्षिक कार्यक्रम कैलेंडर'
                : '05. Annual Event Calendar & Timeline'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              {lang === 'hi'
                ? 'वर्षभर आयोजित होने वाले प्रमुख सेवा पर्व एवं अभियान'
                : 'Year-Round Institutional Milestones & Civic Traditions'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
              {lang === 'hi'
                ? 'किसी भी वार्षिक कार्यक्रम पर क्लिक कर विस्तृत रूपरेखा देखें और स्वयंसेवक के रूप में जुड़ें।'
                : 'Select any annual milestone to inspect the complete program schedule or volunteer directly with the organizing team.'}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {ANNUAL_CALENDAR.map((event) => (
              <button
                key={event.id}
                type="button"
                onClick={() => setSelectedEvent(event)}
                className="text-left bg-white/8 hover:bg-white/14 border border-white/15 hover:border-[#FFB300]/70 rounded-xl p-5 flex flex-col justify-between transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB300]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#FFB300] font-semibold">
                    <span>{lang === 'hi' ? event.monthLabelHi : event.monthLabelEn}</span>
                    <CalendarDays className="w-4 h-4 shrink-0 opacity-85" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 text-base font-bold text-white leading-snug">
                    {lang === 'hi' ? event.titleHi : event.titleEn}
                  </h3>

                  <p className="mt-2.5 text-xs text-white/75 leading-relaxed line-clamp-4">
                    {lang === 'hi' ? event.summaryHi : event.summaryEn}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-[#FFB300]">
                  <span>{lang === 'hi' ? 'कार्यक्रम विवरण' : 'View Schedule'}</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* EVENT SCHEDULE MODAL */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="calendar-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="bg-white rounded-xl border border-stone-200 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-xl text-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
              <span className="text-xs font-semibold text-[#E65100]">
                {lang === 'hi' ? selectedEvent.dateWindowHi : selectedEvent.dateWindow}
              </span>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label={lang === 'hi' ? 'कार्यक्रम विवरण बंद करें' : 'Close event schedule'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <h3
                id="calendar-modal-title"
                className={`${lang === 'hi' ? 'font-devanagari' : ''} text-xl font-bold text-[#1A237E]`}
              >
                {lang === 'hi' ? selectedEvent.titleHi : selectedEvent.titleEn}
              </h3>

              <div className="mt-4 flex items-center gap-2 text-xs text-stone-600">
                <MapPin className="w-4 h-4 text-[#2E7D32] shrink-0" aria-hidden="true" />
                <span>{lang === 'hi' ? selectedEvent.locationHi : selectedEvent.location}</span>
              </div>

              <p className="mt-4 text-sm text-stone-700 leading-relaxed">
                {lang === 'hi' ? selectedEvent.summaryHi : selectedEvent.summaryEn}
              </p>

              <div className="mt-6 pt-5 border-t border-stone-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {lang === 'hi' ? 'प्रमुख गतिविधियां' : 'Key Program Highlights'}
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-800">
                  {(lang === 'hi'
                    ? selectedEvent.scheduleItemsHi
                    : selectedEvent.scheduleItems
                  ).map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#E65100] mt-0.5 tabular-nums">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100 rounded-md cursor-pointer"
                >
                  {lang === 'hi' ? 'बंद करें' : 'Close'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = lang === 'hi' ? selectedEvent.titleHi : selectedEvent.titleEn;
                    setSelectedEvent(null);
                    onVolunteerForEvent(title);
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#E65100] hover:bg-[#BF360C] rounded-md cursor-pointer"
                >
                  {lang === 'hi' ? 'इस कार्यक्रम में स्वयंसेवक बनें' : 'Volunteer for This Event'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MEMBER PORTRAIT LIGHTBOX MODAL */}
      {selectedPortrait && selectedPortrait.photo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portrait-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          onClick={() => setSelectedPortrait(null)}
        >
          <div
            className="bg-white rounded-xl border border-stone-200 max-w-sm w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-white aspect-[4/5] max-h-[65vh] w-full overflow-hidden">
              <img
                src={selectedPortrait.photo}
                alt={selectedPortrait.name}
                className="w-full h-full object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setSelectedPortrait(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 w-9 h-9 inline-flex items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-5 text-center">
              <h3
                id="portrait-modal-title"
                className={`text-lg font-bold text-[#1A237E] ${
                  lang === 'hi' && selectedPortrait.nameHi ? 'font-devanagari' : ''
                }`}
              >
                {lang === 'hi' && selectedPortrait.nameHi
                  ? selectedPortrait.nameHi
                  : selectedPortrait.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#E65100]">
                {lang === 'hi' ? selectedPortrait.designationHi : selectedPortrait.designationEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
