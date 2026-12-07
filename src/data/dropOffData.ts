/**
 * Bengaluru e-waste drop-off points and civic contacts.
 * Checked December 2026. Hours and numbers can change, so the UI asks users to call before going.
 *
 * Sources:
 *  - Zolopik centres: zolopik.com
 *  - E-Waste Social / Hulladek collection points: hulladek.in/locations
 *  - E-Scrappy Recyclers: escrappyrecyclers.com
 *  - City corporation control rooms + 1533: Greater Bengaluru Authority (@GBA_office) posts;
 *    North control room: The Bengaluru Live (Nov 2026)
 *  - Waste WhatsApp 9448197197: Deccan Herald / BBMP
 *  - KSPCB Bengaluru City office: kspcb.karnataka.gov.in/contact-us-0
 *  - Area → corporation: Wikipedia pages for the five Bengaluru city corporations
 * Coordinates are approximate locality centres, used only to sort by distance.
 */

export type CorporationId = 'central' | 'north' | 'south' | 'east' | 'west';

export interface Corporation {
  id: CorporationId;
  name: string;
  mobile: string; // control room mobile / WhatsApp
  landlines: string[];
}

export const CORPORATIONS: Record<CorporationId, Corporation> = {
  central: { id: 'central', name: 'Bengaluru Central City Corporation', mobile: '94806 85702', landlines: ['080-2297 5803'] },
  north: { id: 'north', name: 'Bengaluru North City Corporation', mobile: '94806 85705', landlines: ['080-2297 5936', '080-2363 6671'] },
  south: { id: 'south', name: 'Bengaluru South City Corporation', mobile: '94806 85704', landlines: ['080-2656 6362'] },
  east: { id: 'east', name: 'Bengaluru East City Corporation', mobile: '94806 85706', landlines: ['080-2851 2300'] },
  west: { id: 'west', name: 'Bengaluru West City Corporation', mobile: '94806 85703', landlines: ['080-2356 1692', '080-2346 3366'] },
};

export const CITY_HELPLINES = {
  gba: '1533', // GBA / BBMP 24x7 toll-free
  civicWhatsApp: '94806 85700',
  wasteWhatsApp: '94481 97197', // waste complaints with photo + location
  kspcb: { name: 'KSPCB, Bengaluru City office', phone: '080-2322 8864', email: 'seoc@kspcb.gov.in', address: 'Nisarga Bhavana, 3rd Floor, Thimmaiah Road, 7th D Main, Shivanagar, Bengaluru 560079' },
};

export interface Area {
  name: string;
  lat: number;
  lng: number;
  /** First entry is the main corporation; a second means the area is split between two. */
  corp: CorporationId[];
}

