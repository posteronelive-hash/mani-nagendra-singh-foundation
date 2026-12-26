export type PageId =
  | 'home'
  | 'about'
  | 'khel-mahotsav'
  | 'projects'
  | 'facebook-feed'
  | 'donate'
  | 'contact';

export interface RouteNavItem {
  id: PageId;
  hash: `#${PageId}`;
  labelHi: string;
  labelEn: string;
  isNew?: boolean;
}

export const PRIMARY_NAV_ROUTES: RouteNavItem[] = [
  { id: 'home', hash: '#home', labelHi: 'होम', labelEn: 'Home' },
  { id: 'about', hash: '#about', labelHi: 'हमारे बारे में', labelEn: 'About Us' },
  { id: 'projects', hash: '#projects', labelHi: 'सेवा कार्य', labelEn: 'Projects' },
  {
    id: 'khel-mahotsav',
    hash: '#khel-mahotsav',
    labelHi: 'खेल महोत्सव',
    labelEn: 'Khel Mahotsav',
    isNew: true,
  },
  { id: 'facebook-feed', hash: '#facebook-feed', labelHi: 'फेसबुक लाइव', labelEn: 'Facebook Live' },
  { id: 'donate', hash: '#donate', labelHi: 'दान (80G)', labelEn: 'Donate (80G)' },
  { id: 'contact', hash: '#contact', labelHi: 'स्वयंसेवक व संपर्क', labelEn: 'Volunteer & Contact' },
];

export interface ResolvedHashRoute {
  page: PageId;
  subAnchor: string | null;
}

const SUB_ANCHOR_TO_PAGE: Record<string, PageId> = {
  // Home
  home: 'home',
  top: 'home',
  highlights: 'home',
  'monu-bhaiya-sewa-saptah': 'home',
  'monu-bhaiya-jayanti': 'home',
  'kavi-sammelan': 'home',
  'blood-physio': 'home',
  'tennis-cricket': 'home',
  hierarchy: 'home',
  // About Us
  about: 'about',
  'initiatives-gallery': 'about',
  institutions: 'about',
  leadership: 'about',
  // Khel Mahotsav
  'khel-mahotsav': 'khel-mahotsav',
  // Projects
  projects: 'projects',
  pillars: 'projects',
  'initiatives-archive': 'projects',
  calendar: 'projects',
  // Facebook Feed
  'facebook-feed': 'facebook-feed',
  // Donate
  donate: 'donate',
  'donate-general-fund': 'donate',
  'donate-sainik-school': 'donate',
  // Contact
  contact: 'contact',
};

const CANONICAL_PAGE_HASHES = new Set<string>([
  'home',
  'about',
  'khel-mahotsav',
  'projects',
  'facebook-feed',
  'donate',
  'contact',
]);

export function resolveHashRoute(rawHash: string): ResolvedHashRoute {
  const cleaned = rawHash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned) {
    return { page: 'home', subAnchor: null };
  }

  if (cleaned.startsWith('khel-mahotsav/')) {
    const tournamentId = cleaned.slice('khel-mahotsav/'.length).trim();
    return { page: 'khel-mahotsav', subAnchor: tournamentId || null };
  }

  const mappedPage = SUB_ANCHOR_TO_PAGE[cleaned];
  if (!mappedPage) {
    return { page: 'home', subAnchor: null };
  }

  if (CANONICAL_PAGE_HASHES.has(cleaned)) {
    return { page: mappedPage, subAnchor: null };
  }

  return { page: mappedPage, subAnchor: cleaned };
}

export function navigateToHash(targetHash: string): void {
  const normalized = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
  if (window.location.hash === normalized) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    return;
  }
  window.location.hash = normalized;
}
