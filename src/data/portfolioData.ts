export type CapabilityId = 1 | 2 | 3 | 4 | 5;

export type ExperienceCategory = 'All' | 'Product Design' | 'Research' | 'Web3';

export type ProjectCategory = 'All' | 'Product & UI/UX' | 'Web3' | 'Hackathons';

export interface CapabilityItem {
  id: CapabilityId;
  label: string;
  shortDesc: string;
}

export interface SoftwareTool {
  id: string;
  name: string;
  shortCode: string;
  category: string;
  accentColor: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  category: Exclude<ExperienceCategory, 'All'>;
  capabilities: CapabilityId[];
  impactMetric: string;
  highlights: string[];
  links?: { label: string; href: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: Exclude<ProjectCategory, 'All'>;
  capabilities: CapabilityId[];
  badge?: string;
  summary: string;
  deliverables: string[];
  impact: string;
  tools: string[];
  links: { label: string; href: string }[];
  wireframePreview: {
    canvasLabel: string;
    metrics: { label: string; value: string }[];
    flows: string[];
  };
}

export interface FeaturedWorkItem {
  id: string;
  title: string;
  client: string;
  year: string;
  discipline: string;
  outcome: string;
  caption: string;
  imagePath: string;
  imageAlt: string;
  spanClass: string;
  projectId?: string;
}

export const FEATURED_GALLERY: FeaturedWorkItem[] = [
  {
    id: 'fw-quickbite',
    title: 'QuickBite Buyer & Vendor App',
    client: 'QuickBite',
    year: '2026',
    discipline: 'Mobile Product UI · Design System',
    outcome: '+20% Checkout · -30% Handoff',
    caption:
      'Dual-sided ordering and vendor fulfillment flows across 30+ Figma screens, validated with 15 usability test participants.',
    imagePath: '/src/assets/images/featured_quickbite_app_1796254240678.jpg',
    imageAlt: 'QuickBite buyer checkout and vendor dashboard mobile UI showcase on dark studio screens',
    spanClass: 'md:col-span-7',
    projectId: 'quickbite-case',
  },
  {
    id: 'fw-swiftydrop',
    title: 'SwiftyDrop Guard Mini App',
    client: 'SwiftyEx Bot Hackathon',
    year: '2026',
    discipline: 'Telegram Mini App · Web3 Security',
    outcome: '2nd Overall Winner',
    caption:
      'Telegram-first airdrop security scanner featuring wallet safety checks, scam intelligence alerts, and gamified verification tasks.',
    imagePath: '/src/assets/images/featured_swiftydrop_miniapp_1796254242064.jpg',
    imageAlt: 'SwiftyDrop Guard dark-mode Telegram mini app UI showing wallet safety score and scam check screens',
    spanClass: 'md:col-span-5',
    projectId: 'swiftydrop-guard',
  },
  {
    id: 'fw-bitspro',
    title: 'BitsPro Brand & Product System',
    client: 'BitsPro',
    year: '2026',
    discipline: 'Product Screens · Brand Identity',
    outcome: '20+ Screens Shipped',
    caption:
      'End-to-end user flows, reusable component tokens, and cohesive visual identity uniting analytics and workspace interfaces.',
    imagePath: '/src/assets/images/featured_bitspro_brand_1796254242126.jpg',
    imageAlt: 'BitsPro modular product UI screens, typography tokens, and brand identity system layout',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'fw-forge',
    title: 'Forge Workforce Platform',
    client: 'Forge',
    year: '2026',
    discipline: 'Web & Mobile · Interactive Prototype',
    outcome: 'High-Fidelity System',
    caption:
      'Construction workforce dispatch web platform and mobile crew roster flows built with crisp hierarchy and industrial contrast.',
    imagePath: '/src/assets/images/featured_forge_platform_1796254240434.jpg',
    imageAlt: 'Forge construction workforce web dashboard and mobile schedule UI mockup',
    spanClass: 'md:col-span-7',
    projectId: 'forge',
  },
];

export const PROFILE = {
  name: 'Daniel Adedokun',
  role: 'Product Designer | UI/UX Designer',
  location: 'Lagos, Nigeria (Open to remote roles)',
  year: '2026',
  email: 'adedokundaniel16@gmail.com',
  phone: '+234810 170 2279',
  phoneHref: 'tel:+2348101702279',
  portraitPath: '/assets/aistudio/Profesional_d125d1b1.png',
  resumePath: '/assets/aistudio/Daniel_Adedokun_Resume_CV__1__bc410fcc.pdf',
  bioLead:
    'Product designer blending behavioral research (persuasive computing and HCI) with hands-on UI/UX design for web and mobile.',
  bioSub:
    '100+ Figma screens shipped across mobile and web, with reusable design systems built across multiple products.',
  aboutHighlights: [
    'Placed 7th of 1,600+ applicants at GTCO Squad Hackathon 3.0 and 2nd overall at SwiftyEx Bot Hackathon',
    'Cut design-to-dev handoff time by 30% and improved checkout completion by 20% at QuickBite',
    'Consolidated 3 separate UI patterns into one design system at Trueminds Innovation, cutting review cycles by 20%',
    "Currently designing product screens & brand identity at BitsPro and researching AI-driven persuasive computing at Dalhousie University's Persuasive Computing Lab",
  ],
  links: [
    { label: 'Portfolio', href: '#top' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/search/results/all/?keywords=Daniel%20Adedokun' },
    { label: 'Behance', href: 'https://www.behance.net/search/projects/Daniel%20Adedokun' },
    { label: 'GitHub', href: 'https://github.com/search?q=Daniel+Adedokun' },
  ],
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 1,
    label: 'UI/UX & Product Design',
    shortDesc: 'End-to-end web & mobile interfaces, information architecture, and user flows.',
  },
  {
    id: 2,
    label: 'Design Systems',
    shortDesc: 'Tokenized component libraries that accelerate engineering handoff and consistency.',
  },
  {
    id: 3,
    label: 'UX & Persuasive Research',
    shortDesc: 'Usability testing, HCI methods, and behavioral research for higher conversion.',
  },
  {
    id: 4,
    label: 'Prototyping & Web3',
    shortDesc: 'High-fidelity interactive prototypes, Telegram mini apps, and Web3 experiences.',
  },
  {
    id: 5,
    label: 'Frontend & Prototyping Code',
    shortDesc: 'Production-aware HTML, CSS, JavaScript, Python, and Git collaboration.',
  },
];

export const SOFTWARES: SoftwareTool[] = [
  { id: 'figma', name: 'Figma', shortCode: 'Fg', category: 'Interface & Systems', accentColor: '#B8FF2C' },
  { id: 'framer', name: 'Framer', shortCode: 'Fr', category: 'Interactive Sites', accentColor: '#FFFFFF' },
  { id: 'photoshop', name: 'Photoshop', shortCode: 'Ps', category: 'Visual & Brand', accentColor: '#31A8FF' },
  { id: 'figjam', name: 'FigJam', shortCode: 'Fj', category: 'Flows & Research', accentColor: '#A259FF' },
  { id: 'lottie', name: 'LottieFiles', shortCode: 'Lf', category: 'Motion Assets', accentColor: '#00DDB3' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bitspro',
    role: 'UI/UX Designer',
    organization: 'BitsPro',
    period: 'Aug 2026 – Present',
    category: 'Product Design',
    capabilities: [1, 2],
    impactMetric: '20+ screens & brand identity',
    highlights: [
      'Designed 20+ product screens and mapped the user flows behind them, from early structure to high-fidelity UI.',
      "Created the product's brand design, giving it a consistent visual identity across screens.",
    ],
  },
  {
    id: 'dalhousie',
    role: 'Persuasive Computing Researcher',
    organization: 'Persuasive Computing Lab, Dalhousie University, Canada',
    period: 'Aug 2026 – Present',
    location: 'Remote',
    category: 'Research',
    capabilities: [3, 1],
    impactMetric: 'AI-driven HCI & behavior',
    highlights: [
      'Conducting research in persuasive computing, exploring how AI-driven systems can influence and support user behavior.',
      'Investigating HCI methods to design more engaging, user-centered persuasive technologies.',
    ],
  },
  {
    id: 'quickbite',
    role: 'UI/UX Designer',
    organization: 'QuickBite',
    period: 'May 2026 – Aug 2026',
    category: 'Product Design',
    capabilities: [1, 2, 3],
    impactMetric: '-30% handoff · +20% checkout',
    highlights: [
      'Delivered 30+ screens for buyers and vendors, cutting design-to-dev handoff time by 30% through reusable design systems.',
      'Conducted user research with 15 participants to identify friction points, improving checkout completion by 20%.',
    ],
    links: [
      { label: 'Live', href: '#projects' },
      { label: 'Behance', href: 'https://www.behance.net/search/projects/QuickBite' },
    ],
  },
  {
    id: 'trueminds',
    role: 'UI/UX Designer',
    organization: 'Trueminds Innovation',
    period: 'Feb 2026 – Apr 2026',
    category: 'Product Design',
    capabilities: [1, 2],
    impactMetric: '-20% design review cycles',
    highlights: [
      'Designed 20+ web and mobile screens in Figma, standardizing components into a shared design system.',
      'Consolidated 3 separate UI patterns into one design system, reducing design review cycles by 20%.',
    ],
  },
  {
    id: 'freelance',
    role: 'UI/UX Designer',
    organization: 'Freelance',
    period: 'Apr 2023 – Aug 2026',
    category: 'Web3',
    capabilities: [1, 4],
    impactMetric: 'Web3 communities & launches',
    highlights: [
      'Designed landing pages and product screens for Web3 professionals and communities.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'quickbite-case',
    title: 'QuickBite Commerce System',
    subtitle: 'Multi-sided Buyer & Vendor Experience',
    date: 'May 2026 – Aug 2026',
    category: 'Product & UI/UX',
    capabilities: [1, 2, 3],
    badge: '+20% Checkout',
    summary:
      'Redesigned core ordering and vendor management journeys across 30+ Figma screens backed by usability testing with 15 participants.',
    deliverables: [
      '30+ high-fidelity buyer and vendor product screens',
      'Reusable component & token design system (-30% dev handoff time)',
      '15-participant moderated usability study & checkout funnel overhaul',
    ],
    impact: 'Improved checkout completion by 20% and reduced engineering handoff overhead by 30%.',
    tools: ['Figma', 'FigJam', 'Usability Testing', 'Design Systems'],
    links: [
      { label: 'View Case Study', href: '#projects' },
      { label: 'Behance', href: 'https://www.behance.net/search/projects/QuickBite' },
    ],
    wireframePreview: {
      canvasLabel: 'Buyer Checkout & Vendor Flow',
      metrics: [
        { label: 'Screens Shipped', value: '30+' },
        { label: 'Handoff Time', value: '-30%' },
        { label: 'Checkout Lift', value: '+20%' },
      ],
      flows: ['Discovery Feed', 'Cart Review', 'One-Tap Checkout', 'Vendor Fulfillment'],
    },
  },
  {
    id: 'forge',
    title: 'Forge',
    subtitle: 'Construction Workforce Website & App',
    date: 'May 2026',
    category: 'Product & UI/UX',
    capabilities: [1, 4],
    badge: 'Product Launch',
    summary:
      'Designed a high-trust construction workforce platform landing page and mobile app flows with deliberate visual hierarchy, color system, and interactive prototypes.',
    deliverables: [
      'Modern conversion-focused landing page and product showcase',
      'End-to-end workforce onboarding and scheduling interactive prototype',
      'Cohesive visual hierarchy, industrial color system, and typographic scale',
    ],
    impact: 'Unified web acquisition and field worker onboarding into a single high-contrast system.',
    tools: ['Figma', 'High-Fidelity Prototyping', 'User Flows'],
    links: [
      { label: 'Behance', href: 'https://www.behance.net/search/projects/Forge' },
    ],
    wireframePreview: {
      canvasLabel: 'Workforce Dispatch & Web Hero',
      metrics: [
        { label: 'Core Flows', value: '04' },
        { label: 'Prototype Fidelity', value: 'High' },
        { label: 'Target Platform', value: 'Web + App' },
      ],
      flows: ['Hero Value Prop', 'Crew Matching', 'Shift Roster', 'Site Verification'],
    },
  },
  {
    id: 'swiftydrop-guard',
    title: 'SwiftyDrop Guard',
    subtitle: 'SwiftyEx Bot Hackathon · Telegram Mini App',
    date: 'June 2026',
    category: 'Hackathons',
    capabilities: [3, 4, 5],
    badge: '2nd Overall',
    summary:
      'Led a team to design and build a Telegram-first airdrop-security mini app covering scam intelligence, wallet safety checks, and gamified tasks.',
    deliverables: [
      'Telegram Mini App UI architecture optimized for mobile thumb reach',
      'Scam intelligence & wallet risk-check diagnostic screens',
      'Gamified safety verification loops engineered with persuasive UX cues',
    ],
    impact: 'Placed 2nd Overall at the SwiftyEx Bot Hackathon against competitive Web3 teams.',
    tools: ['Figma', 'Telegram Mini App UX', 'Web3 Security', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/search?q=SwiftyDrop+Guard' },
    ],
    wireframePreview: {
      canvasLabel: 'Telegram Wallet Safety Scanner',
      metrics: [
        { label: 'Placement', value: '2nd Place' },
        { label: 'Interface', value: 'Telegram' },
        { label: 'Core Loop', value: 'Risk Audit' },
      ],
      flows: ['Wallet Connect', 'Contract Risk Score', 'Scam Alert Card', 'Quest Streak'],
    },
  },
  {
    id: 'gtco-squad-hgs',
    title: 'GTCO Squad Hackathon 3.0 — Team HGS',
    subtitle: 'Full-Stack & Product Sprint',
    date: 'May 2026',
    category: 'Hackathons',
    capabilities: [1, 4, 5],
    badge: '7th of 1,600+',
    summary:
      'Advanced through DSA, full-stack, and LeetCode-style technical rounds before leading Team HGS to design and ship a live landing page in 4 days.',
    deliverables: [
      'Rapid product framing, wireframes, and responsive UI system',
      'Production HTML/CSS/JavaScript landing page shipped in 96 hours',
      'Cross-functional coordination across technical algorithm and UI tracks',
    ],
    impact: 'Ranked 7th out of 1,600+ applicants nationwide in GTCO Squad Hackathon 3.0.',
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript', 'GitHub'],
    links: [
      { label: 'GitHub', href: 'https://github.com/search?q=Team+HGS+GTCO' },
      { label: 'Behance', href: 'https://www.behance.net/search/projects/GTCO' },
    ],
    wireframePreview: {
      canvasLabel: '4-Day Sprint Launch Architecture',
      metrics: [
        { label: 'Ranking', value: 'Top 0.5%' },
        { label: 'Applicants', value: '1,600+' },
        { label: 'Ship Time', value: '4 Days' },
      ],
      flows: ['DSA Qualifier', 'System Design', 'UI Sprint', 'Live Deployment'],
    },
  },
  {
    id: 'ernest-web3',
    title: 'Ernest of Web3',
    subtitle: 'Interactive Web3 Portfolio',
    date: 'Dec 2025',
    category: 'Web3',
    capabilities: [1, 4],
    badge: 'Web3 Identity',
    summary:
      'Designed a modern responsive Web3 portfolio showcasing on-chain projects, community achievements, and digital presence.',
    deliverables: [
      'Responsive desktop and mobile portfolio layouts in Figma',
      'Interactive showcase modules balancing bold aesthetics with clarity',
      'Custom interaction states and visual hierarchy for Web3 storytelling',
    ],
    impact: 'Elevated personal brand positioning for Web3 ecosystem collaborations.',
    tools: ['Figma', 'Responsive Design', 'Interaction Design'],
    links: [
      { label: 'Behance', href: 'https://www.behance.net/search/projects/Ernest+of+Web3' },
    ],
    wireframePreview: {
      canvasLabel: 'Web3 Showcase & Proof Grid',
      metrics: [
        { label: 'Breakpoints', value: 'Desktop + Mobile' },
        { label: 'Focus', value: 'Interaction' },
        { label: 'Year', value: '2025' },
      ],
      flows: ['Identity Hero', 'On-Chain Milestones', 'Collab Matrix', 'Direct Contact'],
    },
  },
];

export const EDUCATION = {
  institution: 'Obafemi Awolowo University (OAU), Ile-Ife, Nigeria',
  degree: 'B.Sc. Computer Science with Mathematics',
  expected: 'Expected 2028',
  coursework: [
    'HCI (Human-Computer Interaction)',
    'Calculus',
    'System Analysis & Design',
    'Object-Oriented Programming',
    'Business & Commercial Programming',
    'Database Systems',
    'Automata Theory & Computability',
  ],
};

export const SKILLS_MATRIX = [
  {
    group: 'Design Craft',
    items: [
      'User Interface Design',
      'User Experience Design',
      'User Research',
      'Usability Testing',
      'Wireframing',
      'Prototyping',
      'Design Systems',
      'Information Architecture',
      'Interaction Design',
      'Responsive Web Design',
    ],
  },
  {
    group: 'Design Tools',
    items: ['Figma', 'FigJam', 'Framer', 'Adobe Photoshop', 'Canva', 'LottieFiles'],
  },
  {
    group: 'Engineering & Code',
    items: ['HTML', 'CSS', 'JavaScript', 'Python', 'PHP', 'Git', 'GitHub'],
  },
];
