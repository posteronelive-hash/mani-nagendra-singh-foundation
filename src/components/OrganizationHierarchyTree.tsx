import { useState } from 'react';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  GitBranch,
  GraduationCap,
  Link2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  FOUNDATION_HIERARCHY,
  FOUNDATION_LOGO,
  type HierarchyNode,
} from '../data/foundationData';

interface OrganizationHierarchyTreeProps {
  lang: 'en' | 'hi';
}

function AvatarGroup({ node, size = 'md' }: { node: HierarchyNode; size?: 'lg' | 'md' | 'sm' }) {
  if (!node.people || node.people.length === 0) return null;

  const dim =
    size === 'lg'
      ? 'w-16 h-16 sm:w-20 sm:h-20 text-base'
      : size === 'sm'
        ? 'w-11 h-11 text-xs'
        : 'w-13 h-13 text-sm';

  return (
    <div className="flex items-center -space-x-2.5 shrink-0">
      {node.people.map((person) =>
        person.photo ? (
          <img
            key={person.nameEn}
            src={person.photo}
            alt={person.nameEn}
            className={`${dim} rounded-full object-cover object-top border-2 border-white ring-2 ring-[#1A237E]/15 bg-white shadow-xs`}
          />
        ) : (
          <div
            key={person.nameEn}
            aria-hidden="true"
            className={`${dim} rounded-full border-2 border-white ring-2 ring-[#E65100]/20 bg-gradient-to-br from-[#1A237E] to-[#283593] text-[#FFB300] font-extrabold flex items-center justify-center shadow-xs`}
          >
            {person.initials}
          </div>
        )
      )}
    </div>
  );
}

function collectAllNodeIds(node: HierarchyNode): string[] {
  const ids = [node.id];
  if (node.children) {
    for (const child of node.children) {
      ids.push(...collectAllNodeIds(child));
    }
  }
  return ids;
}

