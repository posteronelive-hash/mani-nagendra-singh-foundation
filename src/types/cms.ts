import type { BankAccountInfo, ImpactMetric } from '../data/foundationData';

export type CmsTargetPage =
  | 'home'
  | 'about'
  | 'news'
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

export type CmsWidgetType =
  | 'heading'
  | 'text'
  | 'image'
  | 'video'
  | 'button'
  | 'card'
  | 'spacer';

export interface CmsWidgetStyle {
  textColor?: string;
  backgroundColor?: string;
  fontSize?: 'sm' | 'md' | 'lg' | 'xl';
  align?: 'left' | 'center' | 'right';
  borderRadius?: 'none' | 'md' | 'xl';
  padding?: 'none' | 'sm' | 'md';
}

export interface CmsWidget {
  id: string;
  type: CmsWidgetType;
  colSpan?: 1 | 2 | 3;
  // Heading / Text
  textHi?: string;
  textEn?: string;
  headingLevel?: 'h2' | 'h3';
  kickerHi?: string;
  kickerEn?: string;
  // Image / Card
  imageUrl?: string;
  altHi?: string;
  altEn?: string;
  imageAspect?: 'auto' | '16/9' | '4/3' | 'square';
  // Video
  videoUrl?: string;
  // Button / Card CTA
  buttonLabelHi?: string;
  buttonLabelEn?: string;
  buttonUrl?: string;
  buttonVariant?: 'saffron' | 'navy' | 'outline';
  // Card
  badgeHi?: string;
  badgeEn?: string;
  titleHi?: string;
  titleEn?: string;
  bodyHi?: string;
  bodyEn?: string;
  // Spacer
  heightPx?: number;
  showDivider?: boolean;
  style?: CmsWidgetStyle;
}

export interface CmsVisualSection {
  id: string;
  page: CmsTargetPage;
  name: string;
  active: boolean;
  columns: 1 | 2 | 3;
  paddingY: 'sm' | 'md' | 'lg';
  maxWidth: 'boxed' | 'full';
  backgroundColor: string;
  textColor: string;
  widgets: CmsWidget[];
}

export interface CmsContentData {
  version: number;
  updatedAt: string;
  orgOverrides: CmsOrgOverrides;
  impactMetrics: ImpactMetric[] | null;
  bankAccounts: BankAccountInfo[] | null;
  notices: CmsNoticeItem[];
  customSections: CmsCustomSection[];
  visualSections: CmsVisualSection[];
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
  visualSections: [],
  customSlides: [],
  ramjiCustomKnowledge: '',
};
