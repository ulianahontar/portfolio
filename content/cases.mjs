// Order, colours and images of the case studies (same for both languages).
// Texts live in en.mjs / ua.mjs under `cases`.
// Full-length mobile screens: height in px (at 393 wide) and status-bar colours.
export const screens = {
  'rc-m-home': { h: 3877, sb: '#062653', light: true },
  'rc-m-catalog': { h: 3748, sb: '#062653', light: true },
  'rc-m-filters': { h: 852, sb: '#062653', light: true, start: 54 },
  'rc-m-form': { h: 3014, sb: '#062653', light: true },
  'nova-m-top': { h: 2758, sb: '#F5ECE4', light: false },
  'nova-m-story': { h: 2963, sb: '#FFFAF6', light: false },
  'nova-m-contact': { h: 1534, sb: '#FFFAF6', light: false },
  'nova-m-menu': { h: 852, sb: '#362110', light: true },
};

export default [
  {
    slug: 'parking-app',
    num: '01',
    bg: '#141414', fg: '#F4F5F2', muted: '#A3A39C', accent: '#FF8E39', line: '#3A3A3A',
    card: { type: 'trio', image: 'pv-trio', map: 'pv-map' },
    cover: { type: 'trio', image: 'pv-trio', map: 'pv-map' },
    prototype: 'https://www.figma.com/proto/ubRnj3EPWL0doV047pcigT/Parking-app-case-study?node-id=235-1973&p=f&scaling=scale-down&content-scaling=fixed&starting-point-node-id=235%3A1973&page-id=212%3A1387',
    coded: 'https://parking-app-orpin.vercel.app/',
  },
  {
    slug: 'rc-pto',
    num: '02',
    bg: '#062653', fg: '#FFFFFF', muted: '#B9C2E8', accent: '#FFD600', line: '#2B4A86',
    card: { type: 'image', image: 'rc2-cover', w: 2400, h: 1800, alt: 'MacBook on a dark rock showing the new RC PTO No.1 home page' },
    cover: { type: 'image', image: 'rc2-cover', w: 2400, h: 1800 },
    protos: [
      ['Desktop prototype', 'https://www.figma.com/proto/1XfpQodohpwd7njpMEu27Y/RC-PTO-case-study?node-id=20-4727&page-id=4%3A4&starting-point-node-id=20%3A4727&scaling=scale-down-width&content-scaling=fixed'],
      ['Mobile prototype', 'https://www.figma.com/proto/1XfpQodohpwd7njpMEu27Y/RC-PTO-case-study?node-id=27-8111&page-id=4%3A4&starting-point-node-id=27%3A8111&scaling=scale-down&content-scaling=fixed'],
    ],
  },
  {
    slug: 'nova-sweets',
    num: '03',
    bg: '#362110', fg: '#FFF7EE', muted: '#C9B3A0', accent: '#E9C9A6', glow: '#F2B97A', line: '#5A4130',
    card: { type: 'cut', image: 'nv2-phones', w: 2400, h: 1547, alt: 'Three iPhones with the NOVA Sweets landing' },
    cover: { type: 'cut', image: 'nv2-phones', w: 2400, h: 1547 },
    protos: [['Coded prototype', 'https://novasweets.vercel.app']],
    fonts: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif&display=swap',
  },
];
