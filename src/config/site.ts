export type Lang = 'kn' | 'en';

export const SITE = {
  /** Flip to 'verified' once official certificates, bylaws, and sign-off are completed */
  verificationMode: 'draft' as 'draft' | 'verified',
  isDemoStaging: true,
  org: {
    nameKn: 'ಕರ್ನಾಟಕ ಸಮೃದ್ಧಿ ಸಂಘಟನೆ (ರಿ.)',
    nameEn: 'Karnataka Samruddhi Sanghatane (R.)',
    shortKn: 'ಕೆ.ಎಸ್.ಎಸ್. (ರಿ.)',
    shortEn: 'KSS (R.)',
    sloganKn: 'ಸಾರ್ವಜನಿಕರ ಸೇವೆಯೇ ನಮ್ಮ ಧ್ಯೇಯ',
    sloganEn: 'Our Mission is Public Service',
    presidentKn: 'ಶ್ರೀಕಾಂತ ಟಿ.ವಿ., ವಕೀಲರು',
    presidentEn: 'SriKantha T.V., Advocate',
    presidentRoleKn: 'ರಾಜ್ಯಾಧ್ಯಕ್ಷರು',
    presidentRoleEn: 'State President',
    phone: '9036362787',
    phoneDisplay: '+91 90363 62787',
    whatsappUrl: 'https://wa.me/919036362787?text=' + encodeURIComponent('ನಮಸ್ಕಾರ, ಕರ್ನಾಟಕ ಸಮೃದ್ಧಿ ಸಂಘಟನೆ (ರಿ.) ಕುರಿತು ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ.'),
    locationKn: 'ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ, ಭಾರತ',
    locationEn: 'Bengaluru, Karnataka, India',
    emailPendingKn: 'ಅಧಿಕೃತ ಇಮೇಲ್ (ಸಂಘಟನೆಯಿಂದ ಸೇರಿಸಬೇಕಿದೆ)',
    emailPendingEn: 'Official email (to be supplied by organization)',
    regNoDraft: 'DRB3/SOR/563/2023-2024',
    regDateDraft: '02/01/2024',
    regClassDraft: 'GENERAL',
    amendmentDraft: 'App. No. 45/26-27 (30/10/2026)',
    annualRecordDraft: 'No. 326/2026-27 (29/07/2026)',
    officeAddressPendingKn: 'ಅಂತಿಮ ತಿದ್ದುಪಡಿ ಪತ್ರದೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿದ ನಂತರ ಅಧಿಕೃತ ಕಚೇರಿ ವಿಳಾಸವನ್ನು ಇಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುವುದು.',
    officeAddressPendingEn: 'Official office address will be published after verifying the latest approved amendment letter.',
    amendedAddressDraft: 'No.23, Shankarappa Building, 6th Floor, 5th/6th Main Road, 5th Main Cross, Kempegowda Nagar, Bengaluru – 560019 (pending exact verification)',
    membershipFees: {
      annual: 250,
      lifetime: 1000,
      minAge: 18,
    },
    financialYearKn: 'ಏಪ್ರಿಲ್ 1 – ಮಾರ್ಚ್ 31',
    financialYearEn: 'April 1 – March 31',
  },
  socialLinks: [
    { key: 'whatsapp', labelKn: 'WhatsApp', labelEn: 'WhatsApp', href: 'https://wa.me/919036362787', ready: true },
    { key: 'facebook', labelKn: 'Facebook', labelEn: 'Facebook', href: '', ready: false },
    { key: 'telegram', labelKn: 'Telegram', labelEn: 'Telegram', href: '', ready: false },
  ],
} as const;

export function localePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') {
    return clean === '/' ? '/en/' : `/en${clean}`;
  }
  return clean;
}

export function switchLocalePath(currentPath: string, targetLang: Lang): string {
  let normalized = currentPath.replace(/\/+$/, '') || '/';
  if (normalized === '/en') {
    normalized = '/';
  } else if (normalized.startsWith('/en/')) {
    normalized = normalized.slice(3) || '/';
  }
  return localePath(normalized, targetLang);
}
