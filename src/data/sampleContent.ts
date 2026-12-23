export interface SchemeTemplate {
  id: string;
  deptNo: number;
  category: 'agriculture' | 'welfare' | 'education' | 'health' | 'rural';
  nameKn: string;
  nameEn: string;
  deptKn: string;
  deptEn: string;
  eligibilityKn: string;
  eligibilityEn: string;
  benefitsKn: string;
  benefitsEn: string;
  docsKn: string[];
  docsEn: string[];
  stepsKn: string;
  stepsEn: string;
  officialLinkLabel: string;
  sourceLabelKn: string;
  sourceLabelEn: string;
  lastUpdated: string;
}

export const SAMPLE_SCHEMES: SchemeTemplate[] = [
  {
    id: 'tpl-agri',
    deptNo: 1,
    category: 'agriculture',
    nameKn: 'ಕೃಷಿ ಬೆಂಬಲ ಮಾಹಿತಿ',
    nameEn: 'Agricultural Support Scheme',
    deptKn: 'ಕೃಷಿ ಇಲಾಖೆ',
    deptEn: 'Agriculture Department',
    eligibilityKn: 'ಅಧಿಕೃತ ಇಲಾಖೆ ಮಾರ್ಗಸೂಚಿಯ ಪ್ರಕಾರ ಅರ್ಹತಾ ವಿವರಗಳನ್ನು ಇಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುವುದು.',
    eligibilityEn: 'Official eligibility criteria will be entered after verification from the relevant department.',
    benefitsKn: 'ಯೋಜನೆಯ ಅನುಮೋದಿತ ಸೌಲಭ್ಯಗಳ ಸಂಕ್ಷಿಪ್ತ ವಿವರ.',
    benefitsEn: 'Summary of approved scheme benefits.',
    docsKn: ['ಅಧಿಕೃತ ಗುರುತಿನ ದಾಖಲೆ (ಪರಿಶೀಲನೆಯ ನಂತರ)', 'ಜಮೀನು/ಅರ್ಹತಾ ದಾಖಲೆ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)'],
    docsEn: ['Official identity document (per verified guideline)', 'Land / eligibility document (if applicable)', 'Bank account details (if applicable)'],
    stepsKn: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಲಿಂಕ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳನ್ನು ಇಲ್ಲಿ ನೀಡಲಾಗುವುದು.',
    stepsEn: 'Step-by-step instructions linking to the official government application portal will appear here.',
    officialLinkLabel: 'https://sevasindhu.karnataka.gov.in (placeholder)',
    sourceLabelKn: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಮೂಲ (ಸೇರಿಸಬೇಕಿದೆ)',
    sourceLabelEn: 'Official Government Source (to be linked)',
    lastUpdated: 'Pending verification',
  },
  {
    id: 'tpl-welfare',
    deptNo: 14,
    category: 'welfare',
    nameKn: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಕಲ್ಯಾಣ',
    nameEn: 'Women & Child Welfare Scheme',
    deptKn: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ',
    deptEn: 'Women & Child Development',
    eligibilityKn: 'ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ನಿಯಮಗಳಂತೆ ವಯಸ್ಸು, ಆದಾಯ ಅಥವಾ ಕುಟುಂಬ ಅರ್ಹತೆಯನ್ನು ತೋರಿಸಲಾಗುವುದು.',
    eligibilityEn: 'Verified age, income, or family eligibility criteria will be displayed here.',
    benefitsKn: 'ಕಲ್ಯಾಣ ಸೌಲಭ್ಯ ಮತ್ತು ಸಹಾಯಧನ ವಿವರಗಳು.',
    benefitsEn: 'Welfare benefit and assistance summary.',
    docsKn: ['ಅಧಿಕೃತ ಗುರುತಿನ ಪತ್ರ', 'ನಿವಾಸ ದೃಢೀಕರಣ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)'],
    docsEn: ['Official identity proof', 'Residence proof (if applicable)'],
    stepsKn: 'ಅರ್ಜಿದಾರರು ಸಂಬಂಧಿತ ಇಲಾಖಾ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ವಿವರ ಪರಿಶೀಲಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು.',
    stepsEn: 'Applicants must verify current details directly on the relevant government department portal.',
    officialLinkLabel: 'Official Dept. Portal (to be verified)',
    sourceLabelKn: 'ಸಂಬಂಧಿತ ಇಲಾಖಾ ಪ್ರಕಟಣೆ (ಸೇರಿಸಬೇಕಿದೆ)',
    sourceLabelEn: 'Department Notification (to be linked)',
    lastUpdated: 'Pending verification',
  },
  {
    id: 'tpl-education',
    deptNo: 9,
    category: 'education',
    nameKn: 'ಶಿಕ್ಷಣ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ',
    nameEn: 'Education & Scholarship Support',
    deptKn: 'ಶಾಲಾ ಶಿಕ್ಷಣ ಮತ್ತು ಸಾಕ್ಷರತೆ',
    deptEn: 'School Education & Literacy',
    eligibilityKn: 'ವಿದ್ಯಾರ್ಥಿ ಅರ್ಹತೆ ಮತ್ತು ಕೋರ್ಸ್ ವಿವರಗಳನ್ನು ಅಧಿಕೃತ ಪ್ರಕಟಣೆಯಿಂದ ಸೇರಿಸಲಾಗುವುದು.',
    eligibilityEn: 'Student eligibility and course rules will be added from the official notification.',
    benefitsKn: 'ಶಿಕ್ಷಣ ನೆರವು ಹಾಗೂ ತರಬೇತಿ ಮಾಹಿತಿ.',
    benefitsEn: 'Summary for educational support and training guidance.',
    docsKn: ['ವ್ಯಾಸಂಗ ದೃಢೀಕರಣ ಪತ್ರ', 'ಅಂಕಪಟ್ಟಿ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)'],
    docsEn: ['Study certificate', 'Marks card (if applicable)'],
    stepsKn: 'ಸಂಬಂಧಿತ ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ ಹಂತಗಳನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಲಾಗುವುದು.',
    stepsEn: 'Official scholarship portal application steps will be listed here.',
    officialLinkLabel: 'Official Portal Link (to be verified)',
    sourceLabelKn: 'ಅಧಿಕೃತ ಇಲಾಖಾ ಮೂಲ (ಸೇರಿಸಬೇಕಿದೆ)',
    sourceLabelEn: 'Official Department Source (to be linked)',
    lastUpdated: 'Pending verification',
  },
  {
    id: 'tpl-health',
    deptNo: 13,
    category: 'health',
    nameKn: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ',
    nameEn: 'Health & Family Welfare Program',
    deptKn: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ',
    deptEn: 'Health & Family Welfare',
    eligibilityKn: 'ಆರೋಗ್ಯ ಇಲಾಖೆಯ ಅಧಿಕೃತ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಇಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುವುದು.',
    eligibilityEn: 'Official Health Department eligibility norms will be published here.',
    benefitsKn: 'ಸಾರ್ವಜನಿಕ ಆರೋಗ್ಯ ಮಾರ್ಗದರ್ಶನ ವಿವರಗಳು.',
    benefitsEn: 'Public health guidance information.',
    docsKn: ['ಕುಟುಂಬ/ಗುರುತಿನ ದಾಖಲೆ (ಅನ್ವಯಿಸಿದಲ್ಲಿ)'],
    docsEn: ['Family / identity document (if applicable)'],
    stepsKn: 'ಸಮೀಪದ ಅಧಿಕೃತ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಅಥವಾ ಪೋರ್ಟಲ್ ಮೂಲಕ ಪರಿಶೀಲಿಸಲು ಮಾರ್ಗದರ್ಶನ.',
    stepsEn: 'Guidance to verify directly with the nearest official health center or portal.',
    officialLinkLabel: 'Official Portal Link (to be verified)',
    sourceLabelKn: 'ಆರೋಗ್ಯ ಇಲಾಖೆ ಮೂಲ (ಸೇರಿಸಬೇಕಿದೆ)',
    sourceLabelEn: 'Health Department Source (to be linked)',
    lastUpdated: 'Pending verification',
  },
  {
    id: 'tpl-rural',
    deptNo: 7,
    category: 'rural',
    nameKn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಸೌಲಭ್ಯಗಳು',
    nameEn: 'Rural Development & Amenities',
    deptKn: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್',
    deptEn: 'Rural Development & Panchayat Raj',
    eligibilityKn: 'ಗ್ರಾಮೀಣ ಭಾಗದ ನಾಗರಿಕರಿಗಾಗಿ ಅಧಿಕೃತ ಮಾರ್ಗಸೂಚಿಯ ಪ್ರಕಾರ ಮಾಹಿತಿ ಸೇರಿಸಲಾಗುವುದು.',
    eligibilityEn: 'Official eligibility guidance for rural citizens will be added after verification.',
    benefitsKn: 'ಗ್ರಾಮೀಣ ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಉದ್ಯೋಗ ಅರಿವು ಮಾಹಿತಿ.',
    benefitsEn: 'Summary for rural infrastructure and livelihood awareness.',
    docsKn: ['ಅನ್ವಯಿಸುವ ಅಧಿಕೃತ ದಾಖಲೆಗಳು (ಪರಿಶೀಲನೆಯ ನಂತರ)'],
    docsEn: ['Applicable official documents (post-verification)'],
    stepsKn: 'ಸಂಬಂಧಿತ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ/ತಾಲೂಕು ಅಧಿಕೃತ ಕಚೇರಿಯಲ್ಲಿ ವಿವರ ದೃಢೀಕರಿಸುವ ವಿಧಾನ.',
    stepsEn: 'Steps explaining how to confirm details at the official office or portal.',
    officialLinkLabel: 'Official RDPR Portal (to be verified)',
    sourceLabelKn: 'ಇಲಾಖಾ ಮೂಲ (ಸೇರಿಸಬೇಕಿದೆ)',
    sourceLabelEn: 'Department Source (to be linked)',
    lastUpdated: 'Pending verification',
  },
];

