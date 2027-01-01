export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectType: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-01',
    quote:
      'Disciplined foundation layout, timely RCC concreting, and clean site supervision kept our multi-bay warehouse construction steadily on schedule.',
    author: 'Industrial Project Owner',
    role: 'Operations Lead',
    company: 'Warehousing & Logistics Sector',
    projectType: 'Industrial Construction',
  },
  {
    id: 'test-02',
    quote:
      'Accurate reinforcement checks, concrete testing records, and transparent measurement logs made civil QA/QC and billing coordination straightforward throughout the build.',
    author: 'Project Consultant',
    role: 'Structural Engineering Desk',
    company: 'Manufacturing Sector',
    projectType: 'Civil & RCC Works',
  },
  {
    id: 'test-03',
    quote:
      'Anchor-bolt alignment matched our steel portal frames cleanly, allowing structural erection and bay enclosure to move ahead smoothly with minimal rework.',
    author: 'PEB Fabrication Partner',
    role: 'Structural Erection Lead',
    company: 'Industrial Construction Sector',
    projectType: 'Structural & PEB Erection',
  },
  {
    id: 'test-04',
    quote:
      'Responsive site engineers handled our earthwork grading, retaining walls, boundary construction, and storm-water drains with consistent workmanship.',
    author: 'Facility Manager',
    role: 'Infrastructure Coordinator',
    company: 'Commercial Infrastructure Sector',
    projectType: 'Site Development',
  },
];
