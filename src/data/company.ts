export const COMPANY = {
  legalName: 'VHEEJAYVISHW INFRAA PVT LTD',
  shortName: 'VHEEJAYVISHW',
  tagline: 'Precision Steel & PEB Infrastructure',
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
    label: 'Custom Roll Forming',
    value: 'Up to 14m',
    detail: 'Cut-to-length profiling engineered to reduce site overlap and material waste.',
  },
  {
    code: 'SPEC-02',
    label: 'Core Focus',
    value: 'PEB Systems',
    detail: 'Roofing sheets, insulated panels, secondary C & Z framing, and accessories.',
  },
  {
    code: 'SPEC-03',
    label: 'Delivery Scope',
    value: 'Turnkey EPC',
    detail: 'End-to-end civil construction, steel framing, cladding, and commissioning.',
  },
  {
    code: 'SPEC-04',
    label: 'Primary Base',
    value: 'Pune, India',
    detail: 'Serving industrial plants, warehouses, and commercial projects across Maharashtra.',
  },
] as const;

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Engineering Integrity',
    description:
      'Every sheet profile, purlin section, and insulated panel is specified around structural accuracy, dimensional consistency, and dependable long-term behavior.',
  },
  {
    index: '02',
    title: 'Transparent Execution',
    description:
      'Clear specifications, realistic dispatch schedules, and candid technical communication ensure contractors and project owners always know what to expect.',
  },
  {
    index: '03',
    title: 'Material Stewardship',
    description:
      'Precision cut-to-length forming minimizes off-cuts and site scrap, promoting cleaner installation workflows and efficient use of structural steel.',
  },
  {
    index: '04',
    title: 'Lasting Partnerships',
    description:
      'We approach every industrial requirement as the foundation for an enduring relationship built on responsiveness, accountability, and mutual respect.',
  },
] as const;

export const JOURNEY_MILESTONES = [
  {
    period: '2016',
    title: 'Foundation & First Operations',
    description:
      'Established operations in Pune, Maharashtra with a focused mission to supply reliable, high-tensile industrial roofing sheets and structural cladding for local warehouses and workshops.',
  },
  {
    period: '2019',
    title: 'Precision Roll-Forming Expansion',
    description:
      'Expanded into automated cut-to-length roll forming (up to 14m lengths), introducing hi-rib PPGI, Galvalume profiles, and curved crimped roofing sheets to minimize on-site overlap and scrap.',
  },
  {
    period: '2022',
    title: 'Complete PEB Envelope Portfolio',
    description:
      'Added cold-formed structural C & Z purlins, insulated sandwich PUF wall and roof panels, aluminium ridge ventilators, metal louvers, and coordinated fastening accessories under one roof.',
  },
  {
    period: '2025 – Present',
    title: 'Scaling Industrial Partnerships',
    description:
      'Continuing to strengthen engineering coordination, material consistency, and dependable dispatch schedules for PEB fabricators, contractors, and industrial facilities across Maharashtra.',
  },
] as const;
