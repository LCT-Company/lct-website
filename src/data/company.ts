// Company facts used across the site. Change them here only.
export const company = {
  domain: 'https://lct-eg.com',
  email: 'info@lct-eg.com',
  commercialRegister: '314319',
  taxRegistration: '774-155-094',
  // D-U-N-S Number from Dun & Bradstreet, issued 2026-12-20 (structured data only).
  duns: '849222875',
  year: '2026',
  foundingDate: '2026-10',
  mapsUrl: 'https://maps.app.goo.gl/A37PvntYMMDzw6JT6',
  // Structured address for search engines (JSON-LD). The visible address text is in src/i18n.
  address: {
    streetAddress: '4 El Obour Buildings, Office B1, 7th Floor, Apt. 5, Salah Salem, Heliopolis',
    addressLocality: 'Cairo',
    addressCountry: 'EG',
  },
} as const;
