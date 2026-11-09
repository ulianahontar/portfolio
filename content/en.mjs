// All English text on the site.
// Change words freely — keep the quotes and commas around them.
// In headlines, the part after ‖ is shown in grey.

export default {
  lang: 'en',
  ui: {
    nav: { work: 'Work', about: 'About', contact: 'Contacts' },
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
    signature: 'DESIGNED IN FIGMA, BUILT WITH AI.',
    scroll: 'Scroll',
    nextCase: 'Next case',
    openPrototype: 'Figma prototype',
    openCoded: 'Coded prototype',
    codedNote: 'Interactive coded prototype (HTML/JS), built with AI assistance.',
    role: 'Role', format: 'Format', tools: 'Tools', year: 'Year',
    problem: 'Problem', hypothesis: 'Hypothesis', solution: 'Solution', proof: 'Proof', feedback: 'Curator feedback',
    notFound: 'This page doesn’t exist.',
    notFoundLink: 'Go to my work',
    testSec: 'Test',
    decision: 'Decision',
    caseNav: 'Case sections',
    sec: ['Context', 'Approach', 'Process', 'Key features', 'Key decisions', 'Result', 'Next steps'],
    skipLink: 'Skip to content',
    footerTitle: 'Great things start‖ with a hello',
    footerLabel: 'GET IN TOUCH',
    available: 'AVAILABLE FOR OPPORTUNITIES',
  },

  meta: {
    title: 'Uliana Hontar — Junior UI/UX Designer',
    description: 'Junior UI/UX designer from Lviv. I design clear, user-centered digital products — and turn messy briefs into calm, usable interfaces.',
  },

  home: {
    label: 'Junior UI/UX Designer · Lviv, Ukraine',
    intro: 'I design clear, user-centered digital products —‖ and turn messy briefs into calm, usable interfaces',
    status: 'Open to junior UI/UX roles · 2026',
    pills: ['Messy', 'brief', '→', 'clear UI'],
    workLabel: 'Selected work',
    workTitle: 'Three projects,‖ three different problems',
    marquee: ['UX audit', 'User flows', 'Information architecture', 'Wireframing', 'UI design', 'Prototyping', 'Usability testing', 'AI prototyping'],
    aboutLabel: 'About',
    aboutTitle: 'From working with people‖ to designing for them',
    aboutText: 'Before UI/UX I worked in sales and communication — talking to clients every day, handling objections and coordinating a team for nine months.',
    aboutPills: ['Users', 'first', '→', 'always'],
  },

  about: {
    title: 'About — Uliana Hontar',
    label: 'About',
    headline: 'I came to UI/UX from‖ working with people',
    story: [
      'I’m a junior UI/UX designer from Lviv. Before design I worked in sales and communication: I talked to clients every day, answered their questions and objections, and coordinated a team for nine months.',
      'That’s where my habit comes from: listen first, structure second. In 2026 I turned it into a design process — three projects, each with reviews and iterations.',
    ],
    bringLabel: 'My strengths',
    bringTitle: 'Three things I bring to a team',
    bring: [
      ['People first', 'Two years of talking to clients every day and handling objections. So I can hear what people actually need, not just what they say first.'],
      ['Structure from chaos', 'Whatever the starting point — an overloaded menu, a long form, a brief for a whole ecosystem, copy I can’t change — I turn it into clean, structured UI.'],
      ['AI helps, I check', 'I use AI to research and prototype faster, but I check every result myself before it goes into a design.'],
    ],
    skillsLabel: 'Skills',
    skillsTitle: 'What I work with',
    // Same groups and order as the CV (public/cv/Uliana-Hontar-CV.pdf)
    skills: [
      ['Research', ['UX audit', 'Usability testing', 'Competitor analysis', 'Audience analysis', 'User personas', 'Brief analysis']],
      ['Strategy', ['Problem framing', 'Value proposition', 'Prioritization', 'CRO basics']],
      ['UX', ['Information architecture', 'User flows', 'Sitemaps', 'Wireframing', 'Prototyping', 'Edge cases & error states', 'UX writing basics', 'Accessibility']],
      ['UI', ['Sketching', 'Visual hierarchy', 'Typography & color', 'Grids & layout', 'Responsive design', 'Mobile UI', 'Web & landing pages', 'Interface states', 'Auto Layout', 'Components & variables', 'UI kits & design systems']],
      ['Collaboration', ['Client communication', 'Presenting design work', 'Iterating on feedback', 'Design rationale']],
      ['Tools', ['Figma', 'FigJam', 'Figma Make', 'Spline', 'Claude', 'Claude Code', 'ChatGPT', 'GitHub', 'Notion', 'Vercel']],
      ['AI', ['AI-assisted prototyping (Claude, Claude Code)', 'Vibe coding', 'AI-assisted research'], 'accent'],
    ],
    learningLabel: 'Currently learning',
    // The CV has no "currently learning" list, so none is shown on About
    learning: [],
    processLabel: 'How I work',
    processTitle: 'What happens in every project',
    process: [
      ['Understand the brief', 'Goal, audience, constraints — and what already exists.'],
      ['Map the flows', 'User flows and information architecture before any screen, in FigJam.'],
      ['Wireframe the screens', 'Grayscale wireframes fix hierarchy and the main action on each screen.'],
      ['Design the system', 'Visual direction, UI and components that hold the product together.'],
      ['Prototype & check', 'Clickable prototype in Figma or in code with AI, quick tests with people, reviews, iterations.'],
    ],
    timelineLabel: 'Experience & education',
    timelineTitle: 'Where I’ve been',
    timeline: [
      ['Apr — Sep 2026', 'UI/UX Design Beginning', 'Projector Institute · 3 course projects with curator reviews', 'Course', 'Certificate with honours'],
      ['2025 — now', 'Finance, Banking, Insurance & Stock Market', 'Odesa I. I. Mechnikov National University', 'Education'],
      ['2024 — 2026', 'Sales & Communication Specialist', 'Online projects · clients, sales, team coordination', 'Work'],
    ],
  },

  cases: {
    'parking-app': {
      title: 'Parking App',
      meta: 'Mobile app · Course project · 2026',
      coverMeta: 'Course project · Mobile app',
      tags: ['User flows', 'Interactive prototype', 'Usability testing'],
      summary: 'One app for paid parking across Ukraine — calm until you need to act.',
      lead: 'One app for paid parking across Ukraine — calm until you need to act.',
      facts: { role: 'UI/UX designer, end to end', format: 'iOS app · 49 screens', tools: 'Figma, FigJam, Figma Make, Claude', year: '2026' },
      coverAlt: 'Three Parking App screens: parking setup, the map with price pins and the active parking timer',
      secNames: ['Context', 'Approach', 'Process', 'Key feature', 'Key decisions', 'Testing', 'Result', 'Reflection'],
      context: {
        title: 'Parking in Ukraine is fragmented — and stressful',
        cards: [
          ['One city, one app', 'Every city runs its own service. Drive to another city and you install, register and add a card all over again.'],
          ['Small cities are left out', 'Not every city can afford its own app, so paid parking stays cash-only or confusing.'],
          ['The meter never sleeps', 'Forget to extend or stop it, and you get a fine — or pay for time you didn’t use.'],
        ],
      },
      approach: {
        title: 'Park and forget',
        text: 'The app stays calm while everything is under control and speaks up only when you need to act — like a street lamp that lights only what matters right now. Colour follows one rule: a neutral base, orange only where you act, red only when time runs out.',
        visuals: [
          { type: 'image', img: 'pv-warn', w: 2400, h: 1800, alt: 'Mockup of the active parking screen 15 minutes before the end: a red 00:15:00 timer and an orange Extend parking button' },
          { type: 'screens', items: [
            ['pv-calm', 'Calm', 'Time is white. Nothing asks for attention.', 'Active parking screen with a white timer showing 01:24:36 remaining'],
            ['pv-act', 'Act', '15 minutes left: red timer, one orange button.', 'Active parking screen with a red 00:15:00 timer and an orange Extend parking button'],
            ['pv-urgent', 'Urgent', 'Time is over — extend or end, right now.', 'Parking time is over: a red 00:00:00 timer with End parking and Extend parking buttons'],
          ] },
        ],
      },
      process: {
        title: 'From brief to prototype',
        steps: [
          ['Brief & flows', 'One main path, then every place it can break.'],
          ['60+ wireframes', 'Hierarchy locked in low-fi before any colour.'],
          ['Visual system', 'Every colour has one job.'],
          ['Hi-fi & prototype', '49 screens, wired in Figma and in code.'],
          ['Test', 'Drivers walked through the main flow.'],
        ],
      },
      feature: {
        title: 'It notices when you drive away',
        text: 'Leave the spot with the meter still running, and the app offers to end parking — with the unused money back.',
        visual: { type: 'image', img: 'pv-feature', w: 1960, h: 1520, alt: 'A “You left B1001” push notification next to the phone, where a sheet offers to end parking and get ₴36 back' },
      },
      decisions: {
        title: 'Four decisions that keep it calm',
        items: [
          {
            title: 'Price on the pin',
            problem: 'Drivers choose by price, but had to open every card to compare.',
            solution: 'Each pin shows its hourly price. The selected one becomes an orange drop — the only bright spot on the map.',
            visual: { type: 'screens', items: [['pv-pin', '', '', 'Map of Lviv with an hourly price on every pin; the selected ₴45 pin is an orange drop']] },
          },
          {
            title: 'One step — hourly or daily',
            problem: 'Vehicle, duration and payment usually take three separate screens.',
            solution: 'One setup screen with smart defaults. Switch to daily for a whole day in one tap.',
            visual: { type: 'screens', items: [
              ['pv-setup', '', '', 'Parking setup screen in hourly mode: vehicle, 2 hours, Visa card and a Pay ₴90 & Start parking button'],
              ['pv-daily', '', '', 'The same parking setup screen switched to daily: 2 days for ₴360'],
            ] },
          },
          {
            title: 'Pay ahead, get the rest back',
            problem: 'Per-minute billing feels unpredictable; prepaying feels like wasting money.',
            solution: 'Drivers prepay a duration and get the unused time back the moment they end early.',
            visual: { type: 'pair', items: [
              ['pv-hand', 2400, 1800, 'Mockup of a hand holding the phone with the “Looks like you left B1001” sheet and an End parking & get ₴36 back button'],
              ['pv-ended', 2400, 1800, 'Mockup of the Parking ended screen with the session summary and the returned amount'],
            ] },
          },
          {
            title: 'Designed for when things go wrong',
            problem: 'Edge cases usually get a generic error — or nothing at all.',
            solution: 'Every state says what happened and what to do next, without blocking the rest of the app.',
            visual: { type: 'screens', small: true, items: [
              ['pv-e-location', 'Location is off', '', 'Map with a “Location is off” banner and a Turn on button'],
              ['pv-e-city', 'City not connected', '', 'A card saying Ternopil isn’t connected yet, with a Notify me when it’s live button'],
              ['pv-e-payment', 'Payment failed', '', 'A sheet saying the payment didn’t go through, with Pay with another method and Try again'],
              ['pv-e-vehicle', 'No vehicle yet', '', 'Select vehicle screen with no saved vehicles and an Add vehicle button'],
            ] },
          },
        ],
      },
      finding: {
        title: 'Test finding',
        items: [
          ['Observation', '1 of 4 drivers (doesn’t speak English) went into the fines section and mistook paying a fine for paying for parking.'],
          ['Takeaway', 'An English-only interface is a barrier for part of the target audience. Ukrainian drivers don’t necessarily speak English.'],
          ['What I would change', 'Add Ukrainian to the interface.'],
        ],
      },
      result: {
        title: 'The whole journey, designed end to end',
        bento: {
          screens: { num: '49', title: 'hi-fi screens — the whole journey', text: 'From first launch to paying a fine.', img: 'pv-wall', alt: 'A tilted wall of Parking App screens' },
          wireframes: { num: '60+', title: 'low-fi wireframes', text: 'Hierarchy before colour.' },
          states: { title: 'Calm → Act → Urgent', text: 'Speaks up only when needed.' },
          colour: { title: 'Every colour has one job', text: 'Orange only where you act, red only when time runs out.' },
          pins: { title: 'Price on the pin', text: 'Compare without opening cards.' },
          reminder: { title: 'It notices when you drive away', text: 'One tap ends parking and returns the unused money.', img: 'pv-push', alt: 'Push notification: You left B1001. Parking is still running. Tap to end it and get ₴36 back.' },
          prototypes: { num: '2', title: 'working prototypes', text: 'Figma and a coded web app.' },
        },
      },
      reflection: {
        title: 'A style needs an idea behind it',
        text: 'Once “park and forget” was clear, every decision followed from it — the colour rule, the states, even the onboarding map. Next: test the “you left” reminder with real drivers and cluster pins in busy centres.',
      },
    },

    'rc-pto': {
      title: 'RC PTO No.1',
      meta: 'Website redesign · Course project · Real client · 2026',
      coverMeta: 'Website redesign · Course project, real client',
      homeKick: 'Website redesign · Course project, real client',
      tags: ['UX audit', 'Information architecture', 'Responsive design'],
      summary: 'Redesign of a vocational education centre website in Kremenchuk — from an overloaded site to a clear system.',
      lead: 'Redesign of a vocational education centre website in Kremenchuk — from an overloaded site to a clear system.',
      facts: { role: 'UX/UI designer, end to end', format: 'Website · desktop + mobile', tools: 'Figma, FigJam, Claude, ChatGPT', year: '2026' },
      coverAlt: 'MacBook on a dark rock showing the new RC PTO No.1 home page: “Choose a profession and master it in practice”',
      secNames: ['Context', 'Approach', 'Process', 'Key feature', 'Key decisions', 'Testing', 'Result', 'Reflection'],
      context: {
        title: 'The information is there, but hard to find',
        cards: [
          ['Goal', 'Applicants quickly find a profession and apply, while mandatory reporting stays accessible.'],
          ['Audiences', 'Applicants first, then parents, students and inspecting bodies that need direct links to documents.'],
          ['Starting point', '23 top-level menu items, a profession page five levels deep and a long single-step application form.'],
        ],
      },
      approach: {
        title: 'Audit first, then the interface',
        text: 'I started with a UX audit of the old site: every problem with evidence and its impact on each audience. Structure and scenarios came first — the new UI came last.',
        visuals: [{
          type: 'ia',
          before: { num: '23', label: 'top-level menu items before', items: ['About us', 'Educational & production work', 'Extracurricular work', 'Methodical work', 'Our achievements', 'For applicants', 'NMT 2026', 'Regulatory documents (12)', 'Timetable', 'Downloads', 'Contacts', 'COVID-19', 'Distance learning & Office 365', 'Internal portal', 'Training areas', '+ 8 more'] },
          after: { num: '7', label: 'sections and one action after', items: ['For applicants', 'Professions', 'For students', 'About the centre', 'News', 'Transparency & documents', 'Contacts'], action: 'Apply →', note: 'Yellow = the one primary action' },
        }],
      },
      process: {
        title: 'From audit to motion',
        steps: [
          ['UX audit', 'Problems, evidence and impact on each audience.'],
          ['Information architecture', '23 top-level items → 7 sections.'],
          ['User flows', 'Profession → application, open day, finding a document.'],
          ['Wireframes', 'Rows instead of tiles, steps instead of walls of text.'],
          ['Design system', 'Colours, 14 text styles, components with states.'],
          ['Mobile & prototype', '393 px, arch motion, linked screens.'],
        ],
      },
      feature: {
        title: 'From a profession to an application in one flow',
        text: 'The chosen profession is passed into the form. Errors appear beside the fields, and nothing the applicant typed is lost.',
        visuals: [
          { type: 'flow', steps: [
            ['01', 'Catalog', 'Filter by admission basis; every row shows terms and duration.', 'rc2-step1', 1560, 248, 'Admission basis switcher (all, 9th grade, 11th grade, special group) and a catalog row with terms and duration'],
            ['02', 'Profession page', 'Admission bases side by side — and Apply right in the hero.', 'rc2-step2', 1560, 422, 'Apply button and a table of admission bases with duration, form of study and qualification'],
            ['03', 'Application', 'The chosen profession is already filled in — the applicant only adds their details.', 'rc2-step3', 1560, 495, 'Application form with filled personal details and the profession already selected'],
            ['04', 'Confirmation', 'What was sent, and what to do next.', 'rc2-step4', 1560, 403, 'Summary of the sent application and links to the next steps: documents, key dates, open day, dormitory'],
          ] },
          { type: 'note', chip: 'States', text: 'Every step of the form is designed: empty, errors, filled, sent.' },
          { type: 'image', img: 'rc2-hand', w: 2400, h: 1800, alt: 'A hand holding a phone with the mobile application form: a summary of errors at the top and messages beside the fields' },
          { type: 'devices', items: [
            ['rc2-st1', 'Empty form', 'Mobile application form, empty'],
            ['rc2-st2', 'Errors beside fields', 'Mobile application form with an error summary and messages beside the fields'],
            ['rc2-st3', 'Filled — nothing lost', 'Mobile application form with every field filled in'],
            ['rc2-st4', 'Application sent', 'Confirmation screen: application received, with a summary and next steps'],
          ] },
        ],
      },
      decisions: {
        title: 'Five decisions that make information easy to find',
        items: [
          {
            title: 'From 23 menu items to 7 sections',
            problem: '23 top-level items, including COVID-19, Office 365 and an internal portal. Applicants don’t see the main path.',
            solution: '7 sections and a persistent “Apply” button. Secondary items moved out of the top level, duplicates merged.',
            visual: { type: 'stage', cls: 'header', img: 'rc2-header', w: 1800, h: 120, alt: 'The new site header: logo, seven sections and a yellow Apply button', arches: [['blue', 78, 40, 20, 120]] },
          },
          {
            title: 'A catalog instead of scattered lists',
            problem: 'Professions were listed in several places, and a profession page sat five levels deep.',
            solution: 'One catalog with rows and filters by field and admission basis — 9th grade, 11th grade or special group.',
            visual: { type: 'stage', cls: 'laptop', img: 'rc2-catalog', w: 2400, h: 1683, alt: 'Laptop showing the Professions catalog with search, admission basis filters and rows grouped by field', arches: [['blue', 73, 50, 22, 58], ['blue', 52, 65, 17, 42]] },
          },
          {
            title: 'Admission in one place',
            problem: 'Steps, dates and documents were spread across sections; it was unclear what to do next.',
            solution: '“For applicants” reads as a sequence: steps, key dates, documents, open day, dormitory — with a side nav.',
            visual: { type: 'image', img: 'rc2-shelf', w: 2400, h: 1600, alt: 'Laptop on a shelf showing the For applicants page with admission steps and a side navigation' },
          },
          {
            title: 'Documents with direct links',
            problem: '12 document sections in one menu; inspecting bodies need a direct link to a specific file.',
            solution: 'Search, category chips with counters, a table — and a page for every document with a direct link.',
            visual: { type: 'panels', arches: [['blue', 73, 31, 22, 47], ['blue', 52, 43, 17, 33]], items: [
              ['Categories with counters', 'rc2-d4cat', 504, 815, 'Document categories with the number of documents in each'],
              ['Search, then a table: name, category, type, date, actions', 'rc2-d4search', 1072, 430, 'Document search field and a table with name, category, type, date and actions'],
              ['A direct link to every document', 'rc2-d4link', 504, 189, 'Direct link field with the document address'],
              ['An empty result that helps instead of a dead end', 'rc2-d4empty', 1072, 489, 'Nothing found message with buttons to reset the search or show all documents'],
            ] },
          },
          {
            title: 'Designed for every state',
            problem: 'Dynamic blocks usually break when there is no data.',
            solution: 'Open day has three states — upcoming, none scheduled, already passed.',
            visual: { type: 'stack', items: [
              ['Upcoming event', 'rc2-d5a', 1800, 650, 'Open day block with an upcoming date and a Register button'],
              ['No date yet', 'rc2-d5b', 1800, 650, 'Open day block saying the next date is not scheduled yet, with a link to contact the admissions office'],
              ['Event has passed', 'rc2-d5c', 1800, 650, 'Open day block saying the event has passed, with a link to admission information'],
            ] },
          },
        ],
      },
      result: {
        title: 'Built around finding a profession and applying',
        visuals: [{ type: 'wall', img: 'rc2-wall', w: 1960, h: 1520, alt: 'A tilted wall of the redesigned desktop pages', caption: '10 desktop pages · 8 mobile screens · every state designed' }],
        bento: {
          kind: 'rc',
          mobile: { title: 'Key scenarios on a phone', text: 'Home, catalog and filters at 393 px.', screens: [['rc2-bm1', 'Mobile home page'], ['rc2-bm2', 'Mobile professions catalog'], ['rc2-bm3', 'Mobile filters']] },
          ia: { big: '23 → 7', title: 'menu items → sections', text: 'One primary action: Apply.' },
          catalog: { num: '15', title: 'professions in one catalog' },
          palette: { title: 'Yellow is for the primary action only', text: 'No shadows: hierarchy from colour and spacing.', colours: [['Navy', '#062653'], ['Blue', '#243BEB'], ['Action', '#FFD600'], ['White', '#FFFFFF']] },
          bases: { title: '3 admission bases', text: 'Different lists, one filter.', pills: ['9th grade', '11th grade', 'Special group'] },
          arches: { title: 'The arch motif', text: 'A “door” to a profession; arches rise into view as a page opens.' },
          type: { title: '14 text styles', text: 'Manrope + Inter, Display to Label.' },
        },
      },
      reflection: {
        title: 'Structure first, style second',
        text: 'The audit changed the order of work: once the structure and scenarios were clear, the interface followed. Next: usability testing with real applicants, real content and photos, and an accessibility check.',
      },
    },

    'nova-sweets': {
      title: 'NOVA Sweets',
      meta: 'B2B landing page · Concept · 2026',
      coverMeta: 'Concept · B2B landing page',
      tags: ['Business model', 'Interactive builder', '3D motion'],
      summary: 'A concept B2B landing for premium sugar-free sweets with the client’s logo — for companies first, boutique hotels and cafés second.',
      lead: 'A concept B2B landing for premium sugar-free sweets with the client’s logo — for companies first, boutique hotels and cafés second.',
      facts: { role: 'UI/UX designer', format: 'Landing page · desktop + mobile', tools: 'Figma, Spline, Claude, ChatGPT, Vercel', year: '2026' },
      coverAlt: 'MacBook and iPhone with the NOVA Sweets hero: “Sweets your clients will remember” and the gift box',
      secNames: ['Context', 'Approach', 'Process', 'Key feature', 'Key decisions', 'Testing', 'Result', 'Reflection'],
      context: {
        title: 'The goal is a partnership, not a sale',
        cards: [
          ['Product', 'Premium sugar-free sweets with the client’s logo on the box.'],
          ['Main audience', 'Companies that order gifts for clients and teams.'],
          ['Second audience', 'Boutique hotels and cafés.'],
        ],
      },
      business: {
        name: 'Business',
        title: 'The business came before the design',
        text: 'I defined the business before designing, so every section answers a real buyer question.',
        visuals: [
          { type: 'cols', n: 3, items: [
            ['Box sizes and prices', '€18 / €32 / €55.'],
            ['Minimum order', '20 boxes, or 50 with the client’s logo.'],
            ['Volume discounts', 'The price per box drops as the order grows.'],
            ['Delivery', 'To one office or to each address.'],
            ['Payment terms', 'By invoice, with terms for new and regular clients.'],
          ] },
          { type: 'image', img: 'nv-faq', w: 1960, h: 1334, alt: 'FAQ with minimum order, lead times, delivery to each employee’s home and payment terms' },
        ],
      },
      approach: {
        title: 'Quiet luxury',
        text: 'One chocolate colour on cream, Instrument Serif with Instrument Sans, large background words — and no second accent colour.',
        visuals: [
          { type: 'image', img: 'nv2-air', w: 2400, h: 1800, alt: 'MacBook Air with the NOVA hero: “Sweets your clients will remember”, the gift box and floating sweets' },
          {
            type: 'kit', bg: '#FBF6F1', ink: '#3A2214', serif: '"Instrument Serif", Georgia, serif', sans: '"Instrument Sans", Arial, sans-serif',
            colours: [['Cream', '#FBF6F1'], ['Surface', '#F3E9DF'], ['Card', '#FFFFFF'], ['Chocolate', '#3A2214'], ['Deep', '#24150C']],
            serifName: 'Instrument Serif', serifUse: 'Headlines', sansName: 'Instrument Sans', sansUse: 'Interface and body text',
          },
        ],
      },
      process: {
        title: 'From a reference to a coded prototype',
        steps: [
          ['Reference concept', 'The mood and the main ideas on one page.'],
          ['UI kit', 'Tokens and components.'],
          ['Layout in Figma', 'Desktop and mobile.'],
          ['Coded prototype', 'Built and deployed on Vercel.'],
        ],
        visuals: [{ type: 'note', chip: 'Feedback rounds', text: 'I removed the audience switch because the audiences were not equal, unified the shapes and fixed mobile.' }],
      },
      feature: {
        title: 'One box tells the whole story',
        text: 'One 3D box, built in Spline, travels through the page on scroll: it rotates in the hero, then opens to show nine sweets.',
        visuals: [
          { type: 'image', img: 'nv2-hand', w: 2400, h: 1800, alt: 'A hand holding an iPhone with the “Nine sweets. Zero sugar.” section and the open 3D box' },
          { type: 'note', chip: 'Box builder', text: 'Choose a size, sweets, packaging and quantity — the price updates live, with volume discounts.' },
          { type: 'image', img: 'nv2-macbook', w: 2400, h: 1800, alt: 'MacBook with the box builder: a tray to fill, size, sweets and packaging options' },
        ],
      },
      decisions: {
        title: 'Four decisions behind the page',
        items: [
          {
            title: 'Companies first',
            text: 'Hotels and cafés have their own secondary section instead of an equal switch in the header.',
            visual: { type: 'image', light: true, img: 'nv2-imac', w: 2400, h: 2194, alt: 'iMac with the section for boutique hotels and cafés: welcome chocolates, room boxes, minibar bars and espresso pairing with prices' },
          },
          {
            title: 'One shape system',
            text: 'Controls are pills, surfaces have a 16px radius, marks have 6px — the same tokens in Figma and in code.',
            visual: {
              type: 'kit', bg: '#FBF6F1', ink: '#3A2214', serif: '"Instrument Serif", Georgia, serif', sans: '"Instrument Sans", Arial, sans-serif',
              shapes: [
                ['pill', ['Controls', 'pill'], '<span class="k-btn">Request a quote</span><span class="k-chip on">Classic</span><span class="k-chip">Mini</span>'],
                ['card', ['Surfaces', '16px'], '<span class="k-card"><i></i><i></i></span>'],
                ['mark', ['Marks', '6px'], '<span class="k-check on"></span><span class="k-check"></span>'],
              ],
            },
          },
          {
            title: 'Price visible before contact',
            text: 'Prices are open on the page, and the builder shows the total before the buyer requests a quote.',
            visual: { type: 'image', img: 'nv-builder', w: 1960, h: 2449, alt: 'Box builder with a filled tray, options and the estimated total with a Request a quote button' },
          },
          {
            title: 'Mobile without jitter',
            text: 'No sticky elements, native scroll and a stable price layout while the numbers change.',
            visual: { type: 'devices', items: [
              ['nv-m-hero', 'Hero and burger menu', 'Mobile hero with the box, a Request a quote button and the burger menu'],
              ['nv-m-builder', 'Builder', 'Mobile box builder with a filled tray'],
              ['nv-m-price', 'Stable price', 'Mobile quantity controls and the estimated total'],
            ] },
          },
        ],
      },
      result: {
        title: 'Live, responsive and documented',
        visuals: [
          { type: 'cols', n: 3, items: [
            ['Live coded prototype', 'Deployed on Vercel.'],
            ['UI kit in Figma', 'Tokens and components.'],
            ['Responsive', 'Desktop and mobile.'],
          ] },
          { type: 'image', img: 'nv-moments', w: 1960, h: 1448, alt: 'Moments section: photos of NOVA boxes at a team event, in a café and at a hotel turndown' },
        ],
      },
      reflection: {
        title: 'What I’d do next',
        text: 'Real product photography for the collections, and a usability test of the builder with 3–5 buyers.',
      },
    },
  },
};
