import heroPortraitImg from '../assets/images/hero_editorial_portrait_1798435522309.jpg';
import projectEditorialCmsImg from '../assets/images/project_editorial_cms_1798435522370.jpg';
import projectDesignSystemImg from '../assets/images/project_design_system_1798435522332.jpg';
import projectCloudTelemetryImg from '../assets/images/project_cloud_telemetry_1798435523324.jpg';
import projectTypeFoundryImg from '../assets/images/project_type_foundry_1798435522824.jpg';

export type RouteKey = 'home' | 'about' | 'work' | 'notes' | 'contact';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web Systems' | 'Design Systems' | 'Editorial' | 'Open Source';
  year: string;
  role: string;
  client: string;
  summary: string;
  details: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  outcome: string;
  liveLabel: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  track: 'Engineering' | 'Design' | 'Leadership';
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  heading: string;
  items: string[];
}

export interface NoteArticle {
  id: string;
  title: string;
  category: 'Architecture' | 'Design Systems' | 'Field Notes';
  publishedAt: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  keyTakeaway: string;
}

export interface SavedMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export const SITE_PROFILE = {
  brand: 'Ismayil',
  fullName: 'Ismayil',
  title: 'Design Engineer & Systems Architect',
  kicker: 'Editorial Portfolio & Notes',
  headline: 'Designing calm digital systems and durable software for the open web.',
  lead: 'Independent engineer and interface designer focused on typographic clarity, fast full-stack architectures, and tools built to age gracefully.',
  location: 'Baku & Remote',
  availability: 'Accepting selective Q1–Q2 2027 advisory and build engagements.',
  email: 'hello@ismayil.dev',
  heroImage: heroPortraitImg,
  heroImageAlt: 'Editorial portrait in a sunlit minimalist studio beside architectural books and desk workspace',
  socials: [
    { label: 'GitHub', href: 'https://github.com/IsmayilOfficial', handle: '@IsmayilOfficial' },
    { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'in/ismayil' },
    { label: 'X / Twitter', href: 'https://x.com', handle: '@ismayil_dev' },
  ],
};

