import projectEditorialCmsImg from '../assets/images/project_editorial_cms_1798435522370.jpg';
import projectDesignSystemImg from '../assets/images/project_design_system_1798435522332.jpg';
import projectCloudTelemetryImg from '../assets/images/project_cloud_telemetry_1798435523324.jpg';
import projectTypeFoundryImg from '../assets/images/project_type_foundry_1798435522824.jpg';

export type RouteKey = 'home' | 'about' | 'work' | 'notes' | 'contact';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Security' | 'AI Tools' | 'Data & BI' | 'Media & Web';
  year: string;
  role: string;
  client: string;
  summary: string;
  details: string[];
  stack: string[];
  repoUrl: string;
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
  track: 'QA & Testing' | 'IT Systems' | 'Builder';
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
  category: 'QA Craft' | 'Architecture' | 'Field Notes';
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
  brand: 'Ismayil Tahmazov',
  fullName: 'Ismayil Tahmazov',
  title: 'QA Engineer · IT Specialist · AI & Web Builder',
  kicker: 'QA Engineering & Software Craft',
  headline: 'I find bugs before users do—and build clean web systems to test them.',
  lead: 'IT Specialist with 4+ years in infrastructure support at Efir-az MMC, now focused on manual & automated QA (Playwright, Pytest, Postman, SQL) alongside TypeScript, AI, and data applications.',
  location: 'Baku, Azerbaijan',
  availability: 'Open to full-time on-site QA roles in Baku and remote freelance QA, data, or web engagements.',
  email: 'tahmazov.ismayil@gmail.com',
  heroImage: '/assets/aistudio/_____________________________________________a59b8596.png',
  heroImageAlt: 'Studio portrait of Ismayil Tahmazov',
  socials: [
    { label: 'GitHub', href: 'https://github.com/IsmayilOfficial', handle: '@IsmayilOfficial' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ismayil-tahmazov-3bab17141/', handle: 'in/ismayil-tahmazov' },
  ],
};

