export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  summary: string;
  qualifications: string[];
  skills: string[];
}

export const CULTURE_PILLARS = [
  {
    title: 'Merit-Driven Growth',
    description:
      'Opportunities to take ownership and advance based on practical engineering discipline, accountability, and consistent contribution.',
  },
  {
    title: 'Hands-On Learning',
    description:
      'Work directly across industrial roofing systems, PEB structures, civil execution, and live project coordination.',
  },
  {
    title: 'Respectful Teamwork',
    description:
      'A straightforward workplace that values clear communication between office engineering teams, sales, and site crews.',
  },
  {
    title: 'Long-Term Balance',
    description:
      'We focus on steady, sustainable performance that supports both professional ambition and personal well-being.',
  },
] as const;

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'site-engineer-peb',
    title: 'Site Engineer — Industrial & PEB',
    department: 'Site Execution',
    location: 'Pune & Maharashtra Sites',
    type: 'Full-Time',
    experience: '2+ Years Experience',
    summary:
      'Coordinate on-site civil works, PEB erection sequencing, roofing sheet installation, quality checks, and daily contractor reporting.',
    qualifications: [
      'Diploma or B.E./B.Tech in Civil Engineering',
      'Minimum 2 years of experience on industrial or commercial construction sites',
      'Strong proficiency in MS Excel, AutoCAD, and reading structural drawings',
      'Clear communication in English, Hindi, and Marathi',
    ],
    skills: ['Site Supervision', 'AutoCAD', 'MS Excel', 'PEB Erection', 'QA/QC Checks'],
  },
  {
    id: 'sales-marketing-executive',
    title: 'Sales & Marketing Executive',
    department: 'Sales & Growth',
    location: 'Pune, Maharashtra',
    type: 'Full-Time',
    experience: '2–5 Years Experience',
    summary:
      'Build relationships with PEB contractors, industrial fabricators, architects, and corporate buyers across roofing, panels, and EPC enquiries.',
    qualifications: [
      'Graduate or MBA (Marketing) preferred',
      'Experience in industrial steel, roofing, building materials, or construction B2B sales',
      'Computer literacy with CRM / quotation tracking discipline',
      'Strong presentation and negotiation skills in Marathi, Hindi, and English',
    ],
    skills: ['B2B Sales', 'Lead Generation', 'Client Relations', 'Market Research', 'Negotiation'],
  },
  {
    id: 'autocad-detailing-engineer',
    title: 'AutoCAD & Structural Detailing Engineer',
    department: 'Engineering',
    location: 'Uruli Devachi, Pune',
    type: 'Full-Time',
    experience: '1–4 Years Experience',
    summary:
      'Prepare roof layout plans, cut-to-length sheet schedules, purlin punching details, and flashing drawings supporting fabrication and site supply.',
    qualifications: [
      'Diploma or Degree in Civil / Mechanical Engineering',
      'Hands-on command of AutoCAD (2D/3D) and bill-of-quantities estimation',
      'Attention to dimensional tolerances and material optimization',
    ],
    skills: ['AutoCAD', 'Roof Layouts', 'BOQ Preparation', 'Purlin Detailing', 'Estimation'],
  },
  {
    id: 'production-roll-forming-supervisor',
    title: 'Production & Roll-Forming Supervisor',
    department: 'Manufacturing',
    location: 'Uruli Devachi, Pune',
    type: 'Full-Time',
    experience: '3+ Years Experience',
    summary:
      'Oversee daily coil handling, CNC roll-forming schedules, dimensional inspection, packaging protection, and safe dispatch loading.',
    qualifications: [
      'ITI / Diploma in Mechanical or Industrial Engineering',
      'Prior supervisory experience in sheet-metal or roll-forming manufacturing',
      'Strong focus on workplace safety, preventive checks, and shift coordination',
    ],
    skills: ['Roll Forming', 'Quality Inspection', 'Production Planning', 'Safety Compliance'],
  },
];
