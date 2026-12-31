export interface ServiceItem {
  id: string;
  code: string;
  group: 'products' | 'epc';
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
 * Verified core business activities based on vheejayvishw.com records:
 * PPGI & Galvalume roofing sheets, curved/crimped roofing, insulated PUF & sandwich panels,
 * cold-formed C & Z purlins, industrial ridge/turbo ventilators & metal louvers,
 * and precision cut-to-length roll forming with fastening systems & flashings.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'ppgi-galvalume-roofing',
    code: 'PRD-01',
    group: 'products',
    title: 'PPGI & Galvalume Roofing Sheets',
    shortTitle: 'Roofing Sheets',
    category: 'Building Envelope',
    summary:
      'Color-coated, hi-rib, and standard metal roofing profiles engineered for demanding industrial and commercial climates.',
    description:
      'We supply precision-profiled PPGI (Pre-Painted Galvanized Iron), Galvalume, galvanized, and mild steel roofing sheets designed for watertight overlap geometry and durable weather protection across industrial sheds, warehouses, and manufacturing bays.',
    image: '/images/service-roofing-sheets.webp',
    imageAlt: 'Close-up architectural view of matte charcoal hi-rib PPGI and Galvalume roofing sheets',
    benefits: [
      'Clean hi-rib profile geometry supporting efficient rainwater runoff',
      'Corrosion-resistant coated steel options suited to harsh outdoor exposure',
      'Cut-to-length sizing to limit end-lap joints and reduce site wastage',
      'Consistent color and coating finish across coordinated roof and wall runs',
    ],
    applications: ['Warehouses & Logistics Parks', 'Manufacturing Sheds', 'Commercial Roofing', 'Utility Enclosures'],
    specHighlight: 'Hi-Rib · Regular · Custom Profiles',
  },
  {
    id: 'curved-crimped-roofing',
    code: 'PRD-02',
    group: 'products',
    title: 'Curved & Crimped Roofing Systems',
    shortTitle: 'Curved Roofing',
    category: 'Architectural Profiles',
    summary:
      'Precision-crimped curved steel sheets shaped to match arched canopies, walkways, and architectural industrial roofs.',
    description:
      'Our curved and crimped roofing profiles enable smooth radial transitions on modern industrial facilities, transit bays, and wide-span shelters. Controlled crimping preserves structural rib integrity while delivering clean architectural lines.',
    image: '/images/service-curved-roofing.webp',
    imageAlt: 'Sweeping curved crimped metal arch roof over a modern industrial terminal building',
    benefits: [
      'Uniform curve radii for seamless alignment across consecutive bays',
      'Reduces ridge flashing complexity on arched canopy installations',
      'Available in galvanized crimp and color-coated finishes',
      'Lightweight yet rigid span performance for faster site handling',
    ],
    applications: ['Industrial Canopies', 'Loading Bays', 'Covered Walkways', 'Terminal Roofs'],
    specHighlight: 'Galvanized & Color-Coated Arches',
  },
  {
    id: 'puf-insulated-panels',
    code: 'PRD-03',
    group: 'products',
    title: 'Insulated PUF & Sandwich Panels',
    shortTitle: 'PUF Panels',
    category: 'Thermal Cladding',
    summary:
      'Thermally efficient insulated wall and roof panels engineered for temperature control, clean facades, and acoustic dampening.',
    description:
      'Sandwich PUF wall and roof panels combine protective metal facings with rigid polyurethane foam insulation to improve interior thermal comfort and reduce energy demand. Flush joint geometry creates sleek architectural exteriors suited to modern industrial campuses.',
    image: '/images/service-puf-panels.webp',
    imageAlt: 'Modern cold-chain facility clad in flush insulated sandwich PUF wall panels',
    benefits: [
      'Helps stabilize indoor temperatures in climate-sensitive industrial zones',
      'Sound-dampening core contributes to quieter working environments',
      'Clean interlocking joint system enables efficient panel installation',
      'Crisp, low-maintenance metallic facade presentation',
    ],
    applications: ['Cold-Chain Facilities', 'Clean Manufacturing', 'Site Offices', 'Insulated Warehousing'],
    specHighlight: 'Wall & Roof Thermal Assemblies',
  },
  {
    id: 'structural-purlins',
    code: 'PRD-04',
    group: 'products',
    title: 'Cold-Formed C & Z Purlins',
    shortTitle: 'C & Z Purlins',
    category: 'Secondary Framing',
    summary:
      'High-tensile secondary framing members formed with consistent dimensional accuracy for PEB roof and wall support.',
    description:
      'Secondary framing forms the backbone of every reliable pre-engineered building envelope. We provide cold-formed structural C and Z purlins tailored for clean bolted alignment with primary portal frames, accelerating on-site assembly and improving load distribution.',
    image: '/images/service-purlins.webp',
    imageAlt: 'Upward architectural view of galvanized C and Z steel purlins inside a modern PEB warehouse',
    benefits: [
      'Uniform web, flange, and lip tolerances for straightforward erection',
      'Pre-punched hole options streamline bolted site connections',
      'Efficient strength-to-weight characteristics reduce dead load',
      'Compatible with standard PEB roofing and wall cladding assemblies',
    ],
    applications: ['PEB Portal Frames', 'Industrial Roof Grids', 'Wall Girts', 'Mezzanine Framing'],
    specHighlight: 'High-Tensile · Pre-Punched Options',
  },
  {
    id: 'ventilators-louvers',
    code: 'PRD-05',
    group: 'products',
    title: 'Industrial Ventilators & Metal Louvers',
    shortTitle: 'Ventilation & Louvers',
    category: 'Airflow Systems',
    summary:
      'Aluminium automatic ridge ventilators, turbo ventilators, and architectural metal louvers supporting continuous airflow.',
    description:
      'Effective natural ventilation keeps expansive industrial spaces cooler and more comfortable without heavy mechanical load. Our range includes aluminium ridge and turbo ventilators alongside precision metal wall louvers integrated neatly into profiled cladding.',
    image: '/images/service-ventilators.webp',
    imageAlt: 'Sleek industrial aluminium ridge ventilators and linear metal wall louvers on a dark roof',
    benefits: [
      'Supports continuous passive extraction of trapped heat and stale air',
      'Engineered to integrate cleanly with corrugated roofing ridges',
      'Weather-conscious louver profiles balance airflow with rain deflection',
      'Durable metallic construction suited to round-the-clock industrial use',
    ],
    applications: ['High-Bay Factories', 'Logistics Warehouses', 'Workshops', 'Storage Complexes'],
    specHighlight: 'Ridge · Turbo · Wall Louvers',
  },
  {
    id: 'roll-forming-fasteners',
    code: 'PRD-06',
    group: 'products',
    title: 'Precision Roll Forming, Flashings & Fasteners',
    shortTitle: 'Roll Forming & Accessories',
    category: 'Custom Conversion',
    summary:
      'Computerized cut-to-length roll forming up to 14m paired with hood covers, flashings, and HP self-drilling screws.',
    description:
      'From custom sheet lengths up to 14 meters to coordinated color-coated hood covers, flashings, and structural fastening hardware, we deliver cohesive building-envelope packages that simplify procurement and help fabricators maintain consistent detailing.',
    image: '/images/service-roll-forming.webp',
    imageAlt: 'Precision CNC stainless roll-forming rollers shaping a coated steel roofing sheet',
    benefits: [
      'Custom cut-to-length production up to 14m reduces excess off-cuts',
      'Coordinated trims, flashings, and hood covers for crisp edge finishing',
      'Matched self-drilling fasteners designed for dependable sheet anchoring',
      'Single-source technical coordination for PEB contractors and fabricators',
    ],
    applications: ['Custom PEB Packages', 'Architectural Edge Trims', 'Turnkey Envelope Supply', 'Site Retrofits'],
    specHighlight: 'Cut-to-Length up to 14m',
  },
  {
    id: 'industrial-project-construction',
    code: 'EPC-01',
    group: 'epc',
    title: 'Industrial Project Construction & Civil Works',
    shortTitle: 'Industrial Construction',
    category: 'EPC Contracting',
    summary:
      'Turnkey civil, structural, and architectural execution for factories, warehouses, showrooms, and corporate industrial facilities.',
    description:
      'We undertake structured industrial construction spanning site grading, concrete foundations, structural frames, factory buildings, logistics hubs, showrooms, and institutional structures—coordinated around disciplined timelines and site safety.',
    image: '/images/vertical-industrial-epc.webp',
    imageAlt: 'Modern steel-framed industrial manufacturing facility under clear daylight',
    benefits: [
      'Integrated civil, structural, and architectural execution',
      'Assessment, budgeting, scheduling, and milestone tracking',
      'Suited to manufacturing plants, warehouses, and showrooms',
      'Unified accountability across core site work packages',
    ],
    applications: ['Factory Buildings', 'Manufacturing Plants', 'Showrooms', 'Institutional Buildings'],
    specHighlight: 'Civil · Structural · Architectural',
  },
  {
    id: 'peb-fabrication-erection',
    code: 'EPC-02',
    group: 'epc',
    title: 'PEB Structure Design, Fabrication & Erection',
    shortTitle: 'PEB Erection',
    category: 'EPC Contracting',
    summary:
      'Coordinated pre-engineered steel building design, primary/secondary framing erection, roofing, and insulated cladding.',
    description:
      'Combining our precision steel envelope products with structural erection planning, we support complete PEB facilities engineered for clear wide spans, rapid on-site bolting, and long-term industrial utility.',
    image: '/images/project-manufacturing-plant.webp',
    imageAlt: 'Expansive multi-bay pre-engineered industrial manufacturing complex',
    benefits: [
      'Aligned interface between primary portal frames and secondary purlins',
      'Coordinated roofing sheets, insulated panels, and ventilation monitors',
      'Disciplined erection planning to support schedule predictability',
      'Single-source technical coordination for project owners',
    ],
    applications: ['Logistics Parks', 'Production Bays', 'Multi-Bay Sheds', 'Warehouse Expansions'],
    specHighlight: 'Wide-Span Steel Framing',
  },
  {
    id: 'planning-qaqc-supervision',
    code: 'EPC-03',
    group: 'epc',
    title: 'Planning, QA/QC & Construction Management',
    shortTitle: 'Planning & QA/QC',
    category: 'EPC Contracting',
    summary:
      'Field engineering, material inspection, procurement coordination, site evaluation, cost planning, and technical surveys.',
    description:
      'Consistent project outcomes depend on upfront engineering discipline. Our planning and management workflow covers site evaluation, material testing coordination, QA/QC inspection checkpoints, cost planning, and attentive field supervision.',
    image: '/images/quality-engineering.webp',
    imageAlt: 'Engineer inspecting steel profile samples alongside technical drawings',
    benefits: [
      'Structured QA/QC checklists and material verification checkpoints',
      'Site evaluation, technical surveys, and realistic cost planning',
      'Active procurement tracking aligned to construction phases',
      'Clear progress reporting for stakeholders and consultants',
    ],
    applications: ['Industrial EPC Sites', 'Facility Expansions', 'Multi-Phase Builds', 'Technical Audits'],
    specHighlight: 'QA/QC · Cost & Schedule Control',
  },
  {
    id: 'commissioning-ancillary-works',
    code: 'EPC-04',
    group: 'epc',
    title: 'Commissioning, Safety & Ancillary Works',
    shortTitle: 'Commissioning & Safety',
    category: 'EPC Contracting',
    summary:
      'Safety enforcement, operational readiness oversight, maintenance frameworks, plus electrical and fire-protection coordination.',
    description:
      'Beyond core structural completion, we support industrial handover readiness—including safety compliance oversight, reliability verification, maintenance documentation, and coordinated ancillary electrical and fire-protection works.',
    image: '/images/project-logistics-hub.webp',
    imageAlt: 'Completed modern industrial logistics hub ready for operations',
    benefits: [
      'Safety-focused site execution and reliability verification',
      'Coordinated ancillary electrical and fire-protection readiness',
      'Structured closeout and maintenance framework planning',
      'Smooth transition from construction phase to live operations',
    ],
    applications: ['Pharma & Clean Units', 'Automotive & Engineering', 'Chemical & Beverage', 'Commercial Utilities'],
    specHighlight: 'Safety · Handover · Ancillary MEP',
  },
];