export const HERO_METRICS = [
  { value: '142', label: 'Public GitHub Repositories' },
  { value: '4+ yrs', label: 'IT Support at Efir-az MMC' },
  { value: '2019', label: 'Shipping Code on GitHub Since' },
  { value: '6', label: 'Core Stacks: Python, TS, Rust, Kotlin, Swift, SQL' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'isisec',
    title: 'isiSec — Endpoint Security Prototype',
    category: 'Security',
    year: '2026',
    role: 'Creator & QA Lead',
    client: 'Open Source Prototype',
    summary: 'Windows antivirus prototype combining a 4-layer scanner (SHA-256, YARA, heuristics, optional cloud lookup), ransomware behavior monitor, AES-256-GCM quarantine, and browser extension.',
    details: [
      'Architected a Rust scanning core paired with Electron, React, and TypeScript IPC bridges.',
      'Implemented AES-256-GCM quarantine vault workflows, update signing concepts, and threat-modeling notes.',
      'Explicitly documented which detection modules are live vs. simulated as part of disciplined QA verification.',
    ],
    stack: ['Rust', 'Electron', 'React', 'TypeScript'],
    repoUrl: 'https://github.com/IsmayilOfficial/isi_sec',
    image: projectCloudTelemetryImg,
    imageAlt: 'Minimalist studio workstation showing light-mode analytical and security monitoring metrics',
    featured: true,
    outcome: '4-layer scanner + AES-256-GCM quarantine',
    liveLabel: 'View Case & Repo',
  },
  {
    id: 'nigar-headhunter',
    title: 'Nigar — Multilingual AI Career Assistant',
    category: 'AI Tools',
    year: '2026',
    role: 'Creator & Builder',
    client: 'Localized AI Tooling',
    summary: 'AI career assistant localized in Azerbaijani and Russian for candidate profiling, ATS-friendly CVs, tailored cover letters, vacancy matching, and interview preparation.',
    details: [
      'Designed structured LLM prompt flows tailored to Azerbaijani and Russian job-market phrasing.',
      'Built candidate profile parsing, ATS resume generation, and interactive interview preparation modules.',
      'Tested edge cases across Cyrillic, Latin, and Azerbaijani diacritics to ensure clean document export.',
    ],
    stack: ['TypeScript', 'React', 'LLM Integration', 'Localization'],
    repoUrl: 'https://github.com/IsmayilOfficial/Nigar-headhunter',
    image: projectEditorialCmsImg,
    imageAlt: 'Silver laptop on limestone desk displaying a clean editorial layout',
    featured: true,
    outcome: 'Full AZ & RU ATS resume localization',
    liveLabel: 'View Case & Repo',
  },
  {
    id: 'mini-bi',
    title: 'Mini BI (FMdataA) — Data Analytics Workspace',
    category: 'Data & BI',
    year: '2026',
    role: 'Creator & Data Analyst',
    client: 'Self-Service BI Tool',
    summary: 'Lightweight Power BI-style workspace supporting CSV/Excel import, automated data cleaning, cross-filtered charts, and narrative insights in Azerbaijani or English.',
    details: [
      'Built client-side ingestion and cleaning pipelines for messy spreadsheet exports.',
      'Added interactive cross-filtering across KPI cards and chart views, verifying totals against raw dataset rows.',
      'Generated automated bilingual summary insights in Azerbaijani and English.',
    ],
    stack: ['TypeScript', 'Data Cleaning', 'Cross-Filtering', 'Bilingual Insights'],
    repoUrl: 'https://github.com/IsmayilOfficial/FMdataA',
    image: projectDesignSystemImg,
    imageAlt: 'Overhead studio flat-lay of analytical grid layouts and wireframe specifications',
    featured: false,
    outcome: 'CSV/Excel import with bilingual insights',
    liveLabel: 'View Case & Repo',
  },
  {
    id: 'starrywalls',
    title: 'StarryWalls — Adaptive Desktop Wallpaper Studio',
    category: 'AI Tools',
    year: '2026',
    role: 'Creator & Designer',
    client: 'Desktop Utility',
    summary: 'AI wallpaper generator featuring a Windows taskbar and icon safe-zone grid, daily automatic rotation, and live sky/weather atmosphere blending.',
    details: [
      'Integrated a visual safe-zone overlay so generated desktop wallpapers leave clean contrast behind Windows icons.',
      'Implemented live weather and time-of-day blending rules alongside daily wallpaper scheduling.',
    ],
    stack: ['TypeScript', 'Canvas / UI Grid', 'Weather Blending', 'AI Generation'],
    repoUrl: 'https://github.com/IsmayilOfficial/StarryWalls',
    image: projectTypeFoundryImg,
    imageAlt: 'Clean editorial monograph layout resting on a travertine table in natural daylight',
    featured: false,
    outcome: 'Windows safe-zone grid + live sky sync',
    liveLabel: 'View Case & Repo',
  },
  {
    id: 'kinovault',
    title: 'KinoVault — Online Cinema Web App',
    category: 'Media & Web',
    year: '2026',
    role: 'Frontend Developer',
    client: 'Media Catalog App',
    summary: 'Web application for an online cinema catalog, paired with media-focused builds like cutbench (video editing) and LightNews (news portal).',
    details: [
      'Structured browsable media discovery, watchlists, and responsive layout states in TypeScript.',
      'Used as a live exploratory testing target for UI regression, responsive breakpoints, and state edge cases.',
    ],
    stack: ['TypeScript', 'React', 'Responsive UI'],
    repoUrl: 'https://github.com/IsmayilOfficial/KinoVault',
    featured: false,
    outcome: 'Fast catalog browsing & QA testbed',
    liveLabel: 'View Case & Repo',
  },
  {
    id: 'youtube-data-suite',
    title: 'YouTube Data & Sentiment Research Suite',
    category: 'Data & BI',
    year: '2020',
    role: 'Data Analyst',
    client: 'Open Data Research',
    summary: 'Collection of Python and Jupyter Notebook studies exploring YouTube trending longevity, comment sentiment, aspect-based NLP, and cross-cultural popularity.',
    details: [
      'Built Random Forest models predicting trending duration from views, comment volume, and publication timing.',
      'Performed aspect-based sentiment analysis (ABSA), emoji/text correlation, and web scraping pipelines.',
    ],
    stack: ['Python', 'Jupyter Notebook', 'NLP', 'Random Forest'],
    repoUrl: 'https://github.com/IsmayilOfficial/YouTube-Analysis',
    featured: false,
    outcome: '15+ published analytical notebooks',
    liveLabel: 'View Case & Repo',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'exp-qa',
    period: 'Ongoing',
    role: 'Freelance QA Engineer',
    organization: 'Web Applications & Client Projects',
    location: 'Baku / Remote',
    track: 'QA & Testing',
    summary: 'Testing web applications for real business logic beyond surface UI clicks—focusing on regression safety, role permissions, API contracts, and SQL data accuracy.',
    highlights: [
      'Write UI automation suites with Python, Playwright, and Pytest alongside manual exploratory regression runs.',
      'Verify API endpoints in Postman and cross-check calculated report figures directly in SQL databases.',
      'Document reproducible bug reports with exact steps, screenshots, SQL evidence, and expected vs. actual results.',
    ],
  },
  {
    id: 'exp-efir',
    period: '2021 — Present',
    role: 'IT Specialist',
    organization: 'Efir-az MMC',
    location: 'Baku, Azerbaijan',
    track: 'IT Systems',
    summary: 'Managing day-to-day enterprise IT operations, endpoint reliability, network connectivity, and business software support.',
    highlights: [
      'Administer Windows workstations, Active Directory accounts, Group Policy (GPO), and LAN/WAN/Wi-Fi infrastructure.',
      'Provide hands-on technical troubleshooting across MS Office, Outlook, and 1C enterprise workflows.',
    ],
  },
  {
    id: 'exp-ai-builder',
    period: '2024 — 2026',
    role: 'AI & Full-Stack Builder',
    organization: 'Independent Projects on GitHub',
    location: 'GitHub (@IsmayilOfficial)',
    track: 'Builder',
    summary: 'Building AI-assisted prototypes and web tools—then running them through strict exploratory QA to break, fix, and document real vs. simulated boundaries.',
    highlights: [
      'Shipped TypeScript, React, Rust, and Electron prototypes including isiSec, Nigar, Mini BI, StarryWalls, and KinoVault.',
      'Also building Cikumas, a dedicated public QA practice suite with test plans, sample bug reports, and automated checks.',
    ],
  },
  {
    id: 'exp-mobile-data',
    period: '2019 — 2023',
    role: 'Mobile & Data Analysis Developer',
    organization: 'Android, iOS & Jupyter Research',
    location: 'GitHub Archive',
    track: 'Builder',
    summary: 'Built native mobile applications in Kotlin, Java, and Swift alongside Python data-science notebooks analyzing YouTube trends and Airbnb reviews.',
    highlights: [
      'Published Android apps covering runtime permissions, Firebase uploads, sensors/maps, and audio recording.',
      'Authored 15+ Jupyter Notebooks applying NLP sentiment analysis, web scraping, and Random Forest modeling.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'qa-testing',
    heading: 'QA Engineering & Data Verification',
    items: [
      'Manual & Regression Testing',
      'Python + Playwright + Pytest',
      'Postman API Testing',
      'SQL Data & Report Accuracy',
      'Permissions & Role Boundary Checks',
      'Jira & Structured Bug Reporting',
    ],
  },
  {
    id: 'web-ai',
    heading: 'Web, AI & Systems Stack',
    items: [
      'TypeScript & JavaScript (56+ repos)',
      'React, Vite & Tailwind CSS',
      'Python & Jupyter Notebooks',
      'Rust & Electron Prototyping',
      'Node.js, Express & REST APIs',
      'LLM Integration & Prompt Evaluation',
    ],
  },
  {
    id: 'it-mobile',
    heading: 'IT Infrastructure & Mobile',
    items: [
      'Windows, Active Directory & GPO',
      'LAN / WAN / Wi-Fi Administration',
      '1C & Enterprise User Support',
      'Android (Kotlin & Java)',
      'iOS (Swift & SwiftUI)',
      'Firebase Auth & Storage',
    ],
  },
];

export const NOTES: NoteArticle[] = [
  {
    id: 'beyond-button-clicks',
    title: 'Testing Beyond Button Clicks: Permissions, Regression, and SQL Truth',
    category: 'QA Craft',
    publishedAt: 'December 2026',
    readTime: '5 min read',
    excerpt: 'Why checking that a form submits is only 10% of QA—and how verifying database numbers in SQL and testing role boundaries catches real production defects.',
    keyTakeaway: 'A user interface can look green while the underlying report numbers or permission boundaries silently fail. Always verify the database and API contract.',
    paragraphs: [
      'When teams rush a release, manual checks often stop at the happy path: open page, click submit, see toast. Yet the bugs that hurt businesses most live underneath the surface—stale totals on summary dashboards, users seeing records from another role, or edge cases introduced by an unrelated fix.',
      'My QA workflow starts by treating every application as three layers: UI state, API contract in Postman, and persisted data in SQL. If a dashboard shows a monthly total, I verify that number directly against the underlying query rather than trusting the frontend calculation.',
      'Combining exploratory manual testing with focused Playwright and Pytest regression suites lets small teams move fast without re-introducing old bugs.',
    ],
  },
  {
    id: 'build-with-ai-hunt-bugs',
    title: 'Build with AI, Hunt Bugs Like a QA: Honest Labeling in Prototypes',
    category: 'QA Craft',
    publishedAt: 'December 2026',
    readTime: '4 min read',
    excerpt: 'How using my own AI-assisted TypeScript and Rust projects as QA test labs sharpens edge-case discovery and teaches strict honesty about what is real vs. simulated.',
    keyTakeaway: 'Knowing the difference between a working system and a simulated stub is a core QA engineering skill.',
    paragraphs: [
      'Over 2026 I accelerated my prototyping workflow using AI coding tools—shipping concepts like isiSec (Rust + Electron), Nigar (multilingual career assistant), and Mini BI. Generating a first version quickly is easy; making it reliable is where engineering discipline begins.',
      'Every generated app goes straight into an exploratory QA pass: malformed inputs, empty states, permissions, localization edge cases, and clear labeling of any simulated components.',
      'That habit translates directly to client QA work: I use AI to accelerate test-case brainstorming, then verify every single assertion manually before trusting the result.',
    ],
  },
  {
    id: 'it-support-to-qa',
    title: 'What Four Years of IT Support Teaches You About Software Quality',
    category: 'Field Notes',
    publishedAt: 'November 2026',
    readTime: '4 min read',
    excerpt: 'Supporting real users on Windows, Active Directory, networks, and 1C at Efir-az MMC builds an instinct for reproducible bug reports and root-cause debugging.',
    keyTakeaway: 'Fix the cause, not the symptom—and write bug reports that developers can reproduce on the first try.',
    paragraphs: [
      'Working as an IT Specialist since 2021 means seeing software break in real environments: slow office networks, permission misconfigurations in Active Directory and Group Policy, and confused users trying to finish daily work in 1C or browser tools.',
      'In IT support, guessing does not close tickets. You learn to isolate variables systematically—checking logs, network paths, user permissions, and exact reproduction steps.',
      'That root-cause mindset is the foundation of great QA engineering: calm triage, clear reproduction steps with evidence, and zero assumptions.',
    ],
  },
  {
    id: 'lessons-from-142-repos',
    title: 'From Kotlin & Jupyter Notebooks to TypeScript & Rust: Patterns Across 142 Repos',
    category: 'Architecture',
    publishedAt: 'October 2026',
    readTime: '5 min read',
    excerpt: 'Looking back at a GitHub history stretching from 2019 Android and YouTube data-analysis notebooks to modern full-stack TypeScript web tools.',
    keyTakeaway: 'Working across mobile, data pipelines, and web frontends makes it far easier to spot where integrations break.',
    paragraphs: [
      'My public repositories on GitHub span several waves: 2019–2020 Python & Jupyter notebooks analyzing YouTube trends and sentiment, native Android apps in Kotlin and Java, SwiftUI mobile experiments, and dozens of recent TypeScript, React, and Vue web applications.',
      'Understanding how a mobile client requests permissions, how a Python notebook cleans messy CSVs, and how a TypeScript backend validates payloads gives you a 360-degree map of failure points when testing any modern product.',
    ],
  },
];

export const MARQUEE_ITEMS = [
  'Manual & Automated QA',
  'Python · Playwright · Pytest',
  'Postman & SQL Verification',
  'TypeScript & React',
  'AI & Data Applications',
  'IT Systems & Active Directory',
];
