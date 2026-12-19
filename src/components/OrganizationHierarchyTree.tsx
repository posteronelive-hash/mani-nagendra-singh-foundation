import { useEffect, useState } from 'react';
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
  Image as ImageIcon,
  Info,
  Link2,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import {
  FOUNDATION_HIERARCHY,
  FOUNDATION_LOGO,
  type HierarchyNode,
} from '../data/foundationData';

interface OrganizationHierarchyTreeProps {
  lang: 'en' | 'hi';
  highlighted?: boolean;
}

type ChartViewMode = 'interactive' | 'image';

const ORG_CHART_IMAGE_URL = '/assets/org-hierarchy-chart.jpg';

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

export function OrganizationHierarchyTree({
  lang,
  highlighted = false,
}: OrganizationHierarchyTreeProps) {
  const isHi = lang === 'hi';
  const [viewMode, setViewMode] = useState<ChartViewMode>('interactive');
  const [imageZoomOpen, setImageZoomOpen] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!imageZoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setImageZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [imageZoomOpen]);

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
    <>
      <div
        className={`rounded-2xl bg-white overflow-hidden transition-all ${
          highlighted
            ? 'border-2 border-[#E65100]/55 ring-4 ring-[#FFB300]/20 shadow-[0_14px_40px_-14px_rgba(26,35,126,0.22)]'
            : 'border border-stone-200 shadow-xs'
        }`}
      >
        {highlighted && (
          <div className="h-2 w-full bg-gradient-to-r from-[#1A237E] via-[#E65100] to-[#FFB300]" />
        )}

        <div className="p-5 sm:p-8">
          {/* Header Row + Animated View Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-stone-200">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF3E0] border border-[#E65100]/30 text-[11px] font-extrabold tracking-wider uppercase text-[#BF360C]">
                  <Sparkles className="w-3.5 h-3.5 text-[#E65100]" aria-hidden="true" />
                  <span>
                    {isHi
                      ? 'प्रमुख संगठनात्मक संरचना · 7 समितियाँ'
                      : 'Featured Governance Chart · 7 Committees'}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D32]">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? 'सचिव: श्री हाकम सिंह जी (अद्यतन)' : 'Secretary: Shri Hakam Singh Ji'}</span>
                </span>
              </div>

              <h3
                className={`mt-2 text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-[#1A237E] tracking-tight ${
                  isHi ? 'font-devanagari' : ''
                }`}
              >
                {isHi
                  ? 'मणिनागेंद्र सिंह फाउंडेशन — संगठन चार्ट एवं कार्य विभाजन'
                  : 'Mani Nagendra Singh Foundation — Organizational Chart'}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-stone-600">
                {isHi
                  ? 'आप इंटरैक्टिव ट्री (क्लिक करके नीचे के प्रभाग व कार्य देखें) और आधिकारिक चार्ट इमेज के बीच स्विच कर सकते हैं।'
                  : 'Switch seamlessly between the interactive expandable governance tree and the official organizational chart image.'}
              </p>
            </div>

            {/* Mode Switcher + Expand All */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div
                role="tablist"
                aria-label={isHi ? 'चार्ट दृश्य विकल्प' : 'Organization chart view mode'}
                className="inline-flex p-1 rounded-xl bg-[#F4F2EE] border border-stone-300"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'interactive'}
                  onClick={() => setViewMode('interactive')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${
                    viewMode === 'interactive'
                      ? 'bg-[#1A237E] text-white shadow-sm'
                      : 'text-stone-700 hover:text-[#1A237E]'
                  }`}
                >
                  <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? 'इंटरैक्टिव चार्ट' : 'Interactive Tree'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'image'}
                  onClick={() => setViewMode('image')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg transition-all duration-200 cursor-pointer ${
                    viewMode === 'image'
                      ? 'bg-[#E65100] text-white shadow-sm'
                      : 'text-stone-700 hover:text-[#E65100]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? 'आधिकारिक चार्ट इमेज' : 'Chart Image'}</span>
                </button>
              </div>

              {viewMode === 'interactive' && (
                <button
                  type="button"
                  onClick={handleToggleAll}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-[#1A237E] bg-white hover:bg-[#1A237E] hover:text-white border border-stone-300 rounded-xl transition-colors cursor-pointer"
                >
                  {areAllExpanded ? (
                    <>
                      <ChevronsDownUp className="w-4 h-4" aria-hidden="true" />
                      <span>{isHi ? 'सभी समेटें' : 'Collapse All'}</span>
                    </>
                  ) : (
                    <>
                      <ChevronsUpDown className="w-4 h-4" aria-hidden="true" />
                      <span>{isHi ? 'पूरी संरचना खोलें' : 'Expand All'}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* VIEW 1: INTERACTIVE ANIMATED TREE */}
          {viewMode === 'interactive' && (
            <div key="interactive-view" className="hierarchy-node-enter">
              {/* LEVEL 0: FOUNDATION CREST + PRESIDENT ROOT */}
              <div className="mt-8 flex flex-col items-center">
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

                <div
                  className="w-0.5 h-6 bg-gradient-to-b from-[#1A237E] to-[#E65100]"
                  aria-hidden="true"
                />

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
                            ? '7 समितियाँ खोलें'
                            : 'Open 7 Branches'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#E65100] transition-transform duration-300 ${
                          isPresidentOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-4 pt-2 border-t border-stone-100 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-stone-600">
                    {(isHi ? president.dutiesHi : president.dutiesEn).map((duty) => (
                      <span key={duty} className="inline-flex items-center gap-1.5">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#2E7D32] shrink-0"
                          aria-hidden="true"
                        />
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
                      <div className="flex flex-col items-center" aria-hidden="true">
                        <div className="w-0.5 h-7 bg-gradient-to-b from-[#E65100] to-[#1A237E]" />
                        <div className="w-[88%] h-0.5 bg-gradient-to-r from-transparent via-[#1A237E]/45 to-transparent hidden md:block" />
                      </div>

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
                                    <Briefcase
                                      className="w-3.5 h-3.5 text-[#E65100]"
                                      aria-hidden="true"
                                    />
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

                              <div
                                className="hierarchy-accordion"
                                data-open={isOpen ? 'true' : 'false'}
                              >
                                <div className="hierarchy-accordion-inner">
                                  <div className="px-4 pb-4 pt-2 bg-[#FAFAFA] border-t border-stone-200/80 space-y-2">
                                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-stone-500">
                                      {isHi
                                        ? 'प्रमुख कार्य एवं दायित्व'
                                        : 'Key Works & Responsibilities'}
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
                                        <Link2
                                          className="w-3.5 h-3.5 text-[#E65100] shrink-0 mt-0.5"
                                          aria-hidden="true"
                                        />
                                        <span>
                                          {isHi
                                            ? node.coordinationNoteHi
                                            : node.coordinationNoteEn}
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
                                  <div
                                    className="w-0.5 h-5 bg-[#E65100]/50 mt-2 hidden md:block"
                                    aria-hidden="true"
                                  />
                                  <div
                                    className="w-1/2 h-0.5 bg-[#E65100]/35 hidden md:block"
                                    aria-hidden="true"
                                  />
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
                                                  <Link2
                                                    className="w-3 h-3 text-[#E65100]"
                                                    aria-hidden="true"
                                                  />
                                                  {isHi
                                                    ? wing.coordinationNoteHi
                                                    : wing.coordinationNoteEn}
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
                                                        {isHi
                                                          ? team.dutiesHi[0]
                                                          : team.dutiesEn[0]}
                                                      </p>
                                                    </div>
                                                  </div>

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
          )}

          {/* VIEW 2: OFFICIAL ORG CHART IMAGE WITH SMOOTH ANIMATION */}
          {viewMode === 'image' && (
            <div key="image-view" className="hierarchy-node-enter mt-6 space-y-4">
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-amber-950">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#E65100] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    {isHi ? (
                      <>
                        <strong>अद्यतन सूचना:</strong> वर्तमान में फाउंडेशन के{' '}
                        <strong>सचिव श्री हाकम सिंह जी (पूर्व विधायक, गोटेगांव)</strong> हैं (इस पुराने चित्र में पूर्व नाम अंकित है)। इंटरैक्टिव चार्ट में सभी वर्तमान पद एवं कार्य अद्यतन हैं।
                      </>
                    ) : (
                      <>
                        <strong>Updated Note:</strong> Currently{' '}
                        <strong>Shri Hakam Singh Ji (Ex-MLA, Gotegaon)</strong> serves as the Foundation Secretary. The Interactive Tree tab reflects all current designations.
                      </>
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setViewMode('interactive')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1A237E] hover:underline shrink-0 cursor-pointer"
                >
                  <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isHi ? 'इंटरैक्टिव ट्री देखें →' : 'Switch to Interactive Tree →'}</span>
                </button>
              </div>

              <div className="relative group rounded-xl border border-stone-200 bg-[#FAFAFA] overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setImageZoomOpen(true)}
                  aria-label={isHi ? 'संगठन चार्ट चित्र बड़ा करके देखें' : 'Zoom organization chart image'}
                  className="w-full block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65100]"
                >
                  <img
                    src={ORG_CHART_IMAGE_URL}
                    alt={
                      isHi
                        ? 'मणिनागेंद्र सिंह फाउंडेशन संगठनात्मक संरचना चार्ट'
                        : 'Mani Nagendra Singh Foundation Organizational Hierarchy Chart'
                    }
                    className="w-full h-auto max-h-[680px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111859]/90 text-white text-xs font-semibold shadow-md">
                    <Maximize2 className="w-3.5 h-3.5 text-[#FFB300]" aria-hidden="true" />
                    <span>{isHi ? 'ज़ूम करके देखें' : 'Click to Zoom'}</span>
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {imageZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setImageZoomOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-[#1A237E] text-white flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold">
                {isHi
                  ? 'मणिनागेंद्र सिंह फाउंडेशन — आधिकारिक संगठन चार्ट (सचिव: श्री हाकम सिंह जी)'
                  : 'Mani Nagendra Singh Foundation — Official Organization Chart'}
              </span>
              <button
                type="button"
                onClick={() => setImageZoomOpen(false)}
                aria-label="Close zoom"
                className="p-1.5 rounded-md hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2 sm:p-4 bg-stone-100 max-h-[82vh] overflow-auto">
              <img
                src={ORG_CHART_IMAGE_URL}
                alt="Mani Nagendra Singh Foundation Organizational Hierarchy Chart"
                className="w-full h-auto rounded"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
