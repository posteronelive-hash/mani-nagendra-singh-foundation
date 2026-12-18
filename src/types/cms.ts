import type { BankAccountInfo, ImpactMetric } from '../data/foundationData';

export type CmsTargetPage =
  | 'home'
  | 'about'
  | 'khel-mahotsav'
  | 'projects'
  | 'facebook-feed'
  | 'donate'
  | 'contact';

export interface CmsOrgOverrides {
  taglineHi?: string;
  taglineEn?: string;
  heroBadgeHi?: string;
  heroBadgeEn?: string;
  heroSubtitleHi?: string;
  heroSubtitleEn?: string;
  heroDescriptionHi?: string;
  heroDescriptionEn?: string;
  addressHi?: string;
  address?: string;
  email?: string;
  whatsappNumber?: string;
  whatsappDisplay?: string;
  phones?: string[];
  facebookUrl?: string;
  instagramUrl?: string;
  xUrl?: string;
}

export interface CmsNoticeItem {
  id: string;
  titleHi: string;
  titleEn: string;
  badgeHi: string;
  badgeEn: string;
  dateHi: string;
  dateEn: string;
  locationHi: string;
  locationEn: string;
  descriptionHi: string;
  descriptionEn: string;
  imageUrl?: string;
  ctaLabelHi?: string;
  ctaLabelEn?: string;
  ctaLink?: string;
  active: boolean;
}

export interface CmsCustomSection {
  id: string;
  page: CmsTargetPage;
  headingHi: string;
  headingEn: string;
  subheadingHi: string;
  subheadingEn: string;
  bodyHi: string;
  bodyEn: string;
  imageUrl?: string;
  buttonLabelHi?: string;
  buttonLabelEn?: string;
  buttonUrl?: string;
  style: 'white' | 'saffron' | 'navy';
  active: boolean;
}

export interface CmsGallerySlide {
  id: string;
  imageUrl: string;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  active: boolean;
}

export interface CmsContentData {
  version: number;
  updatedAt: string;
  orgOverrides: CmsOrgOverrides;
  impactMetrics: ImpactMetric[] | null;
  bankAccounts: BankAccountInfo[] | null;
  notices: CmsNoticeItem[];
  customSections: CmsCustomSection[];
  customSlides: CmsGallerySlide[];
  ramjiCustomKnowledge: string;
}

export interface CmsUploadedFile {
  filename: string;
  url: string;
  sizeBytes: number;
  uploadedAt: string;
}

export const EMPTY_CMS_CONTENT: CmsContentData = {
  version: 1,
  updatedAt: '',
  orgOverrides: {},
  impactMetrics: null,
  bankAccounts: null,
  notices: [],
  customSections: [],
  customSlides: [],
  ramjiCustomKnowledge: '',
};
