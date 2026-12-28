export interface SkillItem {
  index: string;
  name: string;
  discipline: string;
  description: string;
  tools: string[];
  levelLabel: string;
  proficiency: number; // visual bar scale 0-100
  link?: string;
  linkLabel?: string;
}


export interface ServiceItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  turnaround: string;
}

export type ShowcaseCategory = 'All' | 'Drafting' | 'Structural' | 'Documentation';

export interface ShowcaseItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ShowcaseCategory, 'All'>;
  status: string;
  summary: string;
  details: string;
  topics: string[];
  tools: string[];
  image: string;
  cropBorder?: boolean;
}

export interface GalleryItem {
  id: string;
  plate: string;
  title: string;
  category: string;
  medium: string;
  year: string;
  caption: string;
  image: string;
  cropBorder?: boolean;
  objectPosition?: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  focus: string;
  link?: string;
  linkLabel?: string;
}

/**
 * Editable Profile & Contact Configuration
 * Replace placeholder WhatsApp number or social URLs with your live links anytime.
 */
export const PROFILE = {
  name: 'Rim Bdr Kawar',
  shortMark: 'RK',
  role: 'Civil Engineering Student',
  headline: 'Building Ideas Into Reality.',
  subheadline: 'Aspiring Civil Engineer | Creative Thinker | Future Innovator.',
  typingRoles: [
    'Civil Engineering Student',
    'Future Engineer',
    'Creative Thinker',
  ],
  email: 'rimbdrkawar16@gmail.com',
  whatsappNumber: '9779703565921',
  whatsappDisplay: '+977 970-356-5921',
  birthDate: 'November 16, 2001',
  location: 'Srinagar, Salyan, Nepal',
  availability: 'Open to internships, CAD commissions & collaborations',
  heroPortrait: '/assets/aistudio/file_00000000fee891fa928ade0e2008d89b_2f95dbe6.png',
  aboutPortrait: '/assets/aistudio/file_000000007d7c92a79aa85b0aaece036e_258f5caf.png',
  studioImage: '/src/assets/images/about_studio_drafting_1798456739995.jpg',
  digitalSolutionUrl: 'https://digitalsolutionnepal.com',
  intro:
    'I approach civil engineering as the disciplined intersection of structural logic and timeless form—translating architectural vision into precise drawings, dependable models, and buildable reality.',
  socials: {
    facebook: 'https://www.facebook.com', // Replace with your exact Facebook profile URL
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    instagram: 'https://instagram.com',
    behance: 'https://behance.net',
  },
};

export const HERO_HIGHLIGHTS = [
  { label: 'Discipline', value: 'Civil Engineering' },
  { label: 'Primary Tools', value: 'AutoCAD · ETABS' },
  { label: 'Focus Areas', value: 'Structural & Drafting' },
  { label: 'Status', value: 'B.E. Student · Available' },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2022 — Present',
    degree: 'Bachelor of Civil Engineering',
    institution: 'Faculty of Engineering & Architecture',
    focus:
      'Structural analysis, reinforced concrete design, geotechnical foundations, surveying, and transportation systems.',
  },
  {
    period: '2023 — 2025',
    degree: 'Applied AutoCAD & ETABS Study',
    institution: 'Technical Drafting & Structural Analysis Coursework',
    focus:
      'Hands-on academic practice in 2D construction documentation using AutoCAD and 3D structural frame modeling and analysis in ETABS.',
  },
  {
    period: '2025 — Present',
    degree: 'Practical AI & Prompt Engineering',
    institution: 'Digital Solution Nepal',
    focus:
      'Learning practical Artificial Intelligence tools, prompt engineering, and modern digital workflows for engineering study and productivity.',
    link: 'https://digitalsolutionnepal.com',
    linkLabel: 'Visit Digital Solution',
  },
  {
    period: '2020 — 2022',
    degree: 'Higher Secondary (+2 Science)',
    institution: 'Physical Science & Mathematics Stream',
    focus:
      'Built strong analytical foundations in calculus, engineering mechanics, physics, and geometric drafting.',
  },
];

