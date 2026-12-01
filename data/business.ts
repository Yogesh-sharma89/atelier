export const business = {
  name: 'Atelier Estates',
  city: 'Palwal, Haryana',
  locality: 'Palwal',
  region: 'Haryana',
  phone: '+919811045210',
  displayPhone: '+91 98110 45210',
  whatsapp: '+919811045210',
  address: 'SCO 14, HUDA Market, Sector 2, Palwal, Haryana 121102',
  description: 'Residential and commercial property guidance in Palwal, shaped around your needs.',
  structuredAddress: { streetAddress: 'SCO 14, HUDA Market, Sector 2', addressLocality: 'Palwal', addressRegion: 'Haryana', postalCode: '121102', addressCountry: 'IN' },
  serviceAreas: [
    { name: 'HUDA Sector 2', detail: 'Ask our team about residential and commercial options in this area.' },
    { name: 'Delhi–Mathura Road · NH-19', detail: 'Tell us what kind of property you are looking for along this route.' },
    { name: 'Prithla Industrial Belt', detail: 'Speak with us about commercial property requirements in Prithla.' },
    { name: 'Omaxe City Palwal', detail: 'Explore your property requirements in Omaxe City with our team.' },
    { name: 'Rasulpur Road', detail: 'Tell us what you are looking for around Rasulpur Road.' },
  ],
  social: { instagram: '', facebook: '' },
  logo: { monogram: 'A', name: 'ATELIER', descriptor: 'ESTATES' },
  accent: '#b58a58',
  verifiedListingSlugs: [] as string[],
} as const

export function getServiceAreaFilterValue(areaName: string) {
  const area = areaName.split(' ·')[0]
  return area.replace(new RegExp(`(?:,\\s*|\\s+)${business.locality}$`, 'i'), '').trim()
}