export const HERO_METRICS = [
  { value: '12+', label: 'Years Shipping Web Systems' },
  { value: '38', label: 'Production Products Launched' },
  { value: '99.98%', label: 'Sustained Platform Uptime' },
  { value: '14', label: 'Open-Source Packages' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'monograph-engine',
    title: 'Monograph Publishing Engine',
    category: 'Web Systems',
    year: '2025',
    role: 'Lead Architect',
    client: 'Northlight Press',
    summary: 'A quiet long-form publishing platform pairing instant static edge rendering with structured editorial review workflows.',
    details: [
      'Replaced a slow legacy CMS with a type-safe Node.js publishing pipeline that compiles complete edition issues in under 1.8 seconds.',
      'Built an accessible split-pane manuscript editor supporting footnotes, live typographic previews, and versioned drafts.',
      'Reduced reader page-load time from 2.4s to 290ms across international mobile networks.',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    image: projectEditorialCmsImg,
    imageAlt: 'Silver laptop on a pale limestone desk displaying an editorial architectural journal layout',
    featured: true,
    outcome: '88% faster page loads across 140k monthly readers',
    liveLabel: 'Case Study',
  },
  {
    id: 'atelier-grid',
    title: 'Atelier Swiss Grid System',
    category: 'Design Systems',
    year: '2025',
    role: 'Principal Designer',
    client: 'Kestrel Studio',
    summary: 'A multi-brand typographic and component specification grounded in proportional spatial math and strict contrast tokens.',
    details: [
      'Unified 46 core UI primitives across web and documentation portals with zero runtime CSS overhead.',
      'Authored automated contrast and focus-ring verification scripts integrated directly into pull request checks.',
      'Cut new product screen assembly time in half for a team of 18 product engineers.',
    ],
    stack: ['Tailwind CSS', 'Design Tokens', 'React', 'Accessibility'],
    image: projectDesignSystemImg,
    imageAlt: 'Overhead studio flat-lay of Swiss typographic grid sheets, ruler, and UI wireframe cards',
    featured: true,
    outcome: 'Adopted across 6 product lines in 4 months',
    liveLabel: 'Specification',
  },
  {
    id: 'meridian-telemetry',
    title: 'Meridian Observability Suite',
    category: 'Web Systems',
    year: '2024',
    role: 'Staff Engineer',
    client: 'Meridian Cloud',
    summary: 'High-density, low-glare analytical workspace crafted for engineers inspecting distributed request traces and latency budgets.',
    details: [
      'Designed an uncrowded light-mode data canvas prioritizing tabular numerals, hairline gridlines, and keyboard-first drilldowns.',
      'Engineered streaming aggregation endpoints capable of slicing 250k events per minute without dropping UI frames.',
    ],
    stack: ['TypeScript', 'Express', 'WebSockets', 'SVG Charts'],
    image: projectCloudTelemetryImg,
    imageAlt: 'Minimalist oak desk with crisp studio monitor showing light-mode analytical trend charts',
    featured: false,
    outcome: '42% faster incident triage during on-call reviews',
    liveLabel: 'Architecture',
  },
  {
    id: 'vellum-archive',
    title: 'Vellum Type Specimen Archive',
    category: 'Editorial',
    year: '2024',
    role: 'Creator & Maintainer',
    client: 'Independent Publication',
    summary: 'An interactive digital reading room cataloging independent serif revivals, optical sizing notes, and historical plates.',
    details: [
      'Paired variable optical-size previews with side-by-side historical commentary and live kerning inspection.',
      'Built entirely with semantic HTML landmarks and zero client-side tracking scripts.',
    ],
    stack: ['React', 'Variable Fonts', 'Editorial CSS'],
    image: projectTypeFoundryImg,
    imageAlt: 'Open hardcover typography monograph resting on a travertine table in afternoon window light',
    featured: false,
    outcome: 'Featured in 3 international typography annuals',
    liveLabel: 'Archive',
  },
  {
    id: 'kinetix-compiler',
    title: 'Kinetix Static Compiler',
    category: 'Open Source',
    year: '2024',
    role: 'Author',
    client: 'Open Source',
    summary: 'Zero-dependency Markdown-to-HTML bundler that transforms technical essays into self-contained archival web pages.',
    details: [
      'Generates clean semantic markup with automatic table-of-contents extraction, reading-time estimation, and RSS feeds.',
      'Zero external runtime dependencies; ships as a single 14 KB Node.js module.',
    ],
    stack: ['Node.js', 'TypeScript', 'AST Parsing'],
    featured: false,
    outcome: '1,900+ weekly downloads by independent writers',
    liveLabel: 'Repository',
  },
  {
    id: 'chronicle-notes',
    title: 'Chronicle Markdown Studio',
    category: 'Editorial',
    year: '2023',
    role: 'Sole Developer',
    client: 'Personal Tooling',
    summary: 'Distraction-free writing desk with local-first revision snapshots, word-count pacing, and instant print stylesheets.',
    details: [
      'Designed around paper-like warmth and calm keyboard shortcuts for outline reordering and reference linking.',
      'Exports clean PDF monographs and standalone static HTML editions with one click.',
    ],
    stack: ['TypeScript', 'React', 'IndexedDB', 'Print CSS'],
    featured: false,
    outcome: 'Used daily for over 90 published essays and memos',
    liveLabel: 'Overview',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'exp-1',
    period: '2023 — Present',
    role: 'Independent Design Engineer & Advisor',
    organization: 'Ismayil Studio',
    location: 'Remote',
    track: 'Leadership',
    summary: 'Partnering with engineering-led startups and independent publishers to architect full-stack web products and cohesive design systems.',
    highlights: [
      'Led end-to-end architecture and interface delivery for 9 client launches.',
      'Audited and refactored legacy monoliths into predictable TypeScript and Express services.',
    ],
  },
  {
    id: 'exp-2',
    period: '2020 — 2023',
    role: 'Staff Frontend & Systems Engineer',
    organization: 'Meridian Cloud',
    location: 'London / Remote',
    track: 'Engineering',
    summary: 'Directed core web platform architecture, design token infrastructure, and developer observability interfaces.',
    highlights: [
      'Architected a unified React + TypeScript workspace serving 45k daily active engineers.',
      'Mentored 12 engineers across accessibility, performance budgeting, and API contract design.',
    ],
  },
  {
    id: 'exp-3',
    period: '2018 — 2020',
    role: 'Senior Product Designer & UI Developer',
    organization: 'Kestrel Digital',
    location: 'Berlin',
    track: 'Design',
    summary: 'Bridged visual typography and production code for editorial brands, cultural institutions, and fintech tools.',
    highlights: [
      'Established Swiss-inspired grid standards and automated visual regression pipelines.',
      'Delivered flagship editorial web experiences with consistent sub-second First Contentful Paint.',
    ],
  },
  {
    id: 'exp-4',
    period: '2016 — 2018',
    role: 'Full-Stack Web Developer',
    organization: 'Early Stage & Agency Practice',
    location: 'Baku',
    track: 'Engineering',
    summary: 'Built custom PHP, Node.js, and responsive web applications from initial database schema through deployment.',
    highlights: [
      'Shipped 18+ bespoke client sites, custom publishing workflows, and lightweight REST APIs.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    heading: 'Languages & Runtimes',
    items: ['TypeScript', 'JavaScript (ES2024)', 'Node.js', 'SQL & PostgreSQL', 'HTML5 & Semantic Markup', 'CSS3 / Tailwind CSS'],
  },
  {
    id: 'architecture',
    heading: 'Interface & Systems',
    items: ['React 19', 'Express & REST APIs', 'Design Token Systems', 'WCAG AA Accessibility', 'Web Performance Budgets', 'Editorial Typography'],
  },
  {
    id: 'craft',
    heading: 'Workflow & Tooling',
    items: ['Vite & Build Pipelines', 'Git & CI Verification', 'Technical Writing', 'System Architecture Reviews', 'Rapid Prototyping', 'API Contract Design'],
  },
];

export const NOTES: NoteArticle[] = [
  {
    id: 'quiet-interfaces',
    title: 'Why Calm Interfaces Outlast Visual Trends',
    category: 'Design Systems',
    publishedAt: 'November 18, 2026',
    readTime: '5 min read',
    excerpt: 'When software drops decorative noise—glowing badges, stacked card borders, and constant motion—readers immediately notice the quality of the underlying structure.',
    keyTakeaway: 'Restraint is not emptiness; it is the deliberate removal of competing signals so hierarchy becomes effortless.',
    paragraphs: [
      'Most digital products age poorly not because their features become obsolete, but because their surfaces chase short-lived visual theatrics. Gradients, floating pill clusters, and heavy drop shadows demand attention even when nothing important is happening.',
      'Editorial print design solved this problem decades ago. A well-typeset book relies on proportion, consistent margins, honest paper contrast, and at most two deliberate typefaces. When every typographic rule serves comprehension, the medium disappears and the reader engages directly with the work.',
      'In web engineering, applying the same restraint pays compound dividends: fewer DOM layers, predictable spacing scales, faster rendering budgets, and interfaces that remain legible years after launch.',
    ],
  },
  {
    id: 'migrating-legacy-routes',
    title: 'From Two-File PHP Roots to Modern Full-Stack TypeScript',
    category: 'Architecture',
    publishedAt: 'October 29, 2026',
    readTime: '4 min read',
    excerpt: 'Notes on turning minimal legacy server entrypoints into structured, type-checked Node.js applications without losing simplicity.',
    keyTakeaway: 'Preserving clean URL contracts while upgrading the runtime keeps the mental model simple and maintainable.',
    paragraphs: [
      'Every durable web project starts small—often with an index route and a single about page. Upgrading that foundation to TypeScript, Express, and Vite should not force unnecessary complexity onto a straightforward site.',
      'By keeping server responsibilities focused on clear API boundaries and static delivery, and letting a clean client layer handle interactive state, you retain the immediacy of a two-file site while gaining type safety, structured data flows, and responsive interaction.',
    ],
  },
  {
    id: 'typography-as-infrastructure',
    title: 'Treating Typography as Core Product Infrastructure',
    category: 'Design Systems',
    publishedAt: 'September 12, 2026',
    readTime: '6 min read',
    excerpt: 'Line length, tabular numerals, and balanced headline wrapping prevent more UI regressions than any CSS animation library.',
    keyTakeaway: 'Good typographic defaults eliminate 80% of layout fragility across viewports.',
    paragraphs: [
      'In engineering teams, typography is frequently treated as final polish applied just before launch. Yet almost every broken table, awkward mobile wrap, or unreadable form stems from uncalibrated type rules.',
      'Locking prose measures to 65–75 characters, enforcing tabular numerals on every timestamp and metric, and applying balanced wrapping to display headlines turns layout stability from an afterthought into a structural guarantee.',
    ],
  },
  {
    id: 'local-first-forms',
    title: 'Designing Trustworthy Contact & Inquiry Flows',
    category: 'Field Notes',
    publishedAt: 'August 04, 2026',
    readTime: '3 min read',
    excerpt: 'Visitors rarely want a black-box form submission. Clear validation, immediate confirmation, and visible saved records create real confidence.',
    keyTakeaway: 'Explicit feedback beats silent redirects every time.',
    paragraphs: [
      'Standard web contact forms often vanish into a void: you click submit, a generic spinner disappears, and you have no proof your note was captured or formatted correctly.',
      'Pairing server-side validation with a transparent saved-messages record lets visitors verify what was sent, review timestamps, and manage their inquiries cleanly without friction.',
    ],
  },
];

export const MARQUEE_ITEMS = [
  'Editorial Web Systems',
  'Design Architecture',
  'TypeScript & Node.js',
  'Typographic Craft',
  'Open Source Tooling',
  'Accessible Interfaces',
];