export const AMBITIONS = [
  {
    index: '01',
    title: 'Resilient Structural Systems',
    text: 'Designing safe, seismic-aware reinforced concrete and steel structures tailored to real terrain and climate demands.',
  },
  {
    index: '02',
    title: 'Precision Digital Delivery',
    text: 'Combining engineering fundamentals with AutoCAD and ETABS workflows so every calculation and drawing reads with clarity.',
  },
  {
    index: '03',
    title: 'Sustainable Urban Growth',
    text: 'Contributing to civic infrastructure, pedestrian bridges, and public spaces that serve communities with longevity and restraint.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    index: '01',
    name: 'AutoCAD',
    discipline: '2D Drafting & Documentation',
    description:
      'Layered floor plans, structural elevations, rebar detailing, section cuts, and print-ready construction sheets to standard drawing scales.',
    tools: ['Layer Standards', 'Xrefs', 'Sheet Sets'],
    levelLabel: 'Core Proficiency',
    proficiency: 92,
  },
  {
    index: '02',
    name: 'ETABS',
    discipline: 'Structural Modeling & Analysis',
    description:
      '3D building frame modeling, gravity and lateral load combinations, seismic response basics, and member force interpretation for RCC structures.',
    tools: ['Frame Modeling', 'Load Combinations', 'Seismic Analysis'],
    levelLabel: 'Academic Study & Practice',
    proficiency: 80,
  },
  {
    index: '03',
    name: 'Civil Engineering',
    discipline: 'Core Fundamentals',
    description:
      'Applied knowledge across surveying, soil mechanics, fluid hydraulics, construction materials, and highway geometric design principles.',
    tools: ['Surveying', 'Concrete Tech', 'Hydraulics'],
    levelLabel: 'Academic Core',
    proficiency: 88,
  },
  {
    index: '04',
    name: 'Structural Design',
    discipline: 'Load & Member Analysis',
    description:
      'Understanding of load paths, shear force and bending moment behavior, slab-beam-column framing, and preliminary member sizing.',
    tools: ['RCC Framing', 'Load Paths', 'Steel Trusses'],
    levelLabel: 'Developing Mastery',
    proficiency: 80,
  },
  {
    index: '05',
    name: 'Microsoft Office',
    discipline: 'Analysis & Reporting',
    description:
      'Structured quantity estimation sheets in Excel, clean technical reports in Word, and clear project review decks in PowerPoint.',
    tools: ['Excel BOQ', 'Word Reports', 'PowerPoint'],
    levelLabel: 'Core Proficiency',
    proficiency: 94,
  },
  {
    index: '06',
    name: 'Technical Drawing',
    discipline: 'Orthographic & Sectioning',
    description:
      'Accurate representation of isometric projections, foundation details, staircase geometry, and dimensioning hierarchies for site readability.',
    tools: ['Orthographic', 'Dimensioning', 'Detailing'],
    levelLabel: 'Core Proficiency',
    proficiency: 90,
  },
  {
    index: '07',
    name: 'Project Planning',
    discipline: 'Scheduling & Coordination',
    description:
      'Work breakdown structures, phased execution timelines, material quantity takeoffs, and organized documentation for site teams.',
    tools: ['WBS', 'Quantity Takeoff', 'Milestones'],
    levelLabel: 'Strong Working Knowledge',
    proficiency: 78,
  },
  {
    index: '08',
    name: 'AI Tools & Learning',
    discipline: 'Learned at Digital Solution',
    description:
      'Practical Artificial Intelligence foundations, prompt writing, and smart research workflows learned through Digital Solution Nepal.',
    tools: ['Prompting', 'AI Workflows', 'Digital Solution'],
    levelLabel: 'Active Learning',
    proficiency: 82,
    link: 'https://digitalsolutionnepal.com',
    linkLabel: 'Learn AI at Digital Solution',
  },
];

