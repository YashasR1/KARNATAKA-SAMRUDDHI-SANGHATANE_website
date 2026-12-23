export interface SpecialWing {
  no: number;
  nameKn: string;
  nameEn: string;
  icon: string;
  focusKn: string;
  focusEn: string;
  confirmDuplicateNote?: boolean;
}

export const SPECIAL_WINGS: SpecialWing[] = [
  {
    no: 1,
    nameKn: 'ಹೂಡಿಕೆದಾರರ ಹಿತರಕ್ಷಣಾ ಸಮಿತಿ',
    nameEn: 'Investors’ Welfare Committee',
    icon: 'TrendingUp',
    focusKn: 'ಹೂಡಿಕೆದಾರರ ಹಕ್ಕುಗಳ ಅರಿವು ಮತ್ತು ಮಾರ್ಗದರ್ಶನ',
    focusEn: 'Awareness and guidance on investors’ welfare and rights',
  },
  {
    no: 2,
    nameKn: 'ಗ್ರಾಹಕ ಹಿತರಕ್ಷಣಾ ಸಮಿತಿ',
    nameEn: 'Consumer Protection Committee',
    icon: 'ShieldCheck',
    focusKn: 'ಗ್ರಾಹಕ ಜಾಗೃತಿ ಮತ್ತು ಹಿತರಕ್ಷಣಾ ಮಾಹಿತಿ',
    focusEn: 'Consumer awareness and protection information',
    confirmDuplicateNote: true,
  },
  {
    no: 3,
    nameKn: 'ಪರಿಸರ ಸಂರಕ್ಷಣಾ ಸಮಿತಿ',
    nameEn: 'Environment Protection Committee',
    icon: 'Leaf',
    focusKn: 'ಸ್ವಚ್ಛತೆ, ಸಸಿ ನೆಡುವಿಕೆ ಮತ್ತು ಪರಿಸರ ಜಾಗೃತಿ',
    focusEn: 'Cleanliness, greenery, and environmental awareness',
  },
  {
    no: 4,
    nameKn: 'ಸಂಚಾರಿ ಹಿತರಕ್ಷಣಾ ಸಮಿತಿ',
    nameEn: 'Road Users’ Welfare Committee',
    icon: 'Route',
    focusKn: 'ರಸ್ತೆ ಸುರಕ್ಷತೆ ಮತ್ತು ಸಂಚಾರಿ ನಿಯಮಗಳ ಅರಿವು',
    focusEn: 'Road safety and awareness for road users',
  },
  {
    no: 5,
    nameKn: 'ಕಕ್ಷಿದಾರರ ಹಿತರಕ್ಷಣಾ ಸಮಿತಿ',
    nameEn: 'Client Welfare Committee',
    icon: 'Scale',
    focusKn: 'ಕಾನೂನು ಅರಿವು ಮತ್ತು ಕಕ್ಷಿದಾರರಿಗೆ ಮಾರ್ಗದರ್ಶನ',
    focusEn: 'Legal awareness and guidance for clients',
  },
  {
    no: 6,
    nameKn: 'ಸಾಮಾಜಿಕ ಕಾರ್ಯಕರ್ತರ ಸಮಿತಿ',
    nameEn: 'Social Workers Committee',
    icon: 'HeartHandshake',
    focusKn: 'ಸಮುದಾಯ ಸೇವೆ ಮತ್ತು ಸ್ವಯಂಸೇವಾ ಸಮನ್ವಯ',
    focusEn: 'Community service and volunteer coordination',
  },
  {
    no: 7,
    nameKn: 'ಸಾಲಗಾರರ ಹಿತರಕ್ಷಣಾ ಸಮಿತಿ',
    nameEn: 'Borrowers’ Welfare Committee',
    icon: 'Wallet',
    focusKn: 'ಸಾಲ ಸಂಬಂಧಿತ ನಿಯಮಗಳು ಮತ್ತು ಹಕ್ಕುಗಳ ಅರಿವು',
    focusEn: 'Awareness of borrower rules, rights, and guidance',
  },
  {
    no: 8,
    nameKn: 'ಪೋಷಕರ ಹಿತರಕ್ಷಣಾ ಸಮಿತಿ',
    nameEn: 'Parents’ Welfare Committee',
    icon: 'Users',
    focusKn: 'ಶಿಕ್ಷಣ ಮತ್ತು ಪೋಷಕರ ಜಾಗೃತಿ ವಿಷಯಗಳು',
    focusEn: 'Education awareness and parents’ welfare topics',
  },
  {
    no: 9,
    nameKn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಮಿತಿ',
    nameEn: 'Rural Development Committee',
    icon: 'Trees',
    focusKn: 'ಗ್ರಾಮೀಣ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ರೈತರ ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶನ',
    focusEn: 'Rural facilities and farmer information guidance',
  },
  {
    no: 10,
    nameKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಒಕ್ಕೂಟ',
    nameEn: 'Senior Citizens’ Association',
    icon: 'Smile',
    focusKn: 'ಹಿರಿಯ ನಾಗರಿಕರ ಕಲ್ಯಾಣ ಮತ್ತು ಸೌಲಭ್ಯಗಳ ಅರಿವು',
    focusEn: 'Senior citizens’ welfare and public facility awareness',
  },
  {
    no: 11,
    nameKn: 'ನಿವಾಸಿಗಳ ಹಿತರಕ್ಷಣಾ ಸಮಿತಿ',
    nameEn: 'Residents’ Welfare Committee',
    icon: 'Home',
    focusKn: 'ಸ್ಥಳೀಯ ಸಮುದಾಯ ಮತ್ತು ನಾಗರಿಕ ಸೌಲಭ್ಯಗಳ ಜಾಗೃತಿ',
    focusEn: 'Local neighborhood and civic amenity awareness',
  },
  {
    no: 12,
    nameKn: 'ತೆರಿಗೆ ಪಾವತಿದಾರರ ಸಮಿತಿ',
    nameEn: 'Taxpayers’ Committee',
    icon: 'ReceiptText',
    focusKn: 'ತೆರಿಗೆ ಜಾಗೃತಿ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಹಣಕಾಸು ಅರಿವು',
    focusEn: 'Tax awareness and public accountability information',
  },
  {
    no: 13,
    nameKn: 'ಗ್ರಾಹಕ ಹಕ್ಕುಗಳ ಸಮಿತಿ',
    nameEn: 'Consumer Rights Committee',
    icon: 'BookOpenCheck',
    focusKn: 'ಗ್ರಾಹಕ ಹಕ್ಕುಗಳು ಮತ್ತು ದೂರು ಮಾರ್ಗದರ್ಶನ ಅರಿವು',
    focusEn: 'Consumer rights and procedural awareness',
    confirmDuplicateNote: true,
  },
];
