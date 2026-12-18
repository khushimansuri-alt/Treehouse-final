export const CAMPUS_CONFIG = {
  virar: {
    slug: 'virar',
    name: 'Tree House High School, Virar',
    shortName: 'Virar (CBSE)',
    city: 'Mumbai',
    board: 'CBSE',
    email: 'virarinfo@treehousehighschool.com',
    phone: '8291116885',
    whatsapp: '918291116885',
    lat: 19.4559,
    lng: 72.8114,
  },
  vasai: {
    slug: 'vasai',
    name: 'Tree House High School, Vasai',
    shortName: 'Vasai (ICSE)',
    city: 'Mumbai',
    board: 'ICSE',
    email: 'vasai@treehousehighschool.com',
    phone: '8779366179',
    whatsapp: '918779366179',
    lat: 19.3919,
    lng: 72.8397,
  },
  karvenagar: {
    slug: 'karvenagar',
    name: 'Tree House High School, Karvenagar',
    shortName: 'Karvenagar (ICSE)',
    city: 'Pune',
    board: 'ICSE',
    email: 'infokarvenagar@treehousehighschool.com',
    phone: '9136962700',
    whatsapp: '919136962700',
    lat: 18.4886,
    lng: 73.8105,
  },
  kondhwa: {
    slug: 'kondhwa',
    name: 'Tree House High School, Kondhwa',
    shortName: 'Kondhwa (IGCSE)',
    city: 'Pune',
    board: 'IGCSE',
    email: 'punekondhwa@treehousehighschool.com',
    phone: '9136962761',
    whatsapp: '919136962761',
    lat: 18.4695,
    lng: 73.8891,
  },
  shewalewadi: {
    slug: 'shewalewadi',
    name: 'Tree House High School, Shewalewadi',
    shortName: 'Shewalewadi (Pune)',
    city: 'Pune',
    board: 'Proposed ICSE',
    email: 'thhsmanjri@gmail.com',
    phone: '9136962795',
    whatsapp: '919136962795',
    lat: 18.4945,
    lng: 73.9685,
  },
  'baroda-gseb': {
    slug: 'baroda-gseb',
    name: 'Tree House High School, Baroda (GSEB)',
    shortName: 'Baroda (GSEB)',
    city: 'Vadodara',
    board: 'GSEB & NIOS',
    email: 'vadodaragseb@treehousehighschool.com',
    phone: '9023709648',
    whatsapp: '919023709648',
    lat: 22.2736,
    lng: 73.1538,
  },
  'baroda-cbse': {
    slug: 'baroda-cbse',
    name: 'Tree House High School, Baroda (CBSE)',
    shortName: 'Baroda (CBSE)',
    city: 'Vadodara',
    board: 'CBSE',
    email: 'treehousehighschoolcbse@gmail.com',
    phone: '9136002772',
    whatsapp: '919136002772',
    lat: 22.2812,
    lng: 73.1604,
  },
};

export function getCampusConfig(identifier) {
  if (!identifier) return CAMPUS_CONFIG.virar;
  const key = identifier.toLowerCase();
  if (CAMPUS_CONFIG[key]) return CAMPUS_CONFIG[key];
  return (
    Object.values(CAMPUS_CONFIG).find(
      (c) =>
        c.shortName.toLowerCase() === key ||
        c.name.toLowerCase() === key
    ) || CAMPUS_CONFIG.virar
  );
}