export const ACADEMIC_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'study-cad-drafting',
    index: '01',
    title: '2D Architectural & CAD Drafting',
    category: 'Drafting',
    status: 'In Progress',
    summary:
      'Academic practice developing clean layered floor plans, orthographic projections, and clear dimensioning standards.',
    details:
      'Focused on building disciplined habits in AutoCAD—organizing layers, setting proper line weights, and producing neat readable drawings for future real-world building projects.',
    topics: [
      'Layer naming & pen weight hierarchy',
      'Floor plan & elevation coordination',
      'Dimensioning & title block standards',
      'PDF plotting & scale calibration',
    ],
    tools: ['AutoCAD', 'Technical Drawing'],
    image: '/src/assets/images/about_studio_drafting_1798456739995.jpg',
  },
  {
    id: 'study-etabs-framing',
    index: '02',
    title: 'ETABS Structural Frame Study',
    category: 'Structural',
    status: 'In Progress',
    summary:
      'Coursework exploration of 3D reinforced concrete frames, load paths, and fundamental structural behavior.',
    details:
      'Learning to model beam-column-slab systems in ETABS, apply gravity and lateral load combinations, and interpret shear force and bending moment outputs as part of ongoing B.E. Civil studies.',
    topics: [
      'Grid & story level definition',
      'Material & section properties',
      'Dead, live & lateral load cases',
      'Reading frame force diagrams',
    ],
    tools: ['ETABS', 'Structural Design'],
    image: '/src/assets/images/project_structural_pavilion_1798456742321.jpg',
    cropBorder: true,
  },
  {
    id: 'study-site-documentation',
    index: '03',
    title: 'Planning & Engineering Documentation',
    category: 'Documentation',
    status: 'In Progress',
    summary:
      'Structured study of quantity estimation sheets, organized technical reports, and AI-assisted research workflows.',
    details:
      'Combining Microsoft Office tools with practical AI learning from Digital Solution Nepal to organize academic reports, material takeoff tables, and clear presentation materials.',
    topics: [
      'Basic Excel quantity estimation',
      'Technical report formatting',
      'Academic presentation decks',
      'Practical AI study workflows',
    ],
    tools: ['Microsoft Office', 'Project Planning', 'AI Tools'],
    image: '/src/assets/images/project_urban_masterplan_1798456742894.jpg',
    cropBorder: true,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: '2D CAD Drafting',
    subtitle: 'Architectural & Structural Sheets',
    description:
      'Clean, well-layered AutoCAD drawings prepared to exact metric or imperial scales—covering floor plans, elevations, sections, footing schedules, and permit sets.',
    deliverables: ['Floor Plans', 'Sections & Elevations', 'DWG + PDF Packages'],
    turnaround: '3–7 Days',
  },
  {
    index: '02',
    title: '3D Structural Modeling',
    subtitle: 'ETABS Analysis Support',
    description:
      '3D reinforced-concrete frame modeling in ETABS to examine structural grids, load distribution, member behavior, and preliminary analysis outputs.',
    deliverables: ['Frame Models', 'Load Check Sheets', 'Analysis Summaries'],
    turnaround: '5–10 Days',
  },
  {
    index: '03',
    title: 'Technical Drawing',
    subtitle: 'Precision Detailing & Linework',
    description:
      'Crisp engineering schematics including reinforcement details, staircase layouts, drainage profiles, and standardized title blocks built for effortless site readability.',
    deliverables: ['Detail Callouts', 'Rebar Layouts', 'Orthographic Sets'],
    turnaround: '2–5 Days',
  },
  {
    index: '04',
    title: 'Engineering Design Support',
    subtitle: 'Concept Studies & Coordination',
    description:
      'Dependable assistance for senior engineers, architects, and students—spanning preliminary load path sketches, drawing revisions, and digital conversion of hand drafts.',
    deliverables: ['Sketch-to-CAD', 'Plan Revisions', 'Design Documentation'],
    turnaround: 'Flexible Scope',
  },
  {
    index: '05',
    title: 'Project Documentation',
    subtitle: 'BOQ, Reports & Presentations',
    description:
      'Structured quantity takeoffs, Microsoft Excel estimation spreadsheets, formatted technical reports, and minimalist presentation decks ready for client or academic review.',
    deliverables: ['Excel BOQ Sheets', 'Technical Reports', 'Presentation Decks'],
    turnaround: '2–6 Days',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    plate: '01',
    title: 'Rim Bdr Kawar',
    category: 'Personal Portrait',
    medium: 'Black Shirt · Monochrome',
    year: '2026',
    caption: 'Civil Engineering Student from Srinagar, Salyan, Nepal.',
    image: '/assets/aistudio/file_00000000fee891fa928ade0e2008d89b_2f95dbe6.png',
    objectPosition: 'object-[50%_15%]',
  },
  {
    id: 'gal-2',
    plate: '02',
    title: 'Maroon Shirt Portrait',
    category: 'Personal Portrait',
    medium: 'Outdoor Portrait · Monochrome',
    year: '2026',
    caption: 'Rim Bdr Kawar — outdoor portrait styled in black and white.',
    image: '/assets/aistudio/file_000000007d7c92a79aa85b0aaece036e_258f5caf.png',
    objectPosition: 'object-[50%_15%]',
  },
  {
    id: 'gal-3',
    plate: '03',
    title: 'Minimal Concrete Villa',
    category: 'Architecture Reference',
    medium: 'Reference Photo · Monochrome',
    year: '2025',
    caption: 'Cantilevered concrete form and daylight shadow composition for architectural reference.',
    image: '/src/assets/images/project_courtyard_residence_1798456740149.jpg',
  },
  {
    id: 'gal-4',
    plate: '04',
    title: 'Drafting Table Inspiration',
    category: 'Reference Study',
    medium: 'Reference Photo · Monochrome',
    year: '2026',
    caption: 'Classic engineering desk tools, rolled plans, and concrete block study for visual inspiration.',
    image: '/src/assets/images/about_studio_drafting_1798456739995.jpg',
  },
  {
    id: 'gal-5',
    plate: '05',
    title: 'Cable-Stayed Bridge',
    category: 'Architecture Reference',
    medium: 'Reference Photo · Monochrome',
    year: '2026',
    caption: 'Clean structural bridge geometry used as visual inspiration for civil engineering study.',
    image: '/src/assets/images/project_cantilever_bridge_1798456739646.jpg',
  },
  {
    id: 'gal-6',
    plate: '06',
    title: 'Urban Site Model',
    category: 'Architecture Reference',
    medium: 'Reference Photo · Monochrome',
    year: '2026',
    caption: 'Simple white scale massing model illustrating terrain steps and public plaza layout.',
    image: '/src/assets/images/project_urban_masterplan_1798456742894.jpg',
    cropBorder: true,
  },
];