export interface NewsEventItem {
  id: string;
  type: 'news' | 'event' | 'notice' | 'archived';
  titleKn: string;
  titleEn: string;
  dateLabelKn: string;
  dateLabelEn: string;
  venueKn?: string;
  venueEn?: string;
  summaryKn: string;
  summaryEn: string;
}

export const SAMPLE_NEWS: NewsEventItem[] = [
  {
    id: 'n1',
    type: 'notice',
    titleKn: 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ನಿರ್ಮಾಣ ಮತ್ತು ಪರಿಶೀಲನಾ ಹಂತ',
    titleEn: 'Official Website Development & Verification Stage',
    dateLabelKn: 'ಪ್ರಕಟಣೆ',
    dateLabelEn: 'Notice',
    summaryKn: 'ಸಂಘಟನೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಕನ್ನಡ ಮತ್ತು English ಭಾಷೆಗಳಲ್ಲಿ ನಿರ್ಮಾಣವಾಗುತ್ತಿದೆ. ಕಾನೂನು ಮತ್ತು ನೋಂದಣಿ ವಿವರಗಳನ್ನು ಮೂಲ ದಾಖಲೆಗಳಿಂದ ಪರಿಶೀಲಿಸಿದ ನಂತರ ಪ್ರಕಟಿಸಲಾಗುವುದು.',
    summaryEn: 'The bilingual official website is in progress. Legal and registration details will be finalized after verifying original certificates and approved bylaws.',
  },
  {
    id: 'e1',
    type: 'event',
    titleKn: 'ಜನಜಾಗೃತಿ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಮಾಹಿತಿ ಶಿಬಿರ',
    titleEn: 'Public Awareness & Information Guidance Camp',
    dateLabelKn: 'ದಿನಾಂಕ: ಪ್ರಕಟಿಸಬೇಕಿದೆ',
    dateLabelEn: 'Date: To be announced',
    venueKn: 'ಬೆಂಗಳೂರು (ಸ್ಥಳ ದೃಢೀಕರಿಸಬೇಕಿದೆ)',
    venueEn: 'Bengaluru (venue to be confirmed)',
    summaryKn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಕುರಿತು ಮಾಹಿತಿ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನದ ಮಾರ್ಗದರ್ಶನ ಕಾರ್ಯಕ್ರಮ.',
    summaryEn: 'Community awareness session on public schemes and application procedures.',
  },
  {
    id: 'n2',
    type: 'news',
    titleKn: 'ಆರೋಗ್ಯ, ಸ್ವಚ್ಛತೆ ಮತ್ತು ಪರಿಸರ ಜಾಗೃತಿ ಅಭಿಯಾನ',
    titleEn: 'Health, Cleanliness & Environment Awareness Drive',
    dateLabelKn: 'ಸುದ್ದಿ',
    dateLabelEn: 'News',
    summaryKn: 'ಅಧಿಕೃತವಾಗಿ ಪರಿಶೀಲಿಸಿದ ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಫೋಟೋಗಳನ್ನು Admin Dashboard ಮೂಲಕ ಕನ್ನಡ ಹಾಗೂ Englishನಲ್ಲಿ ಪ್ರಕಟಿಸಬಹುದು.',
    summaryEn: 'Verified organizational activities and photographs will be published bilingually through the Admin Dashboard.',
  },
  {
    id: 'a1',
    type: 'archived',
    titleKn: 'ಹಳೆಯ ಪ್ರಕಟಣೆಗಳ ಸಂಗ್ರಹ',
    titleEn: 'Archived Notice',
    dateLabelKn: 'ಸಂಗ್ರಹ',
    dateLabelEn: 'Archive',
    summaryKn: 'ಹಳೆಯ ಸಭೆ ಸೂಚನೆಗಳು ಮತ್ತು ಪ್ರಕಟಣೆಗಳನ್ನು ಇಲ್ಲಿ ಸುಲಭವಾಗಿ ಹುಡುಕಿ ನೋಡಬಹುದು.',
    summaryEn: 'Past meeting notices and announcements remain searchable in the archive.',
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  album: 'awareness' | 'environment' | 'education';
  titleKn: string;
  titleEn: string;
  captionKn: string;
  captionEn: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: '/images/hero-community.jpg',
    album: 'awareness',
    titleKn: 'ಸಾರ್ವಜನಿಕ ಸೇವೆ ಮತ್ತು ಸಮುದಾಯ ಸಂವಾದ',
    titleEn: 'Community Public Service Dialogue',
    captionKn: 'ಸಂಘಟನೆಯ ಅಧಿಕೃತ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡುವವರೆಗೆ ಪ್ರಾತಿನಿಧಿಕ ಚಿತ್ರವನ್ನು ಬಳಸಲಾಗಿದೆ.',
    captionEn: 'Representative image shown until official organization photographs are uploaded.',
  },
  {
    id: 'g2',
    src: '/images/gallery-awareness.jpg',
    album: 'awareness',
    titleKn: 'ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಜನಜಾಗೃತಿ',
    titleEn: 'Information Guidance & Awareness Desk',
    captionKn: 'ಸಾರ್ವಜನಿಕರಿಗೆ ಯೋಜನೆ ಮತ್ತು ಹಕ್ಕುಗಳ ಮಾಹಿತಿ ನೀಡುವ ಆಲ್ಬಮ್ ಚಿತ್ರ.',
    captionEn: 'Album image illustrating a community guidance desk.',
  },
  {
    id: 'g3',
    src: '/images/gallery-health-green.svg',
    album: 'environment',
    titleKn: 'ಸ್ವಚ್ಛತೆ ಮತ್ತು ಪರಿಸರ ಸಂರಕ್ಷಣೆ',
    titleEn: 'Cleanliness & Green Drive',
    captionKn: 'ಪರಿಸರ ಜಾಗೃತಿ ಮತ್ತು ಸಸಿ ನೆಡುವ ಕಾರ್ಯಕ್ರಮಗಳ ಆಲ್ಬಮ್ ಚಿತ್ರ.',
    captionEn: 'Album image for cleanliness and environmental initiatives.',
  },
  {
    id: 'g4',
    src: '/images/gallery-education.svg',
    album: 'education',
    titleKn: 'ಗ್ರಂಥಾಲಯ ಮತ್ತು ಓದು ಕೊಠಡಿ',
    titleEn: 'Library & Reading Room Initiative',
    captionKn: 'ಶಿಕ್ಷಣ, ಗ್ರಂಥಾಲಯ ಮತ್ತು ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ ಕಾರ್ಯಕ್ರಮಗಳ ಆಲ್ಬಮ್ ಚಿತ್ರ.',
    captionEn: 'Album image for reading room and educational activities.',
  },
];

