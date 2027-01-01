export type ProjectCategory =
  | 'All'
  | 'Industrial Construction'
  | 'Civil & RCC Works'
  | 'Structural & PEB'
  | 'Steel Fabrication'
  | 'Site Development';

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
  'Industrial Construction',
  'Civil & RCC Works',
  'Structural & PEB',
  'Steel Fabrication',
  'Site Development',
];

export const PROJECTS: ProjectItem[] = [
  // ===================== 6 ONGOING PROJECTS =====================
  {
    slug: 'industrial-logistics-hub-construction',
    code: 'PRJ-01',
    title: 'Multi-Bay Logistics Hub Construction',
    phase: 'current',
    category: 'Industrial Construction',
    location: 'Pune Region, Maharashtra',
    status: 'Ongoing',
    image: '/images/civil-industrial-construction.webp',
    imageAlt: 'Active multi-bay industrial warehouse construction with steel portal frames and concrete plinths',
    gallery: [
      '/images/civil-industrial-construction.webp',
      '/images/civil-rcc-foundations.webp',
      '/images/civil-structural-erection.webp',
    ],
    summary:
      'Active civil and structural construction of a multi-bay logistics warehouse including plinth walls, foundations, and steel framing.',
    overview:
      'An ongoing industrial construction package combining foundation concrete, RCC plinth and loading dock walls, anchor-bolt alignment, and phased structural steel erection engineered to keep multi-bay execution steady and safe.',
    scope: [
      'Excavation, PCC bedding, and isolated RCC column footings',
      'Plinth beam construction and loading-dock retaining walls',
      'Primary steel portal-frame coordination and secondary purlin erection',
      'Site quality checks, concrete cube records, and safety supervision',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'Warehousing & Logistics' },
      { label: 'Work Scope', value: 'Civil Foundations & PEB' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'rcc-foundation-utility-block',
    code: 'PRJ-02',
    title: 'RCC Utility Block & Masonry Works',
    phase: 'current',
    category: 'Civil & RCC Works',
    location: 'Pune District, Maharashtra',
    status: 'Ongoing',
    image: '/images/civil-masonry-plastering.webp',
    imageAlt: 'Industrial building blockwork masonry, RCC frame, scaffolding, and cement plastering',
    gallery: [
      '/images/civil-masonry-plastering.webp',
      '/images/civil-rcc-foundations.webp',
      '/images/civil-qaqc-supervision.webp',
    ],
    summary:
      'Reinforced concrete superstructure, AAC blockwork masonry, external plastering, and waterproofing works in active execution.',
    overview:
      'Focused civil execution covering RCC columns, beams, slab casting, waterproofing treatment, and crisp architectural facade masonry prepared for industrial utility enclosures.',
    scope: [
      'RCC footings, columns, plinth beams, and overhead slab casting',
      'Blockwork partition masonry and smooth cement plaster finishing',
      'Waterproofing treatment across terrace slabs and utility sumps',
      'Structured QA/QC checklists and milestone billing documentation',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'Industrial Utility Block' },
      { label: 'Work Scope', value: 'RCC & Masonry Works' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'site-development-boundary-works',
    code: 'PRJ-03',
    title: 'Industrial Site Grading & Boundary Works',
    phase: 'current',
    category: 'Site Development',
    location: 'Pune District, Maharashtra',
    status: 'Ongoing',
    image: '/images/civil-site-development.webp',
    imageAlt: 'Industrial plot grading, compacted approach road, precast boundary wall, and storm-water drain',
    gallery: [
      '/images/civil-site-development.webp',
      '/images/civil-rcc-foundations.webp',
      '/images/civil-qaqc-supervision.webp',
    ],
    summary:
      'Plot development package including earthwork grading, retaining walls, compound fencing, approach roads, and storm drainage.',
    overview:
      'Preparing an industrial campus for phased construction through controlled cut-and-fill compaction, perimeter retaining walls, concrete approach access, and engineered storm-water discharge channels.',
    scope: [
      'Site clearing, bulk excavation, backfilling, and compaction',
      'RCC compound walls, column piers, and main entrance gate works',
      'Approach road sub-base preparation and concrete kerb alignment',
      'Storm-water drain channels, culverts, and inspection chambers',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'Civil Infrastructure' },
      { label: 'Work Scope', value: 'Earthwork, Roads & Drains' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'warehouse-grade-beam-casting',
    code: 'PRJ-04',
    title: 'Heavy Foundation & Grade-Beam Casting',
    phase: 'current',
    category: 'Civil & RCC Works',
    location: 'Chakan MIDC, Maharashtra',
    status: 'Ongoing',
    image: '/images/ongoing-warehouse-slab.webp',
    imageAlt: 'Active industrial warehouse concrete grade beam pouring with steel rebar mesh and mixer truck',
    gallery: [
      '/images/ongoing-warehouse-slab.webp',
      '/images/civil-rcc-foundations.webp',
      '/images/civil-qaqc-supervision.webp',
    ],
    summary:
      'Active RCC grade-beam shuttering, anchor-bolt pedestal detailing, rebar grid placement, and controlled transit-mixer concreting.',
    overview:
      'Engineered sub-structure execution delivering reinforced grade beams, steel column anchor pedestals, and vibration-compacted ready-mix concrete pours coordinated around strict QA/QC checkpoints.',
    scope: [
      'Plywood formwork shuttering braced to exact plumb and level',
      'High-tensile rebar mesh binding and clear cover verification',
      'Anchor-bolt template alignment prior to concrete placement',
      'Slump checks, cube sampling, and continuous wet curing',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'Industrial Sub-Structure' },
      { label: 'Work Scope', value: 'RCC Grade Beams & Pedestals' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'rcc-column-footings-package',
    code: 'PRJ-05',
    title: 'RCC Column Footings & Rebar Package',
    phase: 'current',
    category: 'Civil & RCC Works',
    location: 'Ranjangaon Belt, Maharashtra',
    status: 'Ongoing',
    image: '/images/civil-rcc-foundations.webp',
    imageAlt: 'Active RCC isolated column footings with tied steel rebar cages and concrete pump boom pour',
    gallery: [
      '/images/civil-rcc-foundations.webp',
      '/images/ongoing-warehouse-slab.webp',
      '/images/civil-qaqc-supervision.webp',
    ],
    summary:
      'Excavated foundation pits, isolated RCC column footings, vertical starter rebar cages, and boom-pump concrete casting.',
    overview:
      'Structured foundation engineering supporting heavy industrial loads across wide-span factory bays, with rigorous bar-bending verification, line-and-level inspection, and supervised concreting.',
    scope: [
      'Pit excavation, dewatering readiness, and PCC leveling bed',
      'Isolated footing steel reinforcement cages and column starters',
      'Boom-pump ready-mix concrete pouring and compaction control',
      'Daily field progress logs and structural engineer sign-off',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'Industrial Foundations' },
      { label: 'Work Scope', value: 'Footings & Rebar Works' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'peb-portal-frame-erection',
    code: 'PRJ-06',
    title: 'PEB Structural Frame & Bracing Erection',
    phase: 'current',
    category: 'Structural & PEB',
    location: 'Talegaon Industrial Zone, Maharashtra',
    status: 'Ongoing',
    image: '/images/civil-structural-erection.webp',
    imageAlt: 'Wide-span structural steel portal frames, bracing rods, and roof purlins being erected over concrete pedestals',
    gallery: [
      '/images/civil-structural-erection.webp',
      '/images/civil-industrial-construction.webp',
      '/images/civil-qaqc-supervision.webp',
    ],
    summary:
      'Clear-span pre-engineered steel portal-frame erection over completed RCC pedestals with diagonal bracing and purlin grids.',
    overview:
      'Sequenced lifting and high-tensile bolted assembly of primary tapered columns, steel rafters, diagonal wind bracing rods, and cold-formed roof purlins ready for final enclosure.',
    scope: [
      'Anchor-bolt level survey and grouting over concrete pedestals',
      'Primary portal-frame column and rafter lifting sequence',
      'Diagonal rod wind bracing and turnbuckle tension alignment',
      'Safety harness enforcement and bolted torque inspection',
    ],
    specs: [
      { label: 'Project Status', value: 'Ongoing Execution' },
      { label: 'Sector', value: 'PEB & Steel Structures' },
      { label: 'Work Scope', value: 'Structural Steel Erection' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },

  // ===================== 6 COMPLETED PROJECTS (3 Industrial + 3 Multi-Storey Buildings) =====================
  {
    slug: 'industrial-plant-civil-structure',
    code: 'PRJ-07',
    title: 'Industrial Plant Civil & Structural Works',
    phase: 'completed',
    category: 'Industrial Construction',
    location: 'Chakan Industrial Belt, Maharashtra',
    status: 'Completed',
    image: '/images/ind-aerial-factory.webp',
    imageAlt: 'Aerial daylight view of completed white-and-blue PEB industrial factory complex with service roads and utility block',
    gallery: [
      '/images/ind-aerial-factory.webp',
      '/images/civil-rcc-foundations.webp',
      '/images/civil-industrial-construction.webp',
    ],
    summary:
      'Completed wide-span white-and-blue factory complex with RCC foundations, concrete service roads, utility block, and compound wall.',
    overview:
      'Delivered to coordinate heavy civil foundations, reinforced utility enclosures, concrete perimeter service roads, multi-bay steel framing, and boundary protection walls across an expansive industrial plot.',
    scope: [
      'Heavy-duty RCC footings, pedestals, and grade beams',
      'Wide-span industrial factory building and ridge ventilation',
      'Concrete service roads, truck bays, and security gatehouse',
      'Utility enclosure block, compound wall, and perimeter landscaping',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Industrial Construction' },
      { label: 'Work Scope', value: 'Turnkey Factory & Civil EPC' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'wide-span-portal-frame-bay',
    code: 'PRJ-08',
    title: 'Wide-Span Manufacturing Shed & Dispatch Bays',
    phase: 'completed',
    category: 'Structural & PEB',
    location: 'Ranjangaon MIDC, Maharashtra',
    status: 'Completed',
    image: '/images/ind-clean-shed-blue.webp',
    imageAlt: 'Completed tall white industrial manufacturing shed with crisp royal-blue horizontal stripe and covered loading shutters',
    gallery: [
      '/images/ind-clean-shed-blue.webp',
      '/images/civil-structural-erection.webp',
      '/images/civil-qaqc-supervision.webp',
    ],
    summary:
      'Completed tall white-and-blue industrial manufacturing shed featuring covered rolling-shutter dispatch bays and concrete yard.',
    overview:
      'Engineered and delivered for clear-span production efficiency, uniting accurate concrete pedestals, braced steel portal framing, exterior wall enclosure, cantilevered dock canopies, and a heavy-duty concrete apron.',
    scope: [
      'Pre-erection anchor bolt verification and pedestal alignment',
      'Portal-frame assembly, wind bracing, and secondary purlin grid',
      'Finished white cladding with royal-blue architectural band',
      'Concrete loading yard, kerb drainage, and handover logs',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'PEB & Manufacturing' },
      { label: 'Work Scope', value: 'Steel Shed & Civil Yard' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'curved-canopy-civil-shelter',
    code: 'PRJ-09',
    title: 'Industrial Engineering & Office Facility',
    phase: 'completed',
    category: 'Industrial Construction',
    location: 'Hinjewadi, Pune, Maharashtra',
    status: 'Completed',
    image: '/images/ind-glass-office-factory.webp',
    imageAlt: 'Completed modern two-storey white-and-navy glass-fronted industrial engineering office with paved forecourt',
    gallery: [
      '/images/ind-glass-office-factory.webp',
      '/images/civil-masonry-plastering.webp',
      '/images/civil-site-development.webp',
    ],
    summary:
      'Modern two-storey white-and-navy glass-fronted engineering office with interlocked paver forecourt and landscaped perimeter.',
    overview:
      'Turnkey commercial-industrial construction integrating RCC superstructure, architectural facade fins, blue-tinted glass ribbon windows, entrance canopy, interlocked paver driveway, and clean lawn edging.',
    scope: [
      'Two-storey RCC column, beam, and slab superstructure',
      'Blockwork masonry, architectural cladding, and facade glazing',
      'Entrance porch canopy, steps, and storm-water edge drains',
      'Interlocked paver forecourt, compound wall, and green strips',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Corporate & Industrial' },
      { label: 'Work Scope', value: 'RCC & Facade Execution' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'corporate-admin-office-building',
    code: 'PRJ-10',
    title: 'Residential & Commercial Tower Complex',
    phase: 'completed',
    category: 'Civil & RCC Works',
    location: 'Tathawade, Pune, Maharashtra',
    status: 'Completed',
    image: '/images/res-tower-twin.webp',
    imageAlt: 'Completed modern 12-storey white-and-blue residential and commercial apartment tower in Pune with palm podium garden',
    gallery: [
      '/images/res-tower-twin.webp',
      '/images/civil-masonry-plastering.webp',
      '/images/civil-qaqc-supervision.webp',
    ],
    summary:
      'Completed multi-storey residential-and-commercial tower featuring crisp blue balcony accents, glass lobby, and landscaped podium.',
    overview:
      'Full-scope RCC building construction delivering symmetrical multi-storey residential wings above a double-height glass commercial frontage, complete with paved driveway, security gate, and landscaped palm garden.',
    scope: [
      'Deep RCC foundation system and multi-storey shear-wall frame',
      'AAC block masonry, external weather-coat plaster, and railings',
      'Double-height ground-floor commercial frontage & lobby',
      'Paved entrance road, podium garden, and boundary walls',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Residential & Commercial' },
      { label: 'Work Scope', value: 'Multi-Storey RCC Building' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'multi-bay-production-complex',
    code: 'PRJ-11',
    title: 'Modern Apartment Tower Civil Works',
    phase: 'completed',
    category: 'Civil & RCC Works',
    location: 'Wakad, Pune, Maharashtra',
    status: 'Completed',
    image: '/images/res-apartment-modern.webp',
    imageAlt: 'Completed 10-storey white, slate-grey, and corporate-blue apartment building surrounded by green trees and paved road',
    gallery: [
      '/images/res-apartment-modern.webp',
      '/images/civil-rcc-foundations.webp',
      '/images/civil-site-development.webp',
    ],
    summary:
      'Delivered 10-storey residential elevation in white, slate-grey, and corporate-blue architectural fins with paved perimeter road.',
    overview:
      'Disciplined civil and structural execution covering reinforced concrete superstructure, clean recessed balconies, vertical architectural fins, security entrance gate, concrete compound wall, and landscaped perimeter.',
    scope: [
      'Earthquake-resistant RCC frame, columns, beams, and slabs',
      'Recessed balcony slabs, block masonry, and exterior plaster',
      'Compound boundary wall, sliding gates, and security cabin',
      'Concrete perimeter approach road and rainwater drainage',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Residential Building' },
      { label: 'Work Scope', value: 'Turnkey RCC & Finishing' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'integrated-manufacturing-campus',
    code: 'PRJ-12',
    title: 'Mixed-Use Commercial & Residential Block',
    phase: 'completed',
    category: 'Site Development',
    location: 'Akurdi, Pune, Maharashtra',
    status: 'Completed',
    image: '/images/res-commercial-complex.webp',
    imageAlt: 'Completed 6-storey white, charcoal-grey, and glass-railing mixed-use commercial and residential building in Pune',
    gallery: [
      '/images/res-commercial-complex.webp',
      '/images/civil-masonry-plastering.webp',
      '/images/ind-glass-office-factory.webp',
    ],
    summary:
      'Completed 6-storey corner mixed-use building combining ground-level glass retail bays, corner balconies, and paved access roads.',
    overview:
      'High-finish urban civil construction uniting a double-height commercial podium, sleek charcoal and white upper elevation with glass balustrades, landscaped perimeter planter beds, and neat concrete corner approach roads.',
    scope: [
      'RCC corner-plot foundation, columns, and post-tensioned slabs',
      'Exterior architectural facade, louvers, and glass balustrades',
      'Ground-floor glazed commercial bays and shaded lobby porch',
      'Footpaths, kerbs, storm drainage, and green planter edging',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Commercial & Mixed-Use' },
      { label: 'Work Scope', value: 'Civil, Facade & Site Works' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  // ===================== 3 LARGE-SCALE STEEL FABRICATION PROJECTS =====================
  {
    slug: 'heavy-portal-frame-truss-fabrication',
    code: 'PRJ-13',
    title: 'Heavy Steel Portal-Frame & Truss Fabrication',
    phase: 'completed',
    category: 'Steel Fabrication',
    location: 'Chakan MIDC, Maharashtra',
    status: 'Completed',
    image: '/images/service-purlins.webp',
    imageAlt: 'Fabricated heavy steel portal frames, bolted apex splice plates, wind bracing, and skylight roof bay',
    gallery: [
      '/images/service-purlins.webp',
      '/images/civil-structural-erection.webp',
      '/images/civil-industrial-construction.webp',
    ],
    summary:
      'Large-scale fabricated steel portal rafters, bolted knee/apex splice plates, cross-bracing, and roof purlin assembly.',
    overview:
      'High-tonnage structural steel fabrication and erection built for wide clear-span industrial operations—featuring precision built-up plate girders, bolted moment connections, continuous roof skylight framing, and aligned bracing.',
    scope: [
      'Built-up plate girder columns and tapered steel rafters',
      'Precision gusset, knee, and apex bolted splice plate fabrication',
      'Cold-formed roof purlins, sag rods, and cross-bracing alignment',
      'Surface preparation, primer coating, and erection torque checks',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Heavy Steel Fabrication' },
      { label: 'Work Scope', value: 'Portal Frames & Trusses' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'long-span-arched-steel-canopy',
    code: 'PRJ-14',
    title: 'Multi-Dock Steel Shed & Canopy Fabrication',
    phase: 'completed',
    category: 'Steel Fabrication',
    location: 'Pune District, Maharashtra',
    status: 'Completed',
    image: '/images/completed-loading-canopy.webp',
    imageAlt: 'Completed bright white fabricated steel loading bay canopy with concrete column pedestals and multi-dock roller shutters',
    gallery: [
      '/images/completed-loading-canopy.webp',
      '/images/completed-peb-warehouse.webp',
      '/images/civil-structural-erection.webp',
    ],
    summary:
      'Wide-span fabricated steel warehouse enclosure featuring structural dock canopies, louvered wall bays, and finished loading apron.',
    overview:
      'Heavy-duty steel fabrication and enclosure delivery engineered for high-volume dispatch operations—uniting primary portal framing, cantilevered dock canopies, louvered ventilation bays, and durable concrete aprons.',
    scope: [
      'Fabricated steel portal columns, rafters, and braced bay framing',
      'Cantilevered loading-dock canopies and protective edge trims',
      'Structural wall girts, louvered intake bays, and dock shutters',
      'Dimensional alignment, primer coating, and handover inspection',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Industrial Steel Fabrication' },
      { label: 'Work Scope', value: 'Steel Shed & Dock Canopies' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
  {
    slug: 'fabrication-bay-eot-crane-gantry',
    code: 'PRJ-15',
    title: 'Heavy Fabrication Bay & EOT Crane Gantry',
    phase: 'completed',
    category: 'Steel Fabrication',
    location: 'Ranjangaon Belt, Maharashtra',
    status: 'Completed',
    image: '/images/about-steel-facility.webp',
    imageAlt: 'Wide-span fabricated steel industrial workshop hall featuring overhead EOT crane gantry girders and braced portal columns',
    gallery: [
      '/images/about-steel-facility.webp',
      '/images/civil-structural-erection.webp',
      '/images/service-purlins.webp',
    ],
    summary:
      'Wide-span industrial workshop hall engineered with heavy crane-girder brackets, EOT gantry beams, and braced steel columns.',
    overview:
      'Built to accommodate heavy industrial handling operations, integrating reinforced steel crane columns, continuous overhead EOT gantry girders, ridge skylight monitors, and rigid lateral wind bracing.',
    scope: [
      'Heavy stepped steel columns with welded crane bracket corbels',
      'Continuous EOT crane runway gantry girders and rail alignment',
      'Cross-braced bay framing and natural daylight skylight trusses',
      'Load-path verification, protective coating, and handover logs',
    ],
    specs: [
      { label: 'Project Status', value: 'Completed' },
      { label: 'Sector', value: 'Industrial Fabrication Hall' },
      { label: 'Work Scope', value: 'Crane Gantry & Steel Bay' },
      { label: 'Documentation', value: 'Available on Request' },
    ],
  },
];
