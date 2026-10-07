// All English text on the site.
// Change words freely — keep the quotes and commas around them.
// In headlines, the part after ‖ is shown in grey.

export default {
  lang: 'en',
  ui: {
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    allWork: 'All work',
    viewCase: 'View case',
    moreAbout: 'More about me',
    seeWork: 'See work',
    cv: 'CV',
    downloadCv: 'Download CV',
    getInTouch: 'Get in touch',
    copy: 'Copy',
    copied: 'Copied',
    backToTop: 'Back to top',
    scroll: 'Scroll',
    nextCase: 'Next case',
    openPrototype: 'Open prototype',
    role: 'Role', format: 'Format', tools: 'Tools', year: 'Year',
    problem: 'Problem', hypothesis: 'Hypothesis', solution: 'Solution', proof: 'Proof',
    notFound: 'This page doesn’t exist.',
    notFoundLink: 'Go to my work',
    sec: ['Context', 'Approach', 'Process', 'Key features', 'Key decisions', 'Result', 'Next steps'],
    skipLink: 'Skip to content',
    footerTitle: 'Have a project in mind?‖ Let’s talk.',
  },

  meta: {
    title: 'Uliana Hontar — Junior UI/UX Designer',
    description: 'Junior UI/UX designer from Lviv. I design clear, user-centered digital products — and turn messy briefs into calm, usable interfaces.',
  },

  home: {
    label: 'Junior UI/UX Designer · Lviv, Ukraine',
    intro: 'I design clear, user-centered digital products —‖ and turn messy briefs into calm, usable interfaces.',
    status: 'Open to junior UI/UX roles · 2026',
    pills: ['Messy', 'brief', '→', 'clear UI'],
    workLabel: 'Selected work',
    workTitle: 'Three projects,‖ three different problems.',
    marquee: ['UX audit', 'User flows', 'Information architecture', 'Wireframing', 'UI design', 'Prototyping', 'Usability testing', 'AI prototyping'],
    aboutLabel: 'About',
    aboutTitle: 'From working with people‖ to designing for them.',
    aboutText: 'Before UX I worked in online communication and SMM — talking to users, handling objections and coordinating a team for nine months. Now I start every project the same way: listen first, structure second.',
    aboutPills: ['Users', 'first', '→', 'always'],
  },

  about: {
    title: 'About — Uliana Hontar',
    label: 'About',
    headline: 'I came to UI/UX from‖ working with people.',
    story: [
      'I’m a junior UI/UX designer from Lviv. Before design I worked in online communication and SMM: I talked to users every day, answered their questions and objections, and coordinated a team for nine months.',
      'That taught me to listen first and structure second. In 2026 I turned that habit into a design process at Projector Institute — three projects, each reviewed by a curator and reworked on feedback.',
    ],
    bringLabel: 'What I bring',
    bringTitle: 'Three things I bring to a team.',
    bring: [
      ['People first', 'Two years of talking to users and handling objections. I’m used to hearing what people actually need, not what they say first.'],
      ['Structure from chaos', 'Messy brief in, clear structure out: flows, information architecture and hierarchy come before any visuals.'],
      ['AI-assisted, human-checked', 'I use AI to research and prototype faster — and check every result myself before it goes into a design.'],
    ],
    skillsLabel: 'Skills',
    skillsTitle: 'What I do — honestly.',
    skills: [
      ['Research & UX', ['Brief analysis', 'Guerrilla usability testing', 'Value proposition', 'Prioritization']],
      ['Structure', ['Information architecture', 'Sitemaps', 'User flows', 'Task flows', 'Navigation', 'Content hierarchy']],
      ['Interface', ['Sketching', 'Wireframing', 'Prototyping (Figma)', 'Visual hierarchy', 'Typography', 'Color', 'Grids', 'Responsive design', 'Web & landing pages', 'Forms']],
      ['Systems & collaboration', ['Components & variants', 'Auto Layout', 'Styles', 'UI kits', 'Design rationale', 'Design reviews & feedback', 'Team coordination', 'Presentations']],
      ['AI-assisted workflow', ['AI prototyping', 'Vibe coding', 'AI-assisted research', 'UX audit', 'Figma Make', 'Claude / ChatGPT', 'Midjourney'], 'accent'],
      ['Tools', ['Figma', 'FigJam', 'Figma plugins', 'Notion']],
    ],
    learningLabel: 'Currently learning',
    learning: ['Variables & tokens', 'Interface states', 'WCAG & contrast', 'UX writing', 'Card sorting'],
    processLabel: 'How I work',
    processTitle: 'Five steps, every project.',
    process: [
      ['Understand the brief', 'Goal, audience, constraints — and what already exists.'],
      ['Map the flows', 'User flows and information architecture before any screen, in FigJam.'],
      ['Structure', 'Grayscale wireframes fix hierarchy and the main action on each screen.'],
      ['Design the system', 'Visual direction, UI and components that hold the product together.'],
      ['Prototype & check', 'A clickable prototype, quick tests with people, review, iterate.'],
    ],
    timelineLabel: 'Experience & education',
    timelineTitle: 'Where I’ve been.',
    timeline: [
      ['Apr — Sep 2026', 'UI/UX Design Beginning', 'Projector Institute · 3 course projects with curator reviews', 'Course'],
      ['2025 — now', 'Finance, Banking, Insurance & Stock Market', 'Odesa I. I. Mechnikov National University', 'Education'],
      ['2024 — 2026', 'Online Communication & SMM Specialist', 'Independent online projects · users, content, team coordination', 'Work'],
    ],
  },

  cases: {
    'parking-app': {
      title: 'Parking App',
      meta: 'Mobile app · Course project · 2026',
      tags: ['User flows', 'Prototyping', 'Usability testing'],
      summary: 'An end-to-end parking experience — from finding a spot to payment and active parking.',
      lead: 'A map-first app to find, pay for and control city parking — one service instead of a different app in every city.',
      facts: { role: 'UI/UX Designer', format: 'Course project · Projector', tools: 'Figma, FigJam, Figma Make', year: '2026' },
      context: {
        title: 'Every city, a different parking app.',
        text: 'PARKING is a concept of one mobile app for paid parking across Ukrainian cities. Today every city runs its own service, and smaller cities often can’t afford one. The app brings search, payment and session control into a single map-first product.',
        cards: [
          ['Goal', 'Let a driver find a spot, pay and control the session in one app — in any supported city.'],
          ['Audience', 'City residents, tourists, couriers, taxi drivers and service crews who park in different cities.'],
          ['Pain point', 'Fragmented services: each city has its own app, account and payment flow.'],
          ['Constraints', 'Course brief with no success metrics. Decisions rest on the brief, flow logic and informal tests with 3–5 people.'],
        ],
      },
      approach: {
        title: 'From 60 screens to one journey.',
        text: 'The brief described a whole parking ecosystem. I mapped all of it, then focused the high-fidelity work on one journey — and kept the rest as wireframes.',
        steps: [
          ['Brief', '60+ screens', 'Onboarding, search, filters, payment, reminders, receipts, history, fines and profile.'],
          ['Early flow', 'Pay after parking', 'Start, end, then see the cost. The final price stayed unknown until the end.'],
          ['Final', 'Pay before parking', 'Vehicle, duration and price come first. The session starts already paid.'],
        ],
      },
      process: {
        title: 'Structure before style.',
        steps: [
          ['Brief analysis', 'Goal, audience, features, competitors, monetization'],
          ['User flows', 'Main path and alternatives, mapped in FigJam'],
          ['Wireframes', 'Hierarchy: what the user decides on each screen'],
          ['Visual direction', 'Night city: dark map, orange signals'],
          ['Hi-fi UI', 'Core journey in full detail'],
          ['Prototype & tests', 'Clickable flow, informal tests with 3–5 people'],
        ],
      },
      features: {
        title: 'Find. Check. Pay. Control.',
        items: [
          ['park-map', 'Find on the map', 'Pins show available parking. A compact card gives zone, price, distance and free spots.'],
          ['park-info', 'Check before committing', 'Rate, free spaces, access and rules — before any payment.'],
          ['park-setup', 'Set & pay on one screen', 'Vehicle, duration and method together; the total is always visible.'],
          ['park-active', 'Control the session', 'A large timer, the paid amount and quick actions to view or extend.'],
        ],
      },
      decisions: {
        title: 'Problem → hypothesis →‖ solution → proof.',
        items: [
          {
            title: 'Pay before parking, not after',
            problem: 'In the early flow the final price stayed unknown until the driver ended the session.',
            hypothesis: 'If vehicle, time and price are set first, the driver commits knowing the cost — no surprise at the end.',
            solution: 'The session starts already paid. Extending adds time to the running session instead of a new one.',
            proof: 'Checked against the brief: every path ends with a known total. Not tested with real drivers yet.',
            validated: false,
          },
          {
            title: 'Four steps → one setup screen',
            problem: 'Four screens for four small decisions; the total appeared only at step three. In my tests people went back to check what they had entered.',
            hypothesis: 'If vehicle, time, method and total stay in view on one screen, people stop going back.',
            solution: 'One “Parking setup” screen ending with a single action: Pay ₴90 & Start parking.',
            proof: 'Retest with the same people: nobody went back to check what they had entered.',
            validated: true,
          },
          {
            title: 'After payment, time leads',
            problem: 'Drivers risk overrunning the paid time and getting a fine.',
            hypothesis: 'A large timer and an early warning make extending easier than overrunning.',
            solution: 'Timer as the hero, a 15-minute warning where Extend becomes the main action, +1/+2/+3 h with the price shown first.',
            proof: 'Not validated yet — first item in next steps: test with real drivers.',
            validated: false,
          },
        ],
      },
      result: {
        title: 'One journey, designed in depth.',
        items: [
          ['Price before payment', 'The total is known before the session starts — no surprise at the end.'],
          ['One action to start', 'Vehicle, time, method and total on one screen, then Pay & Start parking.'],
          ['Extend, don’t restart', 'Extra time joins the running session, with the price shown first.'],
        ],
        quote: 'Narrowing the scope made the main journey deeper: one path designed in detail instead of sixty screens in outline.',
      },
      next: {
        title: 'What I’d do next.',
        items: [
          ['States for every screen', 'Design loading, empty and error states for the core journey.'],
          ['Geo-reminder', 'Design the brief’s key feature: a reminder to stop the meter when the driver leaves.'],
          ['Close the gaps', 'Bring history, receipts and fines to high fidelity in the same system.'],
        ],
      },
    },

    'rc-pto': {
      title: 'RC PTO No.1',
      meta: 'Website redesign · Course project · 2026',
      tags: ['UX audit', 'Information architecture', 'Responsive design'],
      summary: 'Restructuring a content-heavy vocational centre website so applicants find what they need fast.',
      lead: 'Redesign of a regional vocational education centre website in Kremenchuk — from an overloaded site to a clear system.',
      facts: { role: 'UX/UI Designer', format: 'Course project · real client', tools: 'Figma, FigJam, Claude, ChatGPT', year: '2026' },
      context: {
        title: 'Everything is there. Nothing can be found.',
        text: 'The centre’s website holds a lot of mandatory, reporting and archive information. Key visitors get lost in a multi-level menu, and even people who know a document is published struggle to find it. The brief came from the centre: a group kick-off call at the start and a presentation of results at the end.',
        cards: [
          ['Goal', 'Applicants quickly find a profession and apply, while mandatory reporting stays accessible.'],
          ['Audiences', 'Applicants first, then parents, students and inspecting bodies that need direct links to documents.'],
          ['Starting point', '13 menu items plus 10 in “Additional”, a profession page on the 5th level, a long single-step form.'],
          ['Constraints', 'No user testing. Decisions rest on the brief, a UX audit of the old site and the client’s requirements.'],
        ],
      },
      approach: {
        title: 'Audit first, interface second.',
        text: 'My first version polished the old structure. I went back and started again from a UX audit: rethink structure and scenarios — and only then draw a new UI.',
        steps: [
          ['First version', 'A polished copy', 'Home, For applicants, Transparency & documents and two more pages — but an overloaded hero and many identical cards.'],
          ['UX audit', 'Problem → evidence', 'Navigation, professions, admission info and documents — each with evidence and impact.'],
          ['Redesign', 'A clear system', '7 sections, one primary action, a profession catalog and direct links to documents.'],
        ],
      },
      process: {
        title: 'From audit to motion.',
        steps: [
          ['UX audit', 'Problems, evidence and impact on each audience'],
          ['Information architecture', '23 top-level items → 7 sections'],
          ['User flows', 'Profession → application, open day, finding a document'],
          ['Wireframes', 'Rows instead of tiles, steps instead of walls of text'],
          ['Design system', 'Colors, 14 text styles, components with states'],
          ['Mobile & prototype', '393 px version, prototype with motion'],
        ],
      },
      features: {
        title: 'Two entrances, one clear action.',
        image: 'rc-home',
        items: [
          [null, 'A focused home', 'Name → positioning → “Apply” → “Choose a profession”. Two large entrances: applicants and students.'],
          [null, 'Profession catalog', 'Rows with name, admission basis and duration; filters by field and admission basis.'],
          [null, 'Application in 5 groups', 'Errors beside fields, data is kept, the chosen profession is passed into the form.'],
          [null, 'Documents with direct links', 'Search, category chips and a table; every document has its own page and link.'],
        ],
      },
      decisions: {
        title: 'Problem → hypothesis →‖ solution → proof.',
        items: [
          {
            title: '23 menu items → 7 sections',
            problem: '23 top-level items, including COVID-19, Office 365 and an internal portal. Applicants don’t see the main path.',
            hypothesis: 'If the menu keeps only what main audiences look for, the admission path becomes visible.',
            solution: '7 sections and a persistent “Apply” button. Secondary items moved out of the top level, duplicates merged.',
            proof: 'Audit evidence: every removed item served none of the four priority audiences. Not tested with users yet.',
            validated: false,
          },
          {
            title: 'A catalog instead of scattered lists',
            problem: 'The list of professions was duplicated, and a profession page sat on the 5th level of the menu.',
            hypothesis: 'A single catalog with filters makes professions easy to compare and choose.',
            solution: 'One “Professions” catalog with rows and filters; “Apply” on the profession page passes it into the form.',
            proof: 'Path to a profession page: from 5 levels of nesting to 2 clicks from the home page.',
            validated: true,
          },
          {
            title: 'Documents for inspectors',
            problem: '12 document sections in one menu; inspecting bodies need a direct link to a specific file.',
            hypothesis: 'Search plus categories plus a page per document is faster than browsing nested menus.',
            solution: 'Search, category chips with counters, a table — and a document page with “Copy direct link”.',
            proof: 'Covers the inspector flow from the audit end to end. Not tested with real inspectors.',
            validated: false,
          },
        ],
      },
      result: {
        title: 'From an overloaded site to a clear system.',
        items: [
          ['A clear structure', '7 sections and one primary action instead of 23 menu items.'],
          ['A shorter path', 'Filtered catalog → profession page → application.'],
          ['Works on a phone', 'Key scenarios at 393 px, built as a design system.'],
        ],
        quote: 'I stopped polishing my first version and started again from an audit — the structure changed more than the visuals.',
      },
      next: {
        title: 'What I’d do next.',
        items: [
          ['Finish the motion', 'Build the news strip, scroll-reveal and the filter bottom sheet into the prototype.'],
          ['Document the system', 'Usage rules for every component, so the site can grow without me.'],
          ['Accessibility check', 'Contrast, keyboard navigation and screen readers.'],
        ],
      },
    },

    'nova-sweets': {
      title: 'NOVA Sweets',
      meta: 'B2B landing page · Course project · 2026',
      tags: ['Value proposition', 'Visual hierarchy', 'Design iteration'],
      summary: 'A partnership-led landing page for a premium sugar-free confectionery brand.',
      lead: 'A partnership-led landing page for a premium sugar-free confectionery brand — designed, then fully redesigned.',
      facts: { role: 'UI/UX Designer', format: 'Course project · Projector', tools: 'Figma, Claude', year: '2026' },
      context: {
        title: 'Not a shop — a partnership.',
        text: 'NOVA Sweets makes sugar-free confectionery from natural ingredients for businesses — corporate gifts, hotel chains and premium cafés. The site’s job is not to sell sweets online, but to start B2B partnerships.',
        cards: [
          ['Goal', 'Take corporate buyers from a premium product to a sales inquiry.'],
          ['Audience', 'Corporate buyers, HoReCa managers and gift curators, 30–50, in Europe and the USA.'],
          ['Doubts', 'Low quality or artificial taste, unreliable suppliers for bulk orders, a gift that lands badly.'],
          ['Constraints', 'All copy was fixed by the brief except the value proposition. No user testing.'],
        ],
      },
      approach: {
        title: 'One line to rewrite. Everything else — layout.',
        text: 'The brief fixed every line of copy except the value proposition. The hero became the only place to work with words — everything else had to be solved with layout, hierarchy and type.',
        steps: [
          ['Brief', 'Redefining Sweetness. Naturally.', 'On-brand, but it doesn’t say what is offered or to whom.'],
          ['Draft', 'Premium Corporate Gifts with Taste.', 'Names the offer and the buyer.'],
          ['Final', 'Premium Corporate Gifts', 'Short and scannable. The promise moves to “Crafted to Be Remembered.”'],
        ],
      },
      process: {
        title: 'Designed, then redesigned.',
        steps: [
          ['Brief analysis', 'Business goals, audience, fixed copy'],
          ['Value proposition', 'Three versions of the hero line'],
          ['Wireframe', 'Six sections and one conversion path'],
          ['First direction', 'Content in equal tinted containers'],
          ['Redesign', 'Oversized type, editorial order, one offer'],
          ['Contrast check', 'WCAG 2.2 AA on every text colour'],
        ],
      },
      features: {
        title: 'Discover. Explore. Customize. Contact.',
        image: 'nova-home',
        items: [
          [null, 'One offer, one action', 'The hero names the offer; “Become a Partner” is the only button on the first screen.'],
          [null, 'A curated collection', 'Four numbered product lines in large type — not a shop grid.'],
          [null, 'Customization converts', 'Branding options with their own action: Request a Custom Quote.'],
          [null, 'Trust before the form', 'Brand story and partner quotes answer doubts on the way down.'],
        ],
      },
      decisions: {
        title: 'Problem → hypothesis →‖ solution → proof.',
        items: [
          {
            title: 'A headline that names the offer',
            problem: 'The original slogan “Redefining Sweetness. Naturally.” didn’t say what is offered or to whom.',
            hypothesis: 'If the headline names the offer and the buyer, B2B visitors understand the page in seconds.',
            solution: '“Premium Corporate Gifts” at 136 px; the emotional promise moved to the supporting line.',
            proof: 'Reviewed with the curator; not tested with real buyers.',
            validated: false,
          },
          {
            title: 'Equal boxes → editorial hierarchy',
            problem: 'In my first version equal containers gave every section the same weight. Offer, products and CTA competed.',
            hypothesis: 'Hierarchy through scale and space, not boxes, will lead the buyer down the page.',
            solution: 'Oversized type, numbered product lines, products straight after the hero, brand story after products.',
            proof: 'Reviewed with the curator against the first version. Not tested with real buyers.',
            validated: false,
          },
          {
            title: 'Contrast that passes',
            problem: 'Small secondary text and the form failed WCAG 2.2 AA.',
            hypothesis: 'Darkening only the failing pairs fixes accessibility without changing the look.',
            solution: 'Raised placeholders, field borders, labels and the “Sugar-Free · Natural” line.',
            proof: 'Form placeholders 3.98 → 4.88 : 1, field borders 1.62 → 3.10 : 1, labels 3.82 → 7.16 : 1.',
            validated: true,
          },
        ],
      },
      result: {
        title: 'A page that leads to one action.',
        items: [
          ['A clear offer', 'The rewritten headline names what is sold and to whom.'],
          ['One path down', 'Offer → products → story → customization → trust → form.'],
          ['Accessible text', 'Every text colour checked against WCAG 2.2 AA.'],
        ],
        quote: 'When the words are fixed, layout does the talking: scale, order and space carried the message.',
      },
      next: {
        title: 'What I’d do next.',
        items: [
          ['Form states', 'Design focus, error and success states for the inquiry form.'],
          ['Keyboard & focus', 'Take accessibility beyond contrast: focus order and visible focus.'],
          ['Mobile polish', 'Refine the oversized type for small screens.'],
        ],
      },
    },
  },
};
