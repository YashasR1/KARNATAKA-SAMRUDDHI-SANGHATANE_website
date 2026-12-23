export interface HierarchyLevel {
  id: string;
  order: number;
  route: string;
  levelKn: string;
  levelEn: string;
  structureKn: string;
  structureEn: string;
  summaryKn: string;
  summaryEn: string;
}

export const HIERARCHY_LEVELS: HierarchyLevel[] = [
  {
    id: 'state',
    order: 1,
    route: '/state-committee',
    levelKn: 'ರಾಜ್ಯ ಮಟ್ಟ',
    levelEn: 'State Level',
    structureKn: 'ರಾಜ್ಯಾಧ್ಯಕ್ಷರು → ರಾಜ್ಯ ಸಮಿತಿ → ರಾಜ್ಯ ಇಲಾಖಾ ಘಟಕಗಳು',
    structureEn: 'State President → State Committee → State Department Units',
    summaryKn: 'ಸಂಘಟನೆಯ ರಾಜ್ಯ ಮಟ್ಟದ ಅಧಿಕೃತ ಪದಾಧಿಕಾರಿಗಳು ಮತ್ತು ಸಮನ್ವಯ ಘಟಕಗಳು.',
    summaryEn: 'State-level official office-bearers and coordinating units of the organization.',
  },
  {
    id: 'district',
    order: 2,
    route: '/district-committees',
    levelKn: 'ಜಿಲ್ಲಾ ಮಟ್ಟ',
    levelEn: 'District Level',
    structureKn: 'ಜಿಲ್ಲಾ ಅಧ್ಯಕ್ಷರು/ಸಂಯೋಜಕರು → ಜಿಲ್ಲಾ ಸಮಿತಿ → ಜಿಲ್ಲಾ ಇಲಾಖಾ ಘಟಕಗಳು',
    structureEn: 'District President / Coordinator → District Committee → District Department Units',
    summaryKn: 'ಜಿಲ್ಲಾವಾರು ಸ್ವಯಂಸೇವಾ ಸಮಿತಿ ವಿವರಗಳು ಮತ್ತು ಇಲಾಖಾ ಸಂಯೋಜಕರು.',
    summaryEn: 'District-wise voluntary committee details and department coordinators.',
  },
  {
    id: 'taluk',
    order: 3,
    route: '/taluk-committees',
    levelKn: 'ತಾಲೂಕು ಮಟ್ಟ',
    levelEn: 'Taluk Level',
    structureKn: 'ತಾಲೂಕು ಅಧ್ಯಕ್ಷರು/ಸಂಯೋಜಕರು → ತಾಲೂಕು ಸಮಿತಿ → ತಾಲೂಕು ಇಲಾಖಾ ಘಟಕಗಳು',
    structureEn: 'Taluk President / Coordinator → Taluk Committee → Taluk Department Units',
    summaryKn: 'ತಾಲೂಕುವಾರು ಸಂಘಟನಾ ಸಮಿತಿ ಮತ್ತು ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶನ ಘಟಕಗಳು.',
    summaryEn: 'Taluk-wise organizational committees and local guidance units.',
  },
  {
    id: 'hobli',
    order: 4,
    route: '/hobli-committees',
    levelKn: 'ಹೋಬಳಿ ಮಟ್ಟ',
    levelEn: 'Hobli Level',
    structureKn: 'ಹೋಬಳಿ ಸಂಯೋಜಕರು → ಹೋಬಳಿ ಸಮಿತಿ → ಹೋಬಳಿ ಇಲಾಖಾ ಘಟಕಗಳು',
    structureEn: 'Hobli Coordinator → Hobli Committee → Hobli Department Units',
    summaryKn: 'ಹೋಬಳಿ ಮಟ್ಟದ ಸ್ವಯಂಸೇವಾ ಸಮಿತಿ ಮತ್ತು ಸಮನ್ವಯ ವಿವರಗಳು.',
    summaryEn: 'Hobli-level voluntary committee and coordination details.',
  },
  {
    id: 'gp',
    order: 5,
    route: '/gram-panchayat-committees',
    levelKn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮಟ್ಟ',
    levelEn: 'Gram Panchayat Level',
    structureKn: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮಟ್ಟದ ಸಂಘಟನಾ ಪ್ರತಿನಿಧಿಗಳು → ಇಲಾಖಾವಾರು ಪ್ರತಿನಿಧಿಗಳು',
    structureEn: 'GP-level Organization Representatives → Department-wise Representatives',
    summaryKn: 'ಸಂಘಟನೆಯ ಆಂತರಿಕ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮಟ್ಟದ ಸ್ವಯಂಸೇವಾ ಪ್ರತಿನಿಧಿಗಳು (ಸರ್ಕಾರಿ ಹುದ್ದೆಗಳಲ್ಲ).',
    summaryEn: 'Internal voluntary organization representatives at GP level (not government posts).',
  },
  {
    id: 'village',
    order: 6,
    route: '/village-representatives',
    levelKn: 'ಗ್ರಾಮ ಮಟ್ಟ',
    levelEn: 'Village Level',
    structureKn: 'ಗ್ರಾಮ ಮಟ್ಟದ ಸಾರ್ವಜನಿಕ ಸೇವಾ ಪ್ರತಿನಿಧಿ',
    structureEn: 'Village-level organization representative',
    summaryKn: 'ಗ್ರಾಮವಾರು ಸಾರ್ವಜನಿಕ ಮಾಹಿತಿ ಮತ್ತು ಸ್ವಯಂಸೇವಾ ಸಂಪರ್ಕ ಪ್ರತಿನಿಧಿಗಳು.',
    summaryEn: 'Village-wise public information and voluntary contact representatives.',
  },
];

