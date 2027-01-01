export interface ServiceItem {
  id: string;
  code: string;
  group: 'civil' | 'structural';
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  applications: string[];
  specHighlight: string;
}

/**
 * Core business activities strictly focused on Construction Work & Civil Work.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'industrial-building-construction',
    code: 'CIV-01',
    group: 'civil',
    title: 'Industrial Building Construction',
    shortTitle: 'Industrial Construction',
    category: 'Construction Work',
    summary:
      'Complete civil and structural construction for factory buildings, warehouses, production sheds, and commercial industrial facilities.',
    description:
      'We execute full-scope industrial building construction—connecting site layout, foundation concrete, superstructure work, masonry, and final structural completion under disciplined engineering oversight and clear milestone tracking.',
    image: '/images/civil-industrial-construction.webp',
    imageAlt: 'Modern industrial building constructed with civil and steel engineering under clear daylight',
    benefits: [
      'Integrated civil, structural, and masonry construction scope',
      'Realistic scheduling, budgeting, and phased milestone execution',
      'Suited to factories, warehouses, workshops, and commercial units',
      'Single accountable engineering team from layout through handover',
    ],
    applications: ['Factory Buildings', 'Manufacturing Plants', 'Warehouses', 'Commercial Structures'],
    specHighlight: 'Civil · Structural · Turnkey Execution',
  },
  {
    id: 'rcc-concrete-foundations',
    code: 'CIV-02',
    group: 'civil',
    title: 'RCC & Concrete Foundation Works',
    shortTitle: 'RCC & Foundations',
    category: 'Civil Work',
    summary:
      'Engineered reinforced concrete foundations, footings, plinth beams, pedestals, columns, retaining walls, and heavy machinery bases.',
    description:
      'Strong industrial buildings rest on accurate foundation engineering. We undertake excavation, PCC bedding, steel reinforcement tying, shuttering, concreting, and structured curing control aligned to approved structural drawings.',
    image: '/images/civil-rcc-foundations.webp',
    imageAlt: 'Reinforced concrete foundations supporting a modern wide-span industrial structure',
    benefits: [
      'Strict bar-bending, cover block, and shuttering line/level checks',
      'Coordinated concrete pouring schedules and cube testing protocols',
      'Engineered plinth beams, anchor bolt pedestals, and RCC walls',
      'Consistent curing discipline and transparent measurement logs',
    ],
    applications: ['Isolated & Combined Footings', 'Plinth Beams', 'Pedestal Columns', 'Retaining Walls'],
    specHighlight: 'Footings · Plinths · RCC Superstructures',
  },
  {
    id: 'site-development-drainage',
    code: 'CIV-03',
    group: 'civil',
    title: 'Site Development, Roads & Drainage',
    shortTitle: 'Site & Drainage Works',
    category: 'Civil Work',
    summary:
      'Bulk excavation, earthwork grading, compound boundary walls, industrial approach roads, culverts, and storm-water drainage networks.',
    description:
      'We prepare industrial plots for long-term operations through accurate earthwork compaction, perimeter boundary walls, security gate structures, approach road construction, and engineered storm-water drainage systems.',
    image: '/images/civil-site-development.webp',
    imageAlt: 'Industrial facility featuring completed site roads, approach bays, and boundary works',
    benefits: [
      'Accurate surveying, leveling, excavation, and soil compaction',
      'Durable RCC and masonry compound walls with gate complexes',
      'Heavy-duty approach roads and box culverts for freight access',
      'Planned storm-water drains and rainwater harvesting chambers',
    ],
    applications: ['Plot Grading & Earthwork', 'Compound Walls', 'Approach Roads', 'Storm-Water Drains'],
    specHighlight: 'Grading · Roads · Boundary & Drains',
  },
  {
    id: 'structural-steel-peb-erection',
    code: 'STR-01',
    group: 'structural',
    title: 'Structural Steel & PEB Erection',
    shortTitle: 'PEB & Steel Erection',
    category: 'Structural Work',
    summary:
      'Wide-span pre-engineered steel building erection, primary portal frames, secondary C & Z purlins, bracing, and roof/wall enclosure work.',
    description:
      'Combining precise anchor-bolt alignment with disciplined steel erection sequencing, we build clear-span industrial sheds, multi-bay warehouses, and portal-frame structures engineered for strength, alignment, and weather protection.',
    image: '/images/civil-structural-erection.webp',
    imageAlt: 'Galvanized structural steel portal framing and purlins inside a modern PEB hall',
    benefits: [
      'Accurate anchor bolt placement prior to primary steel erection',
      'Aligned portal frames, wind bracing, and secondary purlin grids',
      'Coordinated roof sheeting, wall cladding, and ridge ventilation',
      'Safety-focused lifting and high-tensile bolted assembly practices',
    ],
    applications: ['Industrial Sheds', 'Wide-Span Warehouses', 'Logistics Bays', 'Workshop Structures'],
    specHighlight: 'Portal Frames · Bracing · Shed Erection',
  },
  {
    id: 'masonry-plastering-civil-finishing',
    code: 'STR-02',
    group: 'structural',
    title: 'Masonry, Plastering & Waterproofing',
    shortTitle: 'Masonry & Plastering',
    category: 'Civil Work',
    summary:
      'Blockwork and brickwork masonry, external and internal cement plastering, structural waterproofing, and facade preparation works.',
    description:
      'Beyond concrete frames and steel sheds, we execute disciplined blockwork masonry, neat plumbing and line alignment, crack-resistant plastering, and dependable waterproofing protecting industrial walls, roofs, and utility tanks.',
    image: '/images/civil-masonry-plastering.webp',
    imageAlt: 'Active industrial building masonry, RCC columns, scaffolding, and exterior plastering',
    benefits: [
      'Accurate brick/AAC block masonry aligned to architectural plans',
      'Smooth external weather-resistant and internal cement plastering',
      'Effective waterproofing for terraces, tanks, and foundation zones',
      'Neat edge detailing around loading docks, windows, and openings',
    ],
    applications: ['Partition & Core Walls', 'External Facades', 'Utility Rooms', 'Waterproofing Works'],
    specHighlight: 'Masonry · Plaster · Waterproofing',
  },
  {
    id: 'planning-qaqc-supervision',
    code: 'STR-03',
    group: 'structural',
    title: 'Civil Planning, QA/QC & Site Supervision',
    shortTitle: 'Planning & QA/QC',
    category: 'Project Management',
    summary:
      'Drawing coordination, BOQ estimation, material inspection, safety compliance, RA billing verification, and dedicated site supervision.',
    description:
      'Predictable construction outcomes come from disciplined engineering oversight. Our planning and QA/QC workflow covers site surveys, drawing checks, material testing coordination, safety enforcement, and transparent progress reporting.',
    image: '/images/civil-qaqc-supervision.webp',
    imageAlt: 'Civil engineer reviewing structural drawings and steel profile specifications',
    benefits: [
      'Structured QA/QC checklists and concrete/steel inspection records',
      'Accurate quantity take-offs, BOQ preparation, and cost planning',
      'Daily site progress logs and clear stakeholder communication',
      'Disciplined safety compliance from excavation to handover',
    ],
    applications: ['Industrial Construction Sites', 'Multi-Phase Builds', 'Structural Retrofits', 'Site Audits'],
    specHighlight: 'QA/QC · BOQ · Site Management',
  },
];
