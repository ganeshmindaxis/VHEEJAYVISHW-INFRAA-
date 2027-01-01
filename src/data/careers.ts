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
      'Opportunities to take ownership and advance based on practical civil engineering discipline, accountability, and consistent site performance.',
  },
  {
    title: 'Hands-On Site Learning',
    description:
      'Work directly across RCC foundations, structural steel erection, civil site execution, and live industrial construction coordination.',
  },
  {
    title: 'Respectful Teamwork',
    description:
      'A straightforward workplace that values clear communication between project engineers, planning teams, and field construction crews.',
  },
  {
    title: 'Safety & Balance',
    description:
      'We focus on safe, steady construction execution that supports both long-term career growth and personal well-being.',
  },
] as const;

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'site-engineer-civil',
    title: 'Site Engineer — Civil & Industrial Construction',
    department: 'Site Execution',
    location: 'Pune & Maharashtra Sites',
    type: 'Full-Time',
    experience: '2+ Years Experience',
    summary:
      'Lead daily on-site civil works including excavation, RCC foundations, reinforcement checks, masonry, structural erection, and contractor coordination.',
    qualifications: [
      'Diploma or B.E./B.Tech in Civil Engineering',
      'Minimum 2 years of experience on industrial or commercial civil construction sites',
      'Strong command of AutoCAD, MS Excel, and reading structural drawings',
      'Clear communication in English, Hindi, and Marathi',
    ],
    skills: ['RCC Works', 'Site Supervision', 'AutoCAD', 'Bar Bending Schedule', 'QA/QC Checks'],
  },
  {
    id: 'civil-qaqc-billing-engineer',
    title: 'Civil QA/QC & Billing Engineer',
    department: 'Quality & Billing',
    location: 'Pune, Maharashtra',
    type: 'Full-Time',
    experience: '2–5 Years Experience',
    summary:
      'Manage quality inspection checklists, concrete cube and material testing records, quantity take-offs, and client/subcontractor running bills.',
    qualifications: [
      'Diploma or B.E./B.Tech in Civil Engineering',
      'Prior experience in civil quantity surveying, BOQ reconciliation, and RA billing',
      'Familiarity with IS codes, site QA/QC documentation, and MS Excel',
      'High attention to measurement accuracy and schedule tracking',
    ],
    skills: ['RA Billing', 'BOQ & Estimation', 'QA/QC Inspection', 'MS Excel', 'IS Codes'],
  },
  {
    id: 'autocad-structural-engineer',
    title: 'AutoCAD & Structural Detailing Engineer',
    department: 'Engineering',
    location: 'Uruli Devachi, Pune',
    type: 'Full-Time',
    experience: '1–4 Years Experience',
    summary:
      'Prepare civil general arrangement drawings, foundation layouts, structural steel connection details, and accurate quantity schedules for active sites.',
    qualifications: [
      'Diploma or Degree in Civil / Structural Engineering',
      'Hands-on command of AutoCAD (2D/3D) and bill-of-quantities estimation',
      'Attention to dimensional tolerances and structural drawing coordination',
    ],
    skills: ['AutoCAD', 'Foundation Layouts', 'Structural Drawings', 'BOQ Preparation', 'Detailing'],
  },
  {
    id: 'project-coordinator-civil',
    title: 'Project Coordinator — Civil & PEB Execution',
    department: 'Project Management',
    location: 'Pune & Regional Sites',
    type: 'Full-Time',
    experience: '3+ Years Experience',
    summary:
      'Coordinate multi-site construction schedules, material logistics, manpower planning, safety compliance, and progress reporting to management.',
    qualifications: [
      'B.E./B.Tech in Civil Engineering or equivalent construction qualification',
      'Minimum 3 years coordinating industrial civil or PEB construction projects',
      'Strong focus on workplace safety, timeline discipline, and stakeholder reporting',
    ],
    skills: ['Project Planning', 'Site Coordination', 'Safety Compliance', 'Progress Reporting'],
  },
];
