export interface VerticalOffering {
  title: string;
  description: string;
}

export interface VerticalSection {
  slug: 'industrial' | 'steel-peb' | 'real-estate' | 'rentals';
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
    navTitle: 'Industrial Contracting & EPC',
    shortTitle: 'Industrial & EPC',
    eyebrow: 'Industrial Construction',
    title: 'End-to-end industrial construction, civil engineering & EPC execution.',
    subtitle:
      'From factory buildings and manufacturing plants to PEB structure erection, planning, QA/QC, and commissioning—delivered with engineering precision.',
    heroImage: '/images/vertical-industrial-epc.webp',
    heroImageAlt: 'Modern industrial manufacturing plant and steel-framed factory under clear daylight',
    overviewTitle: 'Built for demanding industrial sectors.',
    overviewCopy: [
      'VHEEJAYVISHW INFRAA PVT LTD delivers structured industrial construction and EPC contracting services tailored to factories, warehouses, corporate offices, showrooms, and specialized production facilities.',
      'Our integrated execution model connects civil and structural works with pre-engineered building (PEB) erection, site supervision, safety oversight, and ancillary electrical and fire-protection coordination—providing project owners a single accountable engineering partner.',
    ],
    offeringsTitle: 'Industrial Contracting & Engineering Services',
    offerings: [
      {
        title: 'Industrial Project Construction',
        description:
          'Complete civil, structural, and architectural execution for factory buildings, manufacturing plants, logistics warehouses, showrooms, and institutional buildings.',
      },
      {
        title: 'PEB Structure Design & Erection',
        description:
          'Coordinated pre-engineered building framing, secondary C & Z purlin installation, hi-rib roofing, wall cladding, and insulated envelope integration.',
      },
      {
        title: 'Planning, QA/QC & Field Engineering',
        description:
          'Site assessments, budgeting, scheduling, procurement coordination, material testing, inspection protocols, and disciplined site supervision.',
      },
      {
        title: 'Construction Management',
        description:
          'End-to-end project management, site evaluation, technical surveys, cost planning, and milestone tracking across active project phases.',
      },
      {
        title: 'Project Commissioning & Safety',
        description:
          'Operational readiness oversight, safety compliance enforcement, reliability verification, and structured handover maintenance frameworks.',
      },
      {
        title: 'Ancillary MEP & Fire Protection Works',
        description:
          'Coordinated industrial utility enclosures, electrical infrastructure readiness, and fire-protection installation support integrated into facility execution.',
      },
    ],
    sectorsTitle: 'Sectors We Serve',
    sectors: [
      'Pharmaceuticals & Clean Facilities',
      'Automotive & Engineering Plants',
      'Chemical & Process Industries',
      'Food & Beverage Processing',
      'Warehousing & Logistics Parks',
      'Commercial & Institutional Buildings',
      'Agricultural Storage Facilities',
      'Corporate Offices & Showrooms',
    ],
    processTitle: 'Integrated EPC Delivery Stages',
    processSteps: [
      { step: '01', title: 'Assessment & Feasibility', detail: 'Site surveys, technical evaluation, budgeting, and schedule planning.' },
      { step: '02', title: 'Engineering & Procurement', detail: 'Drawing alignment, structural material planning, and QA/QC verification.' },
      { step: '03', title: 'Site Execution & PEB', detail: 'Civil foundations, steel erection, cladding, and ancillary works supervision.' },
      { step: '04', title: 'Commissioning & Handover', detail: 'Safety checks, reliability testing, documentation, and maintenance readiness.' },
    ],
    ctaTitle: 'Planning a factory, warehouse, or industrial EPC facility?',
    ctaDescription:
      'Share your site requirements, drawings, or project timeline with our engineering desk for a structured consultation.',
  },
  {
    slug: 'steel-peb',
    code: 'VRT-02',
    navTitle: 'Steel Roofing & PEB Products',
    shortTitle: 'Steel & PEB Products',
    eyebrow: 'Roofing & PEB Systems',
    title: 'Precision steel roofing, insulated panels & structural PEB components.',
    subtitle:
      'Computerized cut-to-length roll forming up to 14m, PPGI & Galvalume sheets, curved roofing, PUF panels, cold-formed C & Z purlins, and ventilation systems.',
    heroImage: '/images/service-purlins.webp',
    heroImageAlt: 'Cold-formed structural C and Z steel purlins inside a modern PEB warehouse',
    overviewTitle: 'Complete building-envelope supply under one roof.',
    overviewCopy: [
      'Our Steel Roofing & PEB Products vertical supplies precision-profiled building envelope materials engineered for harsh weather resilience, efficient site erection, and long-term structural durability.',
      'By aligning primary roof and wall profiles with insulated sandwich panels, secondary framing purlins, ridge ventilators, louvers, flashings, and self-drilling screws, we help fabricators and contractors reduce procurement complexity and minimize on-site material scrap.',
    ],
    offeringsTitle: 'Product Categories & Conversion Capabilities',
    offerings: [
      {
        title: 'PPGI & Galvalume Roofing Sheets',
        description:
          'Hi-rib, regular, galvanized, and mild steel color-coated profiles engineered for watertight overlaps and durable industrial weather protection.',
      },
      {
        title: 'Curved & Crimped Roofing Systems',
        description:
          'Uniform radius-crimped steel sheets tailored for arched loading canopies, terminal bays, covered walkways, and architectural sheds.',
      },
      {
        title: 'Insulated PUF & Sandwich Panels',
        description:
          'Thermally efficient rigid-core wall and roof panels supporting indoor temperature control, sound dampening, and clean modern facades.',
      },
      {
        title: 'Cold-Formed C & Z Purlins',
        description:
          'High-tensile secondary framing members with pre-punched bolt hole options for streamlined assembly over PEB portal frames.',
      },
      {
        title: 'Industrial Ventilators & Louvers',
        description:
          'Aluminium automatic ridge ventilators, turbo ventilators, and linear metal wall louvers designed for continuous passive airflow.',
      },
      {
        title: 'Roll Forming (up to 14m) & Fasteners',
        description:
          'Custom cut-to-length roll profiling paired with color-coated hood covers, apron flashings, and HP self-drilling structural screws.',
      },
    ],
    sectorsTitle: 'Typical Applications',
    sectors: [
      'Industrial Sheds & Workshops',
      'Cold-Chain & Insulated Storage',
      'Distribution Warehouses',
      'Covered Loading Canopies',
      'Clean-Room Manufacturing',
      'Commercial Roofing & Retrofits',
    ],
    ctaTitle: 'Need custom-length roofing sheets, panels, or C & Z purlins?',
    ctaDescription:
      'Send your bill of quantities or roof schedule for prompt specification guidance and quotation coordination.',
  },
  {
    slug: 'real-estate',
    code: 'VRT-03',
    navTitle: 'Real Estate Development',
    shortTitle: 'Real Estate',
    eyebrow: 'Real Estate Development',
    title: 'Thoughtful residential, commercial & mixed-use developments.',
    subtitle:
      'Spaces planned around functional architecture, modern amenities, structural reliability, and transparent customer support.',
    heroImage: '/images/hero-infrastructure-light.webp',
    heroImageAlt: 'Modern commercial and corporate infrastructure campus under clear daylight',
    overviewTitle: 'Designing enduring urban and commercial spaces.',
    overviewCopy: [
      'Our Real Estate vertical is structured around developing functional residential apartments, commercial business spaces, and mixed-use environments that balance contemporary architecture with everyday practicality.',
      'Each development framework prioritizes accessible locations, dependable construction quality, clear documentation, and attentive support throughout every stage of the buyer journey.',
    ],
    offeringsTitle: 'Development Focus Areas',
    offerings: [
      {
        title: 'Residential Developments',
        description:
          'Well-proportioned apartment homes conceived for natural daylight, practical layouts, security, and long-term neighborhood comfort.',
      },
      {
        title: 'Commercial & Office Spaces',
        description:
          'Modern retail fronts and business-ready office complexes engineered with clean facades, accessibility, and flexible floor plates.',
      },
      {
        title: 'Mixed-Use Infrastructure',
        description:
          'Integrated developments uniting commercial utility and residential livability within cohesive, landscaped site plans.',
      },
      {
        title: 'Customer Guidance & Transparency',
        description:
          'Clear specifications, structured communication, and straightforward coordination from initial enquiry through handover.',
      },
    ],
    sectorsTitle: 'Core Development Principles',
    sectors: [
      'Strategic Connectivity',
      'Thoughtful Floor Planning',
      'Modern Amenities & Safety',
      'Dedicated Parking Provisions',
      'Transparent Documentation',
      'Dependable Build Standards',
    ],
    ctaTitle: 'Interested in upcoming commercial or residential developments?',
    ctaDescription:
      'Reach out to our desk for future launch updates, land-development discussions, or partnership enquiries.',
  },
  {
    slug: 'rentals',
    code: 'VRT-04',
    navTitle: 'Equipment & Machinery Rental',
    shortTitle: 'Equipment Rental',
    eyebrow: 'Machinery & Equipment',
    title: 'Heavy construction equipment & tower crane rental support.',
    subtitle:
      'Reliable site machinery solutions helping industrial, commercial, and infrastructure projects maintain steady erection momentum.',
    heroImage: '/images/project-manufacturing-plant.webp',
    heroImageAlt: 'Large-scale industrial construction and manufacturing plant facility',
    overviewTitle: 'Operational readiness when project schedules matter.',
    overviewCopy: [
      'Large-scale industrial and commercial builds depend on dependable lifting, material handling, and heavy site machinery operating safely on schedule.',
      'Our Equipment & Machinery Rental vertical focuses on structured fleet coordination, safety-first deployment, and responsive site support tailored to contractors executing multi-phase construction programs.',
    ],
    offeringsTitle: 'Rental & Support Capabilities',
    offerings: [
      {
        title: 'Tower Crane Rentals',
        description:
          'Heavy lifting tower crane support suited for multi-storey commercial buildings, industrial complexes, and high-bay construction sites.',
      },
      {
        title: 'Construction Equipment Support',
        description:
          'Coordinated site machinery provisions supporting material hoisting, structural placement, and civil workflow continuity.',
      },
      {
        title: 'Site Deployment & Safety Checks',
        description:
          'Structured pre-dispatch inspections, installation planning, and adherence to disciplined site safety practices.',
      },
      {
        title: 'Maintenance & Operational Backup',
        description:
          'Responsive technical attention aimed at minimizing downtime across active project schedules.',
      },
    ],
    sectorsTitle: 'Ideal Project Profiles',
    sectors: [
      'High-Rise Residential Projects',
      'Commercial Business Centers',
      'Industrial Plant Erection',
      'PEB Warehouse Construction',
      'Institutional Campuses',
      'Civil Infrastructure Sites',
    ],
    ctaTitle: 'Need tower crane or construction machinery availability?',
    ctaDescription:
      'Share your site location, lifting requirement, and tentative duration so our team can confirm availability and terms.',
  },
];

export const getVerticalBySlug = (slug: string | undefined) =>
  VERTICALS.find((v) => v.slug === slug);
