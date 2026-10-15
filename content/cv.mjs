// CV content in both languages. The PDFs in public/cv/ are rendered from these pages
// with `python3 tools/cv_pdf.py` (run it after editing this file, then rebuild).
export const phone = '+380 (68) 410 01 45';

export default {
  en: {
    file: 'Uliana-Hontar-CV.pdf',
    role: 'Junior UI/UX Designer',
    location: 'Lviv, Ukraine',
    pills: ['Messy', 'brief', '→', 'clear UI'],
    labels: { profile: 'Profile', projects: 'Selected projects', experience: 'Experience', education: 'Education', skills: 'Skills', languages: 'Languages', portfolio: 'Full case studies', view: 'View case' },
    profile: 'Junior UI/UX designer who came to design from working with people. I turn messy briefs into clear flows and interfaces in Figma, using AI to move faster and checking every result myself.',
    projects: [
      ['Parking App', 'Mobile app · 2026', 'A parking app: from 60+ wireframes to paying from one screen. Usability test with 4 drivers. My own Figma prototype; the variables version and the coded PWA built with AI.', 'parking-app'],
      ['RC PTO No.1', 'Website redesign · Course project · Real client · 2026', 'Redesign of a vocational centre website: from 23 menu items to 7 sections and a filterable profession catalog. UX audit done with AI; the structure decisions are mine.', 'rc-pto'],
      ['NOVA Sweets', 'B2B landing page · 2026', 'A landing page that names the offer and the buyer in one line.', 'nova-sweets'],
    ],
    experience: [
      ['Apr — Sep 2026', 'UI/UX Designer · course projects', 'Projector Institute', ['Designed 3 projects end to end: a mobile app, a website redesign and a B2B landing page', 'Every stage reviewed by a curator and reworked on feedback', 'Worked from a real client brief: group kick-off call and final presentation']],
      ['2024 — 2026', 'Sales & Communication Specialist', 'Independent online projects', ['Talked to clients every day and handled their objections', 'Coordinated a team for 9 months: onboarding and quality control']],
    ],
    education: [
      ['2026', 'UI/UX Design Beginning', 'Projector Institute', 'with honours'],
      ['2025 — now', 'Finance, Banking, Insurance and Stock Market', 'Odesa I. I. Mechnikov National University'],
    ],
    skills: [
      ['UX & structure', ['Brief analysis', 'UX audit', 'Information architecture', 'User flows', 'Usability tests']],
      ['Interface', ['Sketching', 'Wireframing', 'Prototyping', 'Visual hierarchy', 'Typography', 'Responsive design']],
      ['Systems', ['Components & variants', 'Auto Layout', 'UI kits']],
      ['AI workflow', ['AI prototyping', 'Vibe coding', 'AI-assisted research'], 'accent'],
      ['Tools', ['Figma', 'FigJam', 'Figma Make', 'Claude', 'ChatGPT', 'Notion']],
    ],
    languages: [['Ukrainian', 'Native'], ['English', 'B1+']],
  },
};
