// Order, colours and images of the case studies (same for both languages).
// Texts live in en.mjs / ua.mjs under `cases`.
export default [
  {
    slug: 'parking-app',
    num: '01',
    bg: '#141414', fg: '#F4F5F2', muted: '#A3A39C', accent: '#FF8E39', line: '#3A3A3A',
    card: { type: 'phones', images: ['park-map-selected', 'park-map-active', 'park-info'] },
    cover: { type: 'phones', images: ['park-map-active', 'park-extend'] },
    prototype: 'https://www.figma.com/proto/ubRnj3EPWL0doV047pcigT/Parking-app-case-study?node-id=71-705&starting-point-node-id=71%3A705&scaling=scale-down&content-scaling=fixed',
  },
  {
    slug: 'rc-pto',
    num: '02',
    bg: '#062653', fg: '#FFFFFF', muted: '#B9C2E8', accent: '#FFD600', line: '#2B4A86',
    card: { type: 'browser', images: ['rc-home'] },
    cover: { type: 'browser', images: ['rc-home'] },
    prototype: '',
  },
  {
    slug: 'nova-sweets',
    num: '03',
    bg: '#362110', fg: '#FFF7EE', muted: '#C9B3A0', accent: '#E9C9A6', line: '#5A4130',
    card: { type: 'browser', images: ['nova-home'] },
    cover: { type: 'browser', images: ['nova-home'] },
    prototype: '',
  },
];
