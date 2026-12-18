import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  BANK_ACCOUNTS,
  IMPACT_METRICS,
  ORGANIZATION_INFO,
  type BankAccountInfo,
  type ImpactMetric,
} from '../data/foundationData';
import {
  EMPTY_CMS_CONTENT,
  type CmsContentData,
  type CmsCustomSection,
  type CmsGallerySlide,
  type CmsNoticeItem,
  type CmsVisualSection,
} from '../types/cms';

export interface MergedOrgInfo {
  nameEn: string;
  nameHi: string;
  taglineEn: string;
  taglineHi: string;
  heroBadgeEn: string;
  heroBadgeHi: string;
  heroSubtitleEn: string;
  heroSubtitleHi: string;
  heroDescriptionEn: string;
  heroDescriptionHi: string;
  established: string;
  establishedHi: string;
  establishedAct: string;
  establishedActHi: string;
  registrationNo: string;
  nitiAayogId: string;
  taxStatus: string;
  taxStatusHi: string;
  address: string;
  addressHi: string;
  phones: string[];
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  domain: string;
  socialHandle: string;
  facebookUrl: string;
  facebookHandle: string;
  instagramUrl: string;
  xUrl: string;
}

export const DEFAULT_HERO_COPY = {
  heroBadgeHi: 'गोटेगांव, जिला नरसिंहपुर, मध्य प्रदेश · पंजीकृत सामाजिक सेवा संस्था',
  heroBadgeEn: 'Gotegaon, District Narsinghpur, Madhya Pradesh · Registered NGO',
  heroSubtitleHi:
    'मणिनागेंद्र सिंह फाउंडेशन — शिक्षा, स्वास्थ्य, खेल, जल संरक्षण और संस्कृति को समर्पित',
  heroSubtitleEn:
    'Mani Nagendra Singh Foundation — Dedicated to Education, Healthcare, Sports & Heritage',
  heroDescriptionHi:
    'वर्ष 2023 से नरसिंहपुर जिले एवं मध्य प्रदेश में निःशुल्क चिकित्सा एवं नेत्र शिविर, सैनिक स्कूल व विधायक पाठशाला, युवा खेल प्रशिक्षण, सींगरी व माँ नर्मदा संरक्षण तथा सामाजिक कल्याण के क्षेत्र में निरंतर सेवारत।',
  heroDescriptionEn:
    'Serving District Narsinghpur and Madhya Pradesh since May 2023 across Healthcare, Education, Rural Sports, River Conservation, and Social Welfare — built on public trust, transparency, and community participation.',
} as const;

interface CmsContextValue {
  cms: CmsContentData;
  isLoaded: boolean;
  orgInfo: MergedOrgInfo;
  impactMetrics: ImpactMetric[];
  bankAccounts: BankAccountInfo[];
  activeNotices: CmsNoticeItem[];
  activeSlides: CmsGallerySlide[];
  getSectionsForPage: (page: string) => CmsCustomSection[];
  getVisualSectionsForPage: (page: string) => CmsVisualSection[];
  applyCmsContent: (next: CmsContentData) => void;
  refreshCms: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export function CmsProvider({ children }: { children: ReactNode }) {
  const [cms, setCms] = useState<CmsContentData>(EMPTY_CMS_CONTENT);
  const [isLoaded, setIsLoaded] = useState(false);

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch('/api/cms/content', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as CmsContentData;
      if (data && typeof data === 'object') {
        setCms(data);
      }
    } catch {
      // Keep default static data if CMS endpoint is unreachable
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshCms();
  }, [refreshCms]);

  const applyCmsContent = useCallback((next: CmsContentData) => {
    setCms(next);
  }, []);

  const orgInfo = useMemo<MergedOrgInfo>(() => {
    const o = cms.orgOverrides || {};
    return {
      ...ORGANIZATION_INFO,
      taglineHi: o.taglineHi || ORGANIZATION_INFO.taglineHi,
      taglineEn: o.taglineEn || ORGANIZATION_INFO.taglineEn,
      heroBadgeHi: o.heroBadgeHi || DEFAULT_HERO_COPY.heroBadgeHi,
      heroBadgeEn: o.heroBadgeEn || DEFAULT_HERO_COPY.heroBadgeEn,
      heroSubtitleHi: o.heroSubtitleHi || DEFAULT_HERO_COPY.heroSubtitleHi,
      heroSubtitleEn: o.heroSubtitleEn || DEFAULT_HERO_COPY.heroSubtitleEn,
      heroDescriptionHi: o.heroDescriptionHi || DEFAULT_HERO_COPY.heroDescriptionHi,
      heroDescriptionEn: o.heroDescriptionEn || DEFAULT_HERO_COPY.heroDescriptionEn,
      addressHi: o.addressHi || ORGANIZATION_INFO.addressHi,
      address: o.address || ORGANIZATION_INFO.address,
      email: o.email || ORGANIZATION_INFO.email,
      whatsappNumber: o.whatsappNumber || ORGANIZATION_INFO.whatsappNumber,
      whatsappDisplay: o.whatsappDisplay || ORGANIZATION_INFO.whatsappDisplay,
      phones: o.phones && o.phones.length > 0 ? o.phones : [...ORGANIZATION_INFO.phones],
      facebookUrl: o.facebookUrl || ORGANIZATION_INFO.facebookUrl,
      instagramUrl: o.instagramUrl || ORGANIZATION_INFO.instagramUrl,
      xUrl: o.xUrl || ORGANIZATION_INFO.xUrl,
    };
  }, [cms.orgOverrides]);

  const impactMetrics = useMemo<ImpactMetric[]>(() => {
    return cms.impactMetrics && cms.impactMetrics.length > 0 ? cms.impactMetrics : IMPACT_METRICS;
  }, [cms.impactMetrics]);

  const bankAccounts = useMemo<BankAccountInfo[]>(() => {
    return cms.bankAccounts && cms.bankAccounts.length > 0 ? cms.bankAccounts : BANK_ACCOUNTS;
  }, [cms.bankAccounts]);

  const activeNotices = useMemo<CmsNoticeItem[]>(
    () => (cms.notices || []).filter((n) => n.active !== false),
    [cms.notices]
  );

  const activeSlides = useMemo<CmsGallerySlide[]>(
    () => (cms.customSlides || []).filter((s) => s.active !== false && Boolean(s.imageUrl)),
    [cms.customSlides]
  );

  const getSectionsForPage = useCallback(
    (page: string) =>
      (cms.customSections || []).filter((sec) => sec.active !== false && sec.page === page),
    [cms.customSections]
  );

  const getVisualSectionsForPage = useCallback(
    (page: string) =>
      (cms.visualSections || []).filter((sec) => sec.active !== false && sec.page === page),
    [cms.visualSections]
  );

  const value = useMemo<CmsContextValue>(
    () => ({
      cms,
      isLoaded,
      orgInfo,
      impactMetrics,
      bankAccounts,
      activeNotices,
      activeSlides,
      getSectionsForPage,
      getVisualSectionsForPage,
      applyCmsContent,
      refreshCms,
    }),
    [
      cms,
      isLoaded,
      orgInfo,
      impactMetrics,
      bankAccounts,
      activeNotices,
      activeSlides,
      getSectionsForPage,
      getVisualSectionsForPage,
      applyCmsContent,
      refreshCms,
    ]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return ctx;
}