export function OrganizationHierarchyTree({ lang }: OrganizationHierarchyTreeProps) {
  const isHi = lang === 'hi';
  // Top level starts closed (or click President to expand all 7 committee legs!)
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleNode = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allIds = collectAllNodeIds(FOUNDATION_HIERARCHY);
  const areAllExpanded = allIds.every((id) => Boolean(expandedIds[id]));

  const handleToggleAll = () => {
    if (areAllExpanded) {
      setExpandedIds({});
      return;
    }
    const next: Record<string, boolean> = {};
    for (const id of allIds) next[id] = true;
    setExpandedIds(next);
  };

  const president = FOUNDATION_HIERARCHY;
  const committees = president.children || [];
  const isPresidentOpen = Boolean(expandedIds[president.id]);

  const educationNode = committees.find((c) => c.id === 'education-committee');
  const isEducationOpen = Boolean(educationNode && expandedIds[educationNode.id]);

  const getBadgeAccent = (color: HierarchyNode['badgeColor']) => {
    if (color === 'saffron') {
      return {
        topBar: 'bg-[#E65100]',
        pill: 'bg-[#FFF3E0] text-[#BF360C] border-[#E65100]/25',
        ring: 'border-[#E65100]/35 hover:border-[#E65100]',
      };
    }
    if (color === 'emerald') {
      return {
        topBar: 'bg-[#2E7D32]',
        pill: 'bg-emerald-50 text-[#1B5E20] border-emerald-200',
        ring: 'border-emerald-200 hover:border-[#2E7D32]',
      };
    }
    return {
      topBar: 'bg-[#1A237E]',
      pill: 'bg-[#1A237E]/8 text-[#1A237E] border-[#1A237E]/20',
      ring: 'border-stone-200 hover:border-[#1A237E]',
    };
  };

  return (
    <div className="mt-10 bg-white border border-stone-200 rounded-2xl p-5 sm:p-8 shadow-xs overflow-hidden">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#E65100]">
            <GitBranch className="w-4 h-4" aria-hidden="true" />
            <span>
              {isHi
                ? 'संगठनात्मक संरचना एवं कार्य विभाजन'
                : 'Organizational Hierarchy & Committee Chart'}
            </span>
          </div>
          <h3
            className={`mt-1 text-xl sm:text-2xl font-extrabold text-[#1A237E] tracking-tight ${
              isHi ? 'font-devanagari' : ''
            }`}
          >
            {isHi
              ? 'मणिनागेंद्र सिंह फाउंडेशन — नेतृत्व एवं 7 समितियाँ'
              : 'Mani Nagendra Singh Foundation — Governance Tree'}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-stone-600">
            {isHi
              ? 'नीचे के प्रभाग और उनके कार्य देखने के लिए अध्यक्ष या किसी भी समिति कार्ड पर क्लिक करें।'
              : 'Click on the President card at the top or any committee branch below to expand its legs and responsibilities.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleAll}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#1A237E] bg-[#F4F2EE] hover:bg-[#1A237E] hover:text-white border border-stone-300 rounded-lg transition-colors cursor-pointer shrink-0"
        >
          {areAllExpanded ? (
            <>
              <ChevronsDownUp className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? 'सभी समेटें' : 'Collapse All'}</span>
            </>
          ) : (
            <>
              <ChevronsUpDown className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? 'पूरी संरचना खोलें' : 'Expand All Branches'}</span>
            </>
          )}
        </button>
      </div>

      {/* LEVEL 0: FOUNDATION CREST + PRESIDENT ROOT */}
      <div className="mt-8 flex flex-col items-center">
        {/* Organization Crest Pill */}
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#111859] via-[#1A237E] to-[#111859] text-white shadow-md border border-[#FFB300]/40">
          <img
            src={FOUNDATION_LOGO}
            alt="Mani Nagendra Singh Foundation"
            className="w-8 h-8 rounded-full object-contain bg-white p-0.5"
          />
          <span className="text-xs sm:text-sm font-extrabold tracking-wide uppercase">
            {isHi ? 'मणिनागेंद्र सिंह फाउंडेशन' : 'MANI NAGENDRA SINGH FOUNDATION'}
          </span>
        </div>

        {/* Connector Stem */}
        <div className="w-0.5 h-6 bg-gradient-to-b from-[#1A237E] to-[#E65100]" aria-hidden="true" />

        {/* President Interactive Card */}
        <button
          type="button"
          onClick={() => toggleNode(president.id)}
          aria-expanded={isPresidentOpen}
          className={`w-full max-w-xl text-left rounded-2xl border-2 transition-all duration-200 cursor-pointer overflow-hidden shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100] ${
            isPresidentOpen
              ? 'border-[#E65100] bg-gradient-to-br from-[#FFF9F2] via-white to-[#FFFDF8] shadow-lg'
              : 'border-[#1A237E]/30 bg-white hover:border-[#E65100] hover:shadow-lg'
          }`}
        >
          <div className="h-1.5 w-full bg-gradient-to-r from-[#1A237E] via-[#E65100] to-[#FFB300]" />
          <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <AvatarGroup node={president} size="lg" />
              <div>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#1A237E] text-[#FFB300]">
                  <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                  {isHi ? 'अध्यक्ष (सर्वोच्च नेतृत्व)' : 'President (Apex Leadership)'}
                </span>
                <h4
                  className={`mt-1.5 text-lg sm:text-xl font-extrabold text-[#1A237E] ${
                    isHi ? 'font-devanagari' : ''
                  }`}
                >
                  {isHi ? president.people?.[0]?.nameHi : president.people?.[0]?.nameEn}
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-[#E65100]">
                  {isHi ? president.subtitleHi : president.subtitleEn}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center shrink-0 px-3.5 py-2 rounded-lg bg-[#1A237E]/5 border border-[#1A237E]/15 text-xs font-bold text-[#1A237E]">
              <span>
                {isPresidentOpen
                  ? isHi
                    ? 'समितियाँ बंद करें'
                    : 'Hide Branches'
                  : isHi
                    ? `7 समितियाँ खोलें`
                    : `Open 7 Branches`}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#E65100] transition-transform duration-300 ${
                  isPresidentOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* President Works Preview */}
          <div className="px-5 sm:px-6 pb-4 pt-2 border-t border-stone-100 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-stone-600">
            {(isHi ? president.dutiesHi : president.dutiesEn).map((duty) => (
              <span key={duty} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" aria-hidden="true" />
                <span>{duty}</span>
              </span>
            ))}
          </div>
        </button>
      </div>

      {/* LEVEL 1: ANIMATED 7 COMMITTEE BRANCHES */}
      <div className="hierarchy-accordion" data-open={isPresidentOpen ? 'true' : 'false'}>
        <div className="hierarchy-accordion-inner">
          {isPresidentOpen && (
            <div className="pt-2">
              {/* Animated Tree Connector Lines */}
              <div className="flex flex-col items-center" aria-hidden="true">
                <div className="w-0.5 h-7 bg-gradient-to-b from-[#E65100] to-[#1A237E]" />
                <div className="w-[88%] h-0.5 bg-gradient-to-r from-transparent via-[#1A237E]/45 to-transparent hidden md:block" />
              </div>

              {/* 7 Committee Cards Grid */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-start">
                {committees.map((node, idx) => {
                  const isOpen = Boolean(expandedIds[node.id]);
                  const accent = getBadgeAccent(node.badgeColor);
                  const duties = isHi ? node.dutiesHi : node.dutiesEn;
                  const hasChildren = Boolean(node.children && node.children.length > 0);

                  return (
                    <div
                      key={node.id}
                      style={{ animationDelay: `${idx * 55}ms` }}
                      className={`hierarchy-node-enter rounded-xl border bg-white overflow-hidden transition-all duration-200 shadow-xs ${accent.ring} ${
                        isOpen ? 'shadow-md ring-1 ring-[#1A237E]/15' : ''
                      }`}
                    >
                      <div className={`h-1 w-full ${accent.topBar}`} />
                      <button
                        type="button"
                        onClick={() => toggleNode(node.id)}
                        aria-expanded={isOpen}
                        className="w-full p-4 text-left flex flex-col gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E65100]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${accent.pill}`}
                          >
                            {isHi ? node.roleHi : node.roleEn}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[#E65100]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </div>

                        <div className="flex items-center gap-3 min-h-[52px]">
                          <AvatarGroup node={node} size="md" />
                          <div className="min-w-0">
                            {node.people && node.people.length > 0 ? (
                              <div className="space-y-0.5">
                                {node.people.map((p) => (
                                  <p
                                    key={p.nameEn}
                                    className={`text-sm font-bold text-[#1A237E] leading-snug ${
                                      isHi ? 'font-devanagari' : ''
                                    }`}
                                  >
                                    {isHi ? p.nameHi : p.nameEn}
                                  </p>
                                ))}
                              </div>
                            ) : (
                              <p className="text-sm font-bold text-[#1A237E] leading-snug">
                                {isHi ? 'प्रबंध कार्यकारिणी समिति' : 'Management Executive Body'}
                              </p>
                            )}
                            {node.subtitleHi && (
                              <p className="mt-0.5 text-[11px] font-semibold text-[#E65100]">
                                {isHi ? node.subtitleHi : node.subtitleEn}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-semibold text-stone-500 pt-2 border-t border-stone-100">
                          <span className="inline-flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5 text-[#E65100]" aria-hidden="true" />
                            {isHi
                              ? `${duties.length} प्रमुख कार्य${hasChildren ? ' · 2 प्रभाग' : ''}`
                              : `${duties.length} Key Duties${hasChildren ? ' · 2 Wings' : ''}`}
                          </span>
                          <span className="text-[#1A237E]">
                            {isOpen
                              ? isHi
                                ? 'समेटें'
                                : 'Hide'
                              : isHi
                                ? 'कार्य देखें'
                                : 'View Roles'}
                          </span>
                        </div>
                      </button>

                      {/* Smooth Accordion Body: Works / Responsibilities */}
                      <div className="hierarchy-accordion" data-open={isOpen ? 'true' : 'false'}>
                        <div className="hierarchy-accordion-inner">
                          <div className="px-4 pb-4 pt-2 bg-[#FAFAFA] border-t border-stone-200/80 space-y-2">
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
                              {isHi ? 'प्रमुख कार्य एवं दायित्व' : 'Key Works & Responsibilities'}
                            </p>
                            <ul className="space-y-1.5">
                              {duties.map((duty) => (
                                <li
                                  key={duty}
                                  className="text-xs text-stone-700 leading-relaxed flex items-start gap-2"
                                >
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{duty}</span>
                                </li>
                              ))}
                            </ul>
                            {node.coordinationNoteHi && (
                              <div className="mt-2 pt-2 border-t border-dashed border-stone-300 flex items-start gap-1.5 text-[11px] font-medium text-[#1A237E]">
                                <Link2 className="w-3.5 h-3.5 text-[#E65100] shrink-0 mt-0.5" aria-hidden="true" />
                                <span>
                                  {isHi ? node.coordinationNoteHi : node.coordinationNoteEn}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* LEVEL 2 & 3: EDUCATION COMMITTEE -> 2 SAINIK SCHOOL WINGS */}
              {educationNode && (
                <div
                  className="hierarchy-accordion"
                  data-open={isEducationOpen ? 'true' : 'false'}
                >
                  <div className="hierarchy-accordion-inner">
                    {isEducationOpen && (
                      <div className="mt-6 pt-6 border-t-2 border-dashed border-[#E65100]/35">
                        <div className="flex flex-col items-center text-center mb-5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3E0] border border-[#E65100]/30 text-[11px] font-bold text-[#BF360C]">
                            <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                            {isHi
                              ? 'शिक्षा समिति (श्री जालम सिंह जी पटेल) के अंतर्गत संचालित 2 प्रभाग'
                              : '2 Institutional Wings under Education Committee (Shri Jalam Singh Ji Patel)'}
                          </span>
                          <div className="w-0.5 h-5 bg-[#E65100]/50 mt-2 hidden md:block" aria-hidden="true" />
                          <div className="w-1/2 h-0.5 bg-[#E65100]/35 hidden md:block" aria-hidden="true" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                          {(educationNode.children || []).map((wing) => {
                            const wingOpen = Boolean(expandedIds[wing.id]);
                            return (
                              <div
                                key={wing.id}
                                className="hierarchy-node-enter rounded-xl border-2 border-[#1A237E]/25 bg-[#FAFAFA] overflow-hidden shadow-xs"
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleNode(wing.id)}
                                  aria-expanded={wingOpen}
                                  className="w-full p-4 sm:p-5 bg-white text-left flex items-start justify-between gap-3 cursor-pointer hover:bg-stone-50/70 transition-colors"
                                >
                                  <div className="flex items-start gap-3">
                                    {wing.people && wing.people.length > 0 ? (
                                      <AvatarGroup node={wing} size="md" />
                                    ) : (
                                      <div className="w-12 h-12 rounded-xl bg-[#1A237E] text-[#FFB300] flex items-center justify-center shrink-0">
                                        <Building2 className="w-6 h-6" aria-hidden="true" />
                                      </div>
                                    )}
                                    <div>
                                      <h5 className="text-sm sm:text-base font-extrabold text-[#1A237E] leading-snug">
                                        {isHi ? wing.roleHi : wing.roleEn}
                                      </h5>
                                      {wing.people && wing.people[0] && (
                                        <p className="mt-0.5 text-xs font-bold text-[#E65100]">
                                          {isHi
                                            ? `चेयरपर्सन: ${wing.people[0].nameHi}`
                                            : `Chairperson: ${wing.people[0].nameEn}`}
                                        </p>
                                      )}
                                      <p className="mt-1 text-xs text-stone-600">
                                        {isHi ? wing.dutiesHi[0] : wing.dutiesEn[0]}
                                      </p>
                                      {wing.coordinationNoteHi && (
                                        <p className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 border border-dashed border-blue-300 text-[10px] font-semibold text-[#1A237E]">
                                          <Link2 className="w-3 h-3 text-[#E65100]" aria-hidden="true" />
                                          {isHi ? wing.coordinationNoteHi : wing.coordinationNoteEn}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                  <ChevronDown
                                    className={`w-4 h-4 text-[#E65100] shrink-0 mt-1 transition-transform duration-300 ${
                                      wingOpen ? 'rotate-180' : ''
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>

                                {/* Sub-legs inside each Sainik School Wing */}
                                <div
                                  className="hierarchy-accordion"
                                  data-open={wingOpen ? 'true' : 'false'}
                                >
                                  <div className="hierarchy-accordion-inner">
                                    <div className="p-4 pt-3 border-t border-stone-200 space-y-2.5">
                                      {(wing.children || []).map((team, tIdx) => (
                                        <div key={team.id} className="space-y-2">
                                          <div
                                            style={{ animationDelay: `${tIdx * 60}ms` }}
                                            className="hierarchy-node-enter p-3.5 rounded-lg bg-white border border-stone-200 flex items-start gap-2.5 shadow-2xs"
                                          >
                                            <Users
                                              className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5"
                                              aria-hidden="true"
                                            />
                                            <div className="min-w-0">
                                              <p className="text-xs sm:text-sm font-bold text-[#1A237E]">
                                                {isHi ? team.roleHi : team.roleEn}
                                              </p>
                                              <p className="mt-0.5 text-xs text-stone-600 leading-relaxed">
                                                {isHi ? team.dutiesHi[0] : team.dutiesEn[0]}
                                              </p>
                                            </div>
                                          </div>

                                          {/* Level 4 (e.g. Governing Body -> School Staff) */}
                                          {(team.children || []).map((subTeam) => (
                                            <div
                                              key={subTeam.id}
                                              className="ml-5 pl-3 border-l-2 border-[#E65100]/50"
                                            >
                                              <div className="p-3 rounded-lg bg-white border border-stone-200 flex items-start gap-2.5">
                                                <ChevronRight
                                                  className="w-4 h-4 text-[#E65100] shrink-0 mt-0.5"
                                                  aria-hidden="true"
                                                />
                                                <div>
                                                  <p className="text-xs sm:text-sm font-bold text-[#1A237E]">
                                                    {isHi ? subTeam.roleHi : subTeam.roleEn}
                                                  </p>
                                                  <p className="mt-0.5 text-xs text-stone-600">
                                                    {isHi
                                                      ? subTeam.dutiesHi[0]
                                                      : subTeam.dutiesEn[0]}
                                                  </p>
                                                </div>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
