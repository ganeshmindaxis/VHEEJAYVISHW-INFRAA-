export const COMPANY = {
  legalName: 'VHEEJAYVISHW INFRAA PVT LTD',
  shortName: 'VHEEJAYVISHW',
  tagline: 'Industrial Construction & Civil Engineering',
  domain: 'vheejayvishw.com',
  websiteUrl: 'https://vheejayvishw.com',

  office: {
    label: 'Registered Office & Works',
    line1: 'Sr. No. 158/5, Old Palkhi Marg,',
    line2: 'Chhatrapati Sambhaji Nagar Road, Uruli Devachi,',
    cityStatePin: 'Pune, Maharashtra – 412308, India',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Uruli+Devachi,+Pune,+Maharashtra+412308&output=embed',
    mapDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Uruli+Devachi+Pune+Maharashtra+412308',
  },

  phones: [
    { label: 'Office & Sales', number: '+91 95111 13666', href: 'tel:+919511113666' },
    { label: 'Marketing Desk', number: '+91 98506 97573', href: 'tel:+919850697573' },
    { label: 'Project Enquiries', number: '+91 96235 63666', href: 'tel:+919623563666' },
  ],

  emails: [
    {
      label: 'Sales & Enquiries',
      address: 'sales@vheejayvishw.com',
      href: 'mailto:sales@vheejayvishw.com',
    },
    {
      label: 'General Desk',
      address: 'info@vheejayvishw.com',
      href: 'mailto:info@vheejayvishw.com',
    },
  ],

  businessHours: 'Monday – Saturday · 09:00 AM – 06:30 PM IST',

  socials: [
    { name: 'LinkedIn', href: '#', label: 'LinkedIn' },
    { name: 'Instagram', href: '#', label: 'Instagram' },
    { name: 'YouTube', href: '#', label: 'YouTube' },
  ],
} as const;

export const KEY_CAPABILITIES = [
  {
    code: 'SPEC-01',
    label: 'Core Focus',
    value: 'Civil & RCC',
    detail: 'Foundations, plinth beams, columns, retaining walls, and industrial superstructures.',
  },
  {
    code: 'SPEC-02',
    label: 'Structural Scope',
    value: 'PEB & Steel',
    detail: 'Wide-span portal frames, bracing, secondary purlins, and shed erection.',
  },
  {
    code: 'SPEC-03',
    label: 'Delivery Model',
    value: 'Turnkey EPC',
    detail: 'End-to-end site development, civil execution, masonry, and project handover.',
  },
  {
    code: 'SPEC-04',
    label: 'Primary Base',
    value: 'Pune, India',
    detail: 'Serving industrial construction and civil engineering projects across Maharashtra.',
  },
] as const;

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Engineering Integrity',
    description:
      'Every foundation, RCC element, and steel structure is executed around drawing accuracy, material checks, and dependable long-term strength.',
  },
  {
    index: '02',
    title: 'Transparent Execution',
    description:
      'Clear BOQ specifications, realistic construction schedules, and straightforward site reporting ensure owners always know progress status.',
  },
  {
    index: '03',
    title: 'Site Safety & Discipline',
    description:
      'Structured excavation, lifting, curing, and supervision protocols promote safe, orderly construction across every active project site.',
  },
  {
    index: '04',
    title: 'Lasting Partnerships',
    description:
      'We approach every civil and industrial build as the foundation for an enduring relationship built on accountability and consistent delivery.',
  },
] as const;

export const JOURNEY_MILESTONES = [
  {
    period: '2016',
    title: 'Foundation & Civil Contracting Roots',
    description:
      'Established operations in Pune, Maharashtra with a focused commitment to dependable industrial civil works, foundations, and warehouse structures.',
  },
  {
    period: '2019',
    title: 'RCC & Site Development Expansion',
    description:
      'Expanded site engineering capabilities across bulk earthwork, RCC footings, retaining walls, approach roads, and industrial storm-water drainage.',
  },
  {
    period: '2022',
    title: 'Integrated Structural Steel & PEB Execution',
    description:
      'Connected heavy civil foundations with coordinated structural steel portal-frame erection, masonry, plastering, and complete building construction.',
  },
  {
    period: '2025 – Present',
    title: 'Scaling Industrial Construction Partnerships',
    description:
      'Continuing to strengthen site supervision, QA/QC inspection systems, and predictable milestone execution for industrial clients across Maharashtra.',
  },
] as const;