export interface CommitteeDesignation {
  no: number;
  titleKn: string;
  titleEn: string;
  roleKn: string;
  roleEn: string;
}

export const COMMITTEE_DESIGNATIONS: CommitteeDesignation[] = [
  { no: 1, titleKn: 'ಅಧ್ಯಕ್ಷರು', titleEn: 'President', roleKn: 'ಸಮಿತಿಯ ನೇತೃತ್ವ', roleEn: 'Chairperson' },
  { no: 2, titleKn: 'ಕಾರ್ಯಾಧ್ಯಕ್ಷರು', titleEn: 'Working President', roleKn: 'ಕಾರ್ಯನಿರ್ವಹಣಾ ಸಮನ್ವಯ', roleEn: 'Operational coordination' },
  { no: 3, titleKn: 'ಉಪಾಧ್ಯಕ್ಷರು', titleEn: 'Vice President', roleKn: 'ಅಧ್ಯಕ್ಷರಿಗೆ ಸಹಾಯ', roleEn: 'Support to President' },
  { no: 4, titleKn: 'ಪ್ರಧಾನ ಕಾರ್ಯದರ್ಶಿ', titleEn: 'General Secretary', roleKn: 'ದಾಖಲೆ, ಸಭೆ ಮತ್ತು ಸಂವಹನ', roleEn: 'Records, meetings and communication' },
  { no: 5, titleKn: 'ಸಂಘಟನಾ ಕಾರ್ಯದರ್ಶಿ', titleEn: 'Organizing Secretary', roleKn: 'ಸಂಘಟನಾ ವಿಸ್ತರಣೆ', roleEn: 'Organization development' },
  { no: 6, titleKn: 'ಸಹ ಕಾರ್ಯದರ್ಶಿ', titleEn: 'Joint Secretary', roleKn: 'ಕಾರ್ಯದರ್ಶಿಗೆ ಸಹಾಯ', roleEn: 'Support' },
  { no: 7, titleKn: 'ಖಜಾಂಚಿ', titleEn: 'Treasurer', roleKn: 'ಹಣಕಾಸು ದಾಖಲೆ', roleEn: 'Financial records' },
  { no: 8, titleKn: 'ಸಹ ಖಜಾಂಚಿ', titleEn: 'Assistant Treasurer', roleKn: 'ಹಣಕಾಸು ಸಹಾಯ', roleEn: 'Financial assistance' },
  { no: 9, titleKn: 'ಕಾರ್ಯಕಾರಿ ಸದಸ್ಯರು', titleEn: 'Executive Members', roleKn: 'ಸಮಿತಿಯ ನಿರ್ಣಯ ಮತ್ತು ಕಾರ್ಯಗಳು', roleEn: 'Committee duties' },
];