export interface AnnualReportItem {
  id: string;
  fyKn: string;
  fyEn: string;
  titleKn: string;
  titleEn: string;
  typeKn: string;
  typeEn: string;
  statusKn: string;
  statusEn: string;
}

export const SAMPLE_REPORTS: AnnualReportItem[] = [
  {
    id: 'rep-2025-26',
    fyKn: '2025–26 (ಏಪ್ರಿಲ್ 1 – ಮಾರ್ಚ್ 31)',
    fyEn: 'FY 2025–26 (April 1 – March 31)',
    titleKn: 'ವಾರ್ಷಿಕ ಚಟುವಟಿಕೆ ವರದಿ (PDF)',
    titleEn: 'Annual Activity Report (PDF)',
    typeKn: 'ಚಟುವಟಿಕೆ ವರದಿ',
    typeEn: 'Activity Report',
    statusKn: 'ಅಧಿಕೃತ PDF ಅಪ್‌ಲೋಡ್‌ಗೆ ಬಾಕಿ',
    statusEn: 'Pending official PDF upload',
  },
  {
    id: 'rep-aud-2025-26',
    fyKn: '2025–26 (ಏಪ್ರಿಲ್ 1 – ಮಾರ್ಚ್ 31)',
    fyEn: 'FY 2025–26 (April 1 – March 31)',
    titleKn: 'ಲೆಕ್ಕಪರಿಶೋಧಿತ ಹಣಕಾಸು ವರದಿ (PDF)',
    titleEn: 'Audited Financial Statement (PDF)',
    typeKn: 'ಹಣಕಾಸು ವರದಿ',
    typeEn: 'Audited Statement',
    statusKn: 'ಅಧಿಕೃತ PDF ಅಪ್‌ಲೋಡ್‌ಗೆ ಬಾಕಿ',
    statusEn: 'Pending official PDF upload',
  },
  {
    id: 'rep-2024-25',
    fyKn: '2024–25 (ಏಪ್ರಿಲ್ 1 – ಮಾರ್ಚ್ 31)',
    fyEn: 'FY 2024–25 (April 1 – March 31)',
    titleKn: 'ವಾರ್ಷಿಕ ವರದಿ ಸಂಗ್ರಹ (PDF)',
    titleEn: 'Annual Report Archive (PDF)',
    typeKn: 'ಸಂಗ್ರಹ ವರದಿ',
    typeEn: 'Archived Report',
    statusKn: 'ಪರಿಶೀಲಿಸಿ ಸೇರಿಸಬೇಕಿದೆ',
    statusEn: 'To be verified & uploaded',
  },
];
