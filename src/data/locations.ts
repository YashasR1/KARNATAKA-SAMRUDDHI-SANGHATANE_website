/** Illustrative cascading location tree for Phase 1 UI preview only.
 *  Full official Karnataka State -> District -> Taluk -> Hobli -> GP -> Village dataset loads in Phase 3. */
export interface LocationNode {
  code: string;
  nameKn: string;
  nameEn: string;
  children?: LocationNode[];
}

export const DEMO_LOCATIONS: LocationNode[] = [
  {
    code: 'KA',
    nameKn: 'ಕರ್ನಾಟಕ',
    nameEn: 'Karnataka',
    children: [
      {
        code: 'BLR-U',
        nameKn: 'ಬೆಂಗಳೂರು ನಗರ',
        nameEn: 'Bengaluru Urban',
        children: [
          {
            code: 'BLR-E',
            nameKn: 'ಬೆಂಗಳೂರು ಪೂರ್ವ',
            nameEn: 'Bengaluru East',
            children: [
              {
                code: 'BDR',
                nameKn: 'ಬಿದರಹಳ್ಳಿ ಹೋಬಳಿ',
                nameEn: 'Bidarahalli Hobli',
                children: [
                  {
                    code: 'KND-GP',
                    nameKn: 'ಕೊನದಾಸಪುರ ಗ್ರಾ.ಪಂ.',
                    nameEn: 'Konadasapura GP',
                    children: [
                      { code: 'KND-V', nameKn: 'ಕೊನದಾಸಪುರ', nameEn: 'Konadasapura' },
                      { code: 'BDR-V', nameKn: 'ಬಿದರಹಳ್ಳಿ', nameEn: 'Bidarahalli' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            code: 'BLR-S',
            nameKn: 'ಬೆಂಗಳೂರು ದಕ್ಷಿಣ',
            nameEn: 'Bengaluru South',
            children: [
              {
                code: 'KGN',
                nameKn: 'ಕೆಂಪೇಗೌಡ ನಗರ ವಲಯ',
                nameEn: 'Kempegowda Nagar Zone',
                children: [
                  {
                    code: 'KGN-W',
                    nameKn: 'ವಾರ್ಡ್ / ಸ್ಥಳೀಯ ಘಟಕ',
                    nameEn: 'Local Unit',
                    children: [
                      { code: 'KGN-L1', nameKn: 'ಕೆಂಪೇಗೌಡ ನಗರ', nameEn: 'Kempegowda Nagar' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        code: 'MYS',
        nameKn: 'ಮೈಸೂರು',
        nameEn: 'Mysuru',
        children: [
          {
            code: 'MYS-T',
            nameKn: 'ಮೈಸೂರು ತಾಲೂಕು',
            nameEn: 'Mysuru Taluk',
            children: [
              {
                code: 'JAY',
                nameKn: 'ಜಯಪುರ ಹೋಬಳಿ',
                nameEn: 'Jayapura Hobli',
                children: [
                  {
                    code: 'JAY-GP',
                    nameKn: 'ಜಯಪುರ ಗ್ರಾ.ಪಂ.',
                    nameEn: 'Jayapura GP',
                    children: [
                      { code: 'JAY-V', nameKn: 'ಜಯಪುರ', nameEn: 'Jayapura' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        code: 'BGM',
        nameKn: 'ಬೆಳಗಾವಿ',
        nameEn: 'Belagavi',
        children: [
          {
            code: 'BGM-T',
            nameKn: 'ಬೆಳಗಾವಿ ತಾಲೂಕು',
            nameEn: 'Belagavi Taluk',
            children: [
              {
                code: 'KKT',
                nameKn: 'ಕಾಕತಿ ಹೋಬಳಿ',
                nameEn: 'Kakati Hobli',
                children: [
                  {
                    code: 'KKT-GP',
                    nameKn: 'ಕಾಕತಿ ಗ್ರಾ.ಪಂ.',
                    nameEn: 'Kakati GP',
                    children: [
                      { code: 'KKT-V', nameKn: 'ಕಾಕತಿ', nameEn: 'Kakati' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
