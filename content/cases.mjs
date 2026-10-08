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
    card: { type: 'phones', images: ['park-map-selected', 'park-map-active', 'park-info'] },
    cover: { type: 'phones', images: ['park-map-selected', 'park-setup'] },
    prototype: 'https://www.figma.com/proto/ubRnj3EPWL0doV047pcigT/Parking-app-case-study?node-id=123-1567&p=f&scaling=scale-down&content-scaling=fixed&starting-point-node-id=123%3A1567&page-id=115%3A2002',
    coded: 'https://parking-app-orpin.vercel.app/',
  },
  {
    slug: 'rc-pto',
    num: '02',
    bg: '#062653', fg: '#FFFFFF', muted: '#B9C2E8', accent: '#FFD600', line: '#2B4A86',
    card: { type: 'browser', images: ['rc-home'] },
    cover: { type: 'laptop', images: ['rc-home'] },
    prototype: '',
  },
  {
    slug: 'nova-sweets',
    num: '03',
    bg: '#362110', fg: '#FFF7EE', muted: '#C9B3A0', accent: '#E9C9A6', glow: '#F2B97A', line: '#5A4130',
    card: { type: 'browser', images: ['nova-home'] },
    cover: { type: 'laptop', images: ['nova-home'] },
    prototype: '',
  },
];
