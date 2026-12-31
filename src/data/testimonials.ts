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
      'Consistent hi-rib profile geometry and custom cut-to-length sheets made rooftop alignment noticeably faster across our warehouse bays, with minimal on-site scrap.',
    author: 'Industrial Project Contractor',
    role: 'Site Execution Lead',
    company: 'Warehousing & Logistics Sector',
    projectType: 'Industrial Roofing',
  },
  {
    id: 'test-02',
    quote:
      'Clean finish consistency on the insulated PUF panels and clear coordination from quotation through delivery helped keep our facility enclosure schedule on track.',
    author: 'Facility Operations Team',
    role: 'Project Engineering Desk',
    company: 'Manufacturing Sector',
    projectType: 'Insulated PUF Panels',
  },
  {
    id: 'test-03',
    quote:
      'Pre-punched cold-formed C & Z purlins arrived cleanly bundled and aligned smoothly with our primary steel framing, reducing field adjustment time during erection.',
    author: 'PEB Fabrication Partner',
    role: 'Structural Erection Lead',
    company: 'Industrial Construction Sector',
    projectType: 'Structural C & Z Purlins',
  },
  {
    id: 'test-04',
    quote:
      'Responsive communication from the sales and technical team made coordinating curved sheets, ridge ventilators, and flashing trims straightforward from start to finish.',
    author: 'Procurement Lead',
    role: 'Materials Coordinator',
    company: 'Commercial Infrastructure Sector',
    projectType: 'Ventilation & Roofing',
  },
];
