export type ProjectCategory =
  | 'All'
  | 'Industrial Roofing'
  | 'Insulated Envelopes'
  | 'Structural Framing'
  | 'Curved Systems';

export type ProjectPhase = 'all' | 'current' | 'completed';

export interface ProjectItem {
  slug: string;
  code: string;
  title: string;
  phase: Exclude<ProjectPhase, 'all'>;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  status: string;
  image: string;
  imageAlt: string;
  gallery: string[];
  summary: string;
  overview: string;
  scope: string[];
  specs: { label: string; value: string }[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Industrial Roofing',
  'Insulated Envelopes',
  'Structural Framing',
  'Curved Systems',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'industrial-logistics-hub-envelope',
    code: 'PRJ-01',
    title: 'Multi-Bay Logistics Hub Envelope',
    phase: 'current',
    category: 'Industrial Roofing',
    location: 'Pune Region, Maharashtra',
    status: 'Ongoing',
    image: '/images/vertical-industrial-epc.webp',
    imageAlt: 'Modern multi-bay industrial manufacturing and logistics facility under clear daylight',
    gallery: [
      '/images/vertical-industrial-epc.webp',
      '/images/service-roofing-sheets.webp',
      '/images/service-purlins.webp',
    ],
    summary:
      'Large-span warehouse roofing and cladding package featuring cut-to-length hi-rib steel sheets and coordinated trims.',
    overview:
      'An active industrial logistics facility utilizing custom cut-to-length PPGI and Galvalume roofing sheets paired with coordinated wall cladding, edge trims, and phased dispatch scheduling to support rapid bay-by-bay erection.',
    scope: [
      'PPGI & Galvalume hi-rib roofing sheets cut to bay-specific lengths',
      'Coordinated vertical wall cladding and corner flashing package',
      'Ridge caps, apron flashings, and self-drilling fastener sets',
      'Phased dispatch planning aligned with erection sequence',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'Warehousing & Logistics' },
      { label: 'System Type', value: 'Hi-Rib Roof & Wall Cladding' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'manufacturing-plant-roofing-system',
    code: 'PRJ-02',
    title: 'Manufacturing Complex Roofing & Monitors',
    phase: 'completed',
    category: 'Industrial Roofing',
    location: 'Chakan Industrial Belt, Maharashtra',
    status: 'Completed',
    image: '/images/project-manufacturing-plant.webp',
    imageAlt: 'Contemporary industrial manufacturing complex with pitched metal roofs and ridge monitors',
    gallery: [
      '/images/project-manufacturing-plant.webp',
      '/images/service-ventilators.webp',
      '/images/service-roll-forming.webp',
    ],
    summary:
      'Multi-bay production facility integrating profiled steel roofing with natural ridge and turbo ventilation systems.',
    overview:
      'Engineered to deliver reliable weather protection and passive rooftop heat extraction across parallel production bays, coordinating color-coated metal profiles, ridge monitors, perimeter flashings, and gutter detailing.',
    scope: [
      'Custom-length color-coated metal roofing across parallel bays',
      'Integrated ridge and turbo ventilator installation zones',
      'Coordinated perimeter trims and rain-gutter flashings',
      'Dimensional and finish verification prior to dispatch',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Industrial Manufacturing' },
      { label: 'System Type', value: 'Profiled Roofing + Ventilation' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'cold-chain-insulated-facility',
    code: 'PRJ-03',
    title: 'Temperature-Controlled Insulated Facility',
    phase: 'current',
    category: 'Insulated Envelopes',
    location: 'Pune District, Maharashtra',
    status: 'Ongoing',
    image: '/images/service-puf-panels.webp',
    imageAlt: 'Minimalist industrial cold-chain building clad in insulated sandwich PUF wall panels',
    gallery: [
      '/images/service-puf-panels.webp',
      '/images/about-steel-facility.webp',
      '/images/project-logistics-hub.webp',
    ],
    summary:
      'Insulated building envelope centered on flush sandwich PUF wall and roof panels for thermal efficiency.',
    overview:
      'Designed for climate-sensitive industrial operations requiring stable interior temperatures, clean flush-joint facades, and disciplined sealant detailing around loading docks and structural openings.',
    scope: [
      'Flush interlocking sandwich PUF wall panels for exterior envelope',
      'Insulated roof panels matched with architectural fascia trims',
      'Sealant detailing around loading bay openings and penetrations',
      'Technical submittal coordination with project consultants',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'Cold-Chain & Storage' },
      { label: 'System Type', value: 'PUF Insulated Wall & Roof' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'curved-arch-transit-terminal',
    code: 'PRJ-04',
    title: 'Curved-Arch Canopy & Transit Shelter',
    phase: 'completed',
    category: 'Curved Systems',
    location: 'Maharashtra, India',
    status: 'Completed',
    image: '/images/service-curved-roofing.webp',
    imageAlt: 'Sweeping curved crimped metal arch roof spanning a modern industrial terminal',
    gallery: [
      '/images/service-curved-roofing.webp',
      '/images/hero-infrastructure-light.webp',
      '/images/service-roofing-sheets.webp',
    ],
    summary:
      'Architectural canopy showcase featuring crimped curved metal roofing for continuous weather-protected spans.',
    overview:
      'Uniform radius-crimped steel sheets provide smooth arched coverage across loading canopies and transit bays, minimizing ridge flashing complexity while preserving crisp structural geometry.',
    scope: [
      'Radius-matched galvanized crimp and color-coated curved sheets',
      'Consistent rib profile alignment across curved canopy bays',
      'Custom side flashings and edge closure accessories',
      'Protective packaging and transport for radial profiles',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Commercial & Transit' },
      { label: 'System Type', value: 'Curved Crimped Roofing' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'structural-purlin-engineering-bay',
    code: 'PRJ-05',
    title: 'Secondary Framing & Purlin Supply Bay',
    phase: 'current',
    category: 'Structural Framing',
    location: 'MIDC Industrial Area, Maharashtra',
    status: 'Ongoing',
    image: '/images/service-purlins.webp',
    imageAlt: 'Precision cold-formed galvanized C and Z purlins inside an expansive industrial warehouse',
    gallery: [
      '/images/service-purlins.webp',
      '/images/about-steel-facility.webp',
      '/images/project-manufacturing-plant.webp',
    ],
    summary:
      'Secondary structural framing package delivering cold-formed galvanized C & Z purlins with pre-punched bolt alignment.',
    overview:
      'Engineered to accelerate PEB erection by supplying dimensionally uniform high-tensile C & Z purlins, wall girts, and eave struts prepared according to approved structural schedules.',
    scope: [
      'High-tensile cold-formed C & Z purlins matched to bay spacing',
      'Wall girts and eave strut secondary framing members',
      'Pre-punched bolt hole layouts prepared from approved drawings',
      'Labeled bundle dispatch supporting faster site erection',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'PEB & Engineering' },
      { label: 'System Type', value: 'Cold-Formed C & Z Purlins' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'ventilated-assembly-complex',
    code: 'PRJ-06',
    title: 'Naturally Ventilated Assembly Facility',
    phase: 'completed',
    category: 'Industrial Roofing',
    location: 'Pune, Maharashtra',
    status: 'Completed',
    image: '/images/service-ventilators.webp',
    imageAlt: 'Industrial roof outfitted with aluminium ridge ventilators and linear metal louvers',
    gallery: [
      '/images/service-ventilators.webp',
      '/images/project-manufacturing-plant.webp',
      '/images/service-roll-forming.webp',
    ],
    summary:
      'Industrial airflow integration pairing linear metal wall louvers with continuous aluminium ridge ventilation.',
    overview:
      'A passive ventilation upgrade combining weather-conscious intake louvers with peak-aligned ridge ventilators to improve interior air circulation across high-bay manufacturing floors.',
    scope: [
      'Aluminium automatic ridge ventilators aligned with roof peak',
      'Linear metal wall louvers tailored for intake airflow balance',
      'Weather-tight base flashings matched to primary roof profile',
      'Fastening accessories selected for rooftop exposure zones',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Assembly & Fabrication' },
      { label: 'System Type', value: 'Ridge Ventilators & Louvers' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
];
