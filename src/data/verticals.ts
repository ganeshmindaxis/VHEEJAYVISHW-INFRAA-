export interface VerticalOffering {
  title: string;
  description: string;
}

export interface VerticalSection {
  slug: 'industrial' | 'civil-structural';
  code: string;
  navTitle: string;
  shortTitle: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  overviewTitle: string;
  overviewCopy: string[];
  offeringsTitle: string;
  offerings: VerticalOffering[];
  sectorsTitle?: string;
  sectors?: string[];
  processTitle?: string;
  processSteps?: { step: string; title: string; detail: string }[];
  note?: string;
  ctaTitle: string;
  ctaDescription: string;
}

export const VERTICALS: VerticalSection[] = [
  {
    slug: 'industrial',
    code: 'VRT-01',
    navTitle: 'Industrial Construction & EPC',
    shortTitle: 'Industrial Construction',
    eyebrow: 'Industrial Construction',
    title: 'End-to-end industrial construction & civil EPC execution.',
    subtitle:
      'From factory buildings and warehouses to turnkey structural execution, site planning, QA/QC supervision, and safe project handover.',
    heroImage: '/images/hero-industrial-banner.webp',
    heroImageAlt: 'Two tower cranes and rising multi-storey RCC structure silhouetted against a golden sunset skyline',
    overviewTitle: 'Built for demanding industrial construction.',
    overviewCopy: [
      'VHEEJAYVISHW INFRAA PVT LTD delivers structured industrial construction and civil EPC execution tailored to factory buildings, manufacturing plants, logistics warehouses, workshops, and commercial structures.',
      'Our execution model unites civil site engineering, foundation work, structural framing, and disciplined supervision—giving project owners a single accountable construction partner from excavation through structural handover.',
    ],
    offeringsTitle: 'Industrial Construction & Execution Services',
    offerings: [
      {
        title: 'Factory & Plant Construction',
        description:
          'Complete civil and structural construction for industrial factories, production plants, assembly sheds, and utility buildings.',
      },
      {
        title: 'Warehouse & Logistics Construction',
        description:
          'Large-span warehouse builds integrating heavy foundations, dock walls, structural frames, and weather-tight exterior envelopes.',
      },
      {
        title: 'PEB & Structural Erection',
        description:
          'Coordinated pre-engineered steel building erection, primary portal frames, secondary framing alignment, and roof/wall enclosure work.',
      },
      {
        title: 'Planning, QA/QC & Field Engineering',
        description:
          'Site surveys, BOQ estimation, scheduling, concrete and material testing coordination, inspection protocols, and daily site supervision.',
      },
      {
        title: 'Construction Management',
        description:
          'End-to-end site coordination, technical evaluation, cost control, contractor alignment, and milestone tracking across active construction phases.',
      },
      {
        title: 'Safety Compliance & Project Handover',
        description:
          'Site safety discipline, structural quality verification, punch-list closure, and complete closeout documentation for smooth handover.',
      },
    ],
    sectorsTitle: 'Sectors We Serve',
    sectors: [
      'Industrial Manufacturing Plants',
      'Warehousing & Logistics Parks',
      'Automotive & Engineering Units',
      'Pharmaceutical & Clean Units',
      'Chemical & Process Facilities',
      'Food & Beverage Units',
      'Commercial & Institutional Buildings',
      'Agricultural Storage Sheds',
    ],
    processTitle: 'Construction Execution Stages',
    processSteps: [
      { step: '01', title: 'Site Survey & Feasibility', detail: 'Site inspection, soil and layout review, budgeting, and schedule planning.' },
      { step: '02', title: 'Engineering & Drawings', detail: 'Structural drawing alignment, BOQ planning, and material QA/QC checks.' },
      { step: '03', title: 'Civil & Structural Execution', detail: 'Foundations, RCC works, steel erection, and disciplined site supervision.' },
      { step: '04', title: 'Inspection & Handover', detail: 'Safety checks, quality verification, documentation, and formal completion.' },
    ],
    ctaTitle: 'Planning a factory, warehouse, or industrial construction project?',
    ctaDescription:
      'Share your site requirements, drawings, or project timeline with our civil engineering desk for a structured consultation.',
  },
  {
    slug: 'civil-structural',
    code: 'VRT-02',
    navTitle: 'Civil & Structural Works',
    shortTitle: 'Civil & Structural',
    eyebrow: 'Civil & Structural',
    title: 'Precision RCC works, foundations, site development & structural engineering.',
    subtitle:
      'Reliable civil construction covering concrete foundations, RCC columns and beams, retaining walls, compound boundaries, site grading, and drainage infrastructure.',
    heroImage: '/images/hero-fresh-campus.webp',
    heroImageAlt: 'Modern white-and-blue corporate and industrial engineering campus in Pune',
    overviewTitle: 'Strong civil foundations engineered for long-term durability.',
    overviewCopy: [
      'Every dependable industrial or commercial building starts with accurate civil and structural execution. Our Civil & Structural Works vertical focuses strictly on core site engineering—from excavation and foundation concrete to RCC superstructures and perimeter infrastructure.',
      'We maintain tight dimensional checks, steel reinforcement verification, curing discipline, and transparent billing documentation across every construction package.',
    ],
    offeringsTitle: 'Core Civil & Structural Capabilities',
    offerings: [
      {
        title: 'Foundations & RCC Structures',
        description:
          'Isolated and combined footings, plinth beams, pedestal columns, RCC walls, slabs, and heavy-duty equipment foundations.',
      },
      {
        title: 'Site Development & Earthwork',
        description:
          'Site clearing, bulk excavation, backfilling, compaction, grading, and level preparation aligned to structural drawings.',
      },
      {
        title: 'Compound Walls & Retaining Structures',
        description:
          'RCC and masonry boundary walls, retaining walls, security gate complexes, and perimeter protection works.',
      },
      {
        title: 'Internal Roads & Storm Drainage',
        description:
          'Industrial approach roads, concrete driveways, box culverts, storm-water drains, and rainwater harvesting chambers.',
      },
      {
        title: 'Structural Steel & Shed Construction',
        description:
          'Anchor bolt alignment, steel portal framing, crane girder supports, secondary framing, and durable industrial shed completion.',
      },
      {
        title: 'Masonry, Plastering & Civil Finishing',
        description:
          'Blockwork and brickwork masonry, external and internal plastering, waterproofing, and structural facade preparation.',
      },
    ],
    sectorsTitle: 'Core Civil Work Packages',
    sectors: [
      'Industrial RCC Superstructures',
      'Foundation & Pedestal Works',
      'Perimeter & Boundary Walls',
      'Storm-Water Drainage Systems',
      'Retaining Walls & Site Grading',
      'Approach Roads & Culverts',
    ],
    ctaTitle: 'Looking for dependable civil and structural execution?',
    ctaDescription:
      'Send your drawings or bill of quantities to our Pune engineering desk for scope alignment and quotation coordination.',
  },
];

export const getVerticalBySlug = (slug: string | undefined) =>
  VERTICALS.find((v) => v.slug === slug);
