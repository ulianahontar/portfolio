// CV content in both languages. The PDFs in public/cv/ are rendered from these pages
// with `python3 tools/cv_pdf.py` (run it after editing this file, then rebuild).
export const phone = '+380 (68) 410 01 45';

export default {
  en: {
    file: 'Uliana-Hontar-CV.pdf',
    role: 'Junior UI/UX Designer',
    location: 'Lviv, Ukraine / Remote',
    labels: { profile: 'Profile', projects: 'Selected projects', experience: 'Experience', education: 'Education', skills: 'Skills', languages: 'Languages', portfolio: 'Full case studies', view: 'View case' },
    profile: 'Junior UI/UX designer who came to design from working with people. I turn messy briefs into clear flows and interfaces in Figma, using AI to move faster and checking every result myself.',
    projects: [
      ['Parking App', 'Mobile app · 2026', 'From 60+ wireframes to paying from one screen. Tested with 4 drivers.', 'parking-app', { img: 'parking.png', mobile: true, a: '50% 0%', b: '50% 100%', c: '50% 32%' }],
      ['RC PTO No.1', 'Website redesign · Course project · Real client · 2026', '23 menu items → 7 clear sections and a filterable profession catalog.', 'rc-pto', { img: 'rcpto.png', a: '50% 48%', b: '50% 34%', c: '22% 30%' }],
      ['NOVA Sweets', 'B2B landing page · 2026', 'B2B landing page for a dessert gift brand, designed end to end from a brief.', 'nova-sweets', { img: 'nova.png', a: '0% 0%', b: '6% 18%', c: '4% 22%' }],
    ],
    experience: [
      ['Apr — Sep 2026', 'UI/UX Designer · course projects', 'Projector Institute', ['Designed 3 end-to-end projects: a mobile app, a website redesign and a B2B landing page', 'Worked from a real client brief: kick-off call and final presentation']],
      ['2024 — 2026', 'Sales & Communication Specialist', 'Independent online projects', ['Talked to clients every day and handled their objections', 'Coordinated a team for 9 months: onboarding and quality control']],
    ],
    education: [
      ['2026', 'UI/UX Design Beginning', 'Projector Institute', 'with honours'],
      ['2025 — now', 'Finance, Banking, Insurance and Stock Market', 'Odesa I. I. Mechnikov National University'],
    ],
    skills: [
      ['UX & research', ['Brief analysis', 'UX audit', 'Usability tests', 'Competitor analysis', 'Audience analysis', 'Desk research', 'User personas', 'User scenarios', 'Problem framing', 'Heuristic evaluation', 'Value proposition', 'Prioritization']],
      ['UX & structure', ['Information architecture', 'User flows', 'Sitemaps', 'Task flows', 'Navigation & content structure', 'Edge cases & error states', 'UX writing basics', 'Accessibility basics', 'CRO basics', 'Design rationale']],
      ['Interface', ['Sketching', 'Wireframing', 'Lo-fi → hi-fi wireframes', 'Prototyping', 'Visual hierarchy', 'Typography', 'Color', 'Grids & layout', 'Responsive design', 'Mobile UI', 'Web & landing pages', 'Forms']],
      ['Systems', ['Components & variants', 'Auto Layout', 'UI kits', 'Design systems basics', 'Styles & tokens (learning)']],
      ['AI workflow', ['AI prototyping', 'Vibe coding', 'AI-assisted research'], 'accent'],
      ['Collaboration', ['Client communication', 'Presenting design work', 'Iterating on feedback']],
      ['Tools', ['Figma', 'FigJam', 'Figma Make', 'Claude', 'ChatGPT', 'Notion']],
    ],
    languages: [['Ukrainian', 'Native'], ['English', 'B2']],
  },
};
