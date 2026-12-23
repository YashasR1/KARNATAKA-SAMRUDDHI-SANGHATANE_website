import type { Lang } from '../config/site';

export interface NavItem {
  labelKn: string;
  labelEn: string;
  href: string;
  children?: { labelKn: string; labelEn: string; href: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  { labelKn: 'ಮುಖಪುಟ', labelEn: 'Home', href: '/' },
  {
    labelKn: 'ನಮ್ಮ ಬಗ್ಗೆ',
    labelEn: 'About',
    href: '/about',
    children: [
      { labelKn: 'ನಮ್ಮ ಬಗ್ಗೆ', labelEn: 'About Us', href: '/about' },
      { labelKn: 'ಧ್ಯೇಯ ಮತ್ತು ಉದ್ದೇಶಗಳು', labelEn: 'Mission & Objectives', href: '/mission' },
      { labelKn: 'ವಾರ್ಷಿಕ ವರದಿಗಳು', labelEn: 'Annual Reports', href: '/reports' },
    ],
  },
  {
    labelKn: 'ಸಮಿತಿಗಳು',
    labelEn: 'Committees',
    href: '/state-committee',
    children: [
      { labelKn: 'ರಾಜ್ಯ ಸಮಿತಿ', labelEn: 'State Committee', href: '/state-committee' },
      { labelKn: 'ಜಿಲ್ಲಾ ಸಮಿತಿಗಳು', labelEn: 'District Committees', href: '/district-committees' },
      { labelKn: 'ತಾಲೂಕು ಸಮಿತಿಗಳು', labelEn: 'Taluk Committees', href: '/taluk-committees' },
      { labelKn: 'ಹೋಬಳಿ ಸಮಿತಿಗಳು', labelEn: 'Hobli Committees', href: '/hobli-committees' },
      { labelKn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಸಮಿತಿಗಳು', labelEn: 'Gram Panchayat Committees', href: '/gram-panchayat-committees' },
      { labelKn: 'ಗ್ರಾಮ ಮಟ್ಟದ ಪ್ರತಿನಿಧಿಗಳು', labelEn: 'Village Representatives', href: '/village-representatives' },
      { labelKn: 'ವಿಶೇಷ ಘಟಕಗಳು (13)', labelEn: 'Special Wings (13)', href: '/special-wings' },
    ],
  },
  {
    labelKn: 'ಸೇವೆಗಳು',
    labelEn: 'Services',
    href: '/departments',
    children: [
      { labelKn: '48 ಇಲಾಖಾವಾರು ಮಾರ್ಗದರ್ಶಿ', labelEn: '48 Department Directory', href: '/departments' },
      { labelKn: 'ಸಾರ್ವಜನಿಕ ಸೇವೆಗಳು', labelEn: 'Public Services', href: '/public-services' },
      { labelKn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು', labelEn: 'Government Schemes', href: '/schemes' },
      { labelKn: 'ಸಾರ್ವಜನಿಕ ಕುಂದುಕೊರತೆ', labelEn: 'Public Grievance', href: '/grievance' },
    ],
  },
  {
    labelKn: 'ಮಾಹಿತಿ',
    labelEn: 'Updates',
    href: '/news',
    children: [
      { labelKn: 'ಸುದ್ದಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು', labelEn: 'News & Events', href: '/news' },
      { labelKn: 'ಚಿತ್ರ ಗ್ಯಾಲರಿ', labelEn: 'Photo Gallery', href: '/gallery' },
      { labelKn: 'ಸಂಪರ್ಕಿಸಿ', labelEn: 'Contact Us', href: '/contact' },
    ],
  },
  {
    labelKn: 'ಸದಸ್ಯತ್ವ',
    labelEn: 'Membership',
    href: '/membership',
    children: [
      { labelKn: 'ಸದಸ್ಯತ್ವ ನೋಂದಣಿ', labelEn: 'Membership Registration', href: '/membership' },
      { labelKn: 'ಸದಸ್ಯರ Login / Portal', labelEn: 'Member Portal', href: '/member-portal' },
      { labelKn: 'ಡಿಜಿಟಲ್ ಸದಸ್ಯತ್ವ ID', labelEn: 'Digital Member ID', href: '/digital-id' },
      { labelKn: 'ದೇಣಿಗೆ / Donate', labelEn: 'Donate', href: '/donate' },
    ],
  },
];

export const FOOTER_LEGAL_LINKS = [
  { labelKn: 'ಗೌಪ್ಯತಾ ನೀತಿ', labelEn: 'Privacy Policy', href: '/privacy-policy' },
  { labelKn: 'ನಿಯಮಗಳು', labelEn: 'Terms & Conditions', href: '/terms' },
  { labelKn: 'Refund & Cancellation', labelEn: 'Refund & Cancellation', href: '/refund-policy' },
  { labelKn: 'Disclaimer', labelEn: 'Disclaimer', href: '/disclaimer' },
];

export function t(lang: Lang, kn: string, en: string): string {
  return lang === 'kn' ? kn : en;
}