export const AREAS: Area[] = [
  // West
  { name: 'Mathikere', lat: 13.0336, lng: 77.564, corp: ['west'] },
  { name: 'Peenya', lat: 13.0285, lng: 77.5197, corp: ['west'] },
  { name: 'Basaveshwaranagar', lat: 12.993, lng: 77.539, corp: ['west'] },
  { name: 'Nagarbhavi', lat: 12.96, lng: 77.511, corp: ['west'] },
  { name: 'Kengeri', lat: 12.908, lng: 77.485, corp: ['west'] },
  { name: 'Malleshwaram', lat: 13.0035, lng: 77.57, corp: ['west', 'central'] },
  { name: 'Rajajinagar', lat: 12.991, lng: 77.552, corp: ['west', 'central'] },
  { name: 'Yeshwanthpur', lat: 13.028, lng: 77.54, corp: ['west', 'north'] },
  // North
  { name: 'Hebbal', lat: 13.0358, lng: 77.597, corp: ['north'] },
  { name: 'Yelahanka', lat: 13.1007, lng: 77.5963, corp: ['north'] },
  { name: 'Nagavara', lat: 13.044, lng: 77.619, corp: ['north'] },
  { name: 'HBR Layout', lat: 13.035, lng: 77.632, corp: ['north'] },
  { name: 'Kalyan Nagar', lat: 13.028, lng: 77.64, corp: ['north'] },
  { name: 'Banaswadi', lat: 13.014, lng: 77.651, corp: ['north'] },
  // Central
  { name: 'Indiranagar', lat: 12.9784, lng: 77.6408, corp: ['central'] },
  { name: 'Shivajinagar', lat: 12.9857, lng: 77.6057, corp: ['central'] },
  { name: 'Cox Town', lat: 12.999, lng: 77.62, corp: ['central'] },
  { name: 'Chamarajpet', lat: 12.96, lng: 77.564, corp: ['central'] },
  // South
  { name: 'Jayanagar', lat: 12.925, lng: 77.5938, corp: ['south'] },
  { name: 'JP Nagar', lat: 12.9063, lng: 77.5857, corp: ['south'] },
  { name: 'BTM Layout', lat: 12.9166, lng: 77.6101, corp: ['south'] },
  { name: 'Koramangala', lat: 12.9352, lng: 77.6245, corp: ['south'] },
  { name: 'HSR Layout', lat: 12.9116, lng: 77.6474, corp: ['south'] },
  { name: 'Banashankari', lat: 12.9255, lng: 77.5468, corp: ['south'] },
  { name: 'Bommanahalli', lat: 12.903, lng: 77.624, corp: ['south'] },
  // East
  { name: 'Whitefield', lat: 12.9698, lng: 77.75, corp: ['east'] },
  { name: 'Kadugodi', lat: 12.9976, lng: 77.76, corp: ['east'] },
  { name: 'Marathahalli', lat: 12.9569, lng: 77.7011, corp: ['east'] },
  { name: 'KR Puram', lat: 13.007, lng: 77.696, corp: ['east'] },
  { name: 'Mahadevapura', lat: 12.991, lng: 77.688, corp: ['east'] },
  { name: 'Bellandur', lat: 12.926, lng: 77.6762, corp: ['east'] },
];

export interface DropPoint {
  name: string;
  operator: string;
  address: string;
  hours?: string;
  phones: string[];
  lat: number;
  lng: number;
  note?: string;
}

export const DROP_POINTS: DropPoint[] = [
  {
    name: 'Zolopik e-waste collection centre',
    operator: 'Zolopik',
    address: 'No 58, 22nd Main Road, Marenahalli, J.P. Nagar 2nd Phase, Bengaluru 560078',
    hours: 'Mon–Sat, 9 am – 5 pm',
    phones: ['97434 40440', '88841 22253'],
    lat: 12.913, lng: 77.59,
    note: 'Also offers free pickup in many areas',
  },
  {
    name: 'Zolopik recycling facility',
    operator: 'Zolopik',
    address: '7 A-1, off Whitefield Main Road, Kadugodi Colony, Kadugodi, Bengaluru 560067',
    hours: '10 am – 6 pm',
    phones: ['97434 40440', '88841 22253'],
    lat: 12.9976, lng: 77.76,
  },
  {
    name: 'E-Waste Social collection point',
    operator: 'E-Waste Social / Hulladek',
    address: 'No. 3, 2nd Floor, Clarke Wood Road, Richards Town, Bengaluru 560005',
    phones: ['99030 28800'],
    lat: 13.001, lng: 77.621,
  },
  {
    name: 'All India Women’s Conference (Bangalore Branch)',
    operator: 'E-Waste Social / Hulladek collection point',
    address: '67, 7th ‘C’ Main Road, Corporation Layout, 4th ‘T’ Block, Jayanagar, Bengaluru 560041',
    phones: ['99030 28800'],
    lat: 12.927, lng: 77.59,
  },
  {
    name: 'HKBK College of Engineering',
    operator: 'E-Waste Social / Hulladek collection point',
    address: 'No. 22/1, opposite Manyata Tech Park Road, Nagavara, Bengaluru 560045',
    phones: ['99030 28800'],
    lat: 13.047, lng: 77.62,
  },
  {
    name: 'E-Scrappy Recyclers',
    operator: 'E-Scrappy Recyclers',
    address: '#106, Byraveshwara Industrial Estate, Andrahalli Main Road, Peenya 2nd Stage, Bengaluru 560091',
    phones: ['1800 572 9298', '99809 97863'],
    lat: 13.008, lng: 77.505,
    note: 'Toll-free number; pickup available',
  },
];

/** Straight-line distance in km. */
export function distanceKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Above this straight-line distance we push the civic contact first. */
export const FAR_KM = 6;
