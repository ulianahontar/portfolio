// CV content for the /cv/ page. public/cv/Uliana-Hontar-CV.pdf is printed from this page: python3 tools/cv_pdf.py
// (Nov 2026: replaced the Figma export with the edited CV text.)
export const phone = '+380 (68) 410 01 45';

export default {
  en: {
    file: 'Uliana-Hontar-CV.pdf',
    role: 'Junior UI/UX Designer',
    location: 'Lviv, Ukraine / Remote',
    labels: { profile: 'Profile', projects: 'Selected projects', experience: 'Experience', education: 'Education', skills: 'Skills', languages: 'Languages', portfolio: 'Full case studies', view: 'View case' },
    profile: 'Junior UI/UX designer who came to design from online sales. Talking to clients every day taught me to look at a product through the buyer’s eyes, and I bring that into user flows, structure and interfaces in Figma. Looking for a junior UI/UX or product design role and freelance projects, remote or in Lviv.',
    projects: [
      ['Parking App', 'Mobile app · Course project · 2026', [
        'Designed an iOS app for paid parking end to end: brief, user flows, 60+ wireframes, visual system and 49 hi-fi screens.',
        'Built the interactive prototype in Figma myself; the project also has a coded web prototype.',
        'Ran usability testing with 4 drivers. Key finding: a driver who doesn’t speak English mistook paying a fine for paying for parking, so an English-only interface is a barrier for part of the audience.',
      ], 'parking-app'],
      ['RC PTO No.1', 'Website redesign · Course project for a real client · 2026', [
        'Took part in the briefing and the final presentation with the client’s representative; the client chose my redesign from the group’s work.',
        'Reworked it after a UX audit: new information architecture (23 top-level menu items → 7 sections), user flows, a profession catalog with filters and an application form.',
        'Designed a responsive version (desktop + mobile) and a design system: colours, 14 text styles and components.',
      ], 'rc-pto'],
      ['NOVA Sweets', 'B2B landing page · Concept · 2026', [
        'Concept B2B website for a premium sugar-free confectionery brand; defined the business model first (prices, minimum order, discounts, delivery, payment terms) so every section answers a buyer’s question.',
        'UI kit in Figma: colour, spacing and radius variables, text styles and reusable components (buttons, inputs, cards, header).',
        'Built the site with AI tools and published it on Vercel: responsive design, an interactive box builder and a 3D box made in Spline.',
      ], 'nova-sweets'],
    ],
    experience: [
      ['2024–26', 'Sales & Communication Specialist', 'Independent online projects', ['Talked to clients every day and handled their objections', 'Coordinated a team for 9 months: onboarding and quality control']],
    ],
    education: [
      ['2026', 'UI/UX Design course', 'Projector Institute', 'certificate with honours'],
      ['2025–now', 'Finance, Banking, Insurance and Stock Market', 'Odesa I. I. Mechnikov National University'],
    ],
    skills: [
      ['Research', ['UX audit', 'Usability testing', 'Competitor analysis', 'Audience analysis', 'User personas', 'Brief analysis']],
      ['Strategy', ['Problem framing', 'Value proposition', 'Prioritization', 'CRO basics']],
      ['UX', ['Information architecture', 'User flows', 'Sitemaps', 'Wireframing', 'Prototyping', 'Edge cases & error states', 'UX writing basics', 'Accessibility']],
      ['UI', ['Sketching', 'Visual hierarchy', 'Typography & color', 'Grids & layout', 'Responsive design', 'Mobile UI', 'Web & landing pages', 'Interface states', 'Auto Layout', 'Components & variables', 'UI kits & design systems']],
      ['Collaboration', ['Client communication', 'Presenting design work', 'Iterating on feedback', 'Design rationale']],
      ['Tools', ['Figma', 'FigJam', 'Figma Make', 'Spline', 'Claude', 'Claude Code', 'ChatGPT', 'GitHub', 'Notion', 'Vercel']],
      ['AI', ['AI-assisted prototyping (Claude, Claude Code)', 'Vibe coding', 'AI-assisted research'], 'accent'],
    ],
    languages: [['Ukrainian', 'Native'], ['English', 'B2']],
  },
};
