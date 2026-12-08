export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface SectorScope {
  id: string;
  title: string;
  code: string;
  description: string;
  typicalSystems: string[];
}

export const BUSINESS = {
  name: 'Reliable Fire Services',
  shortName: 'Reliable Fire Services',
  domain: 'https://thereliablefireservices.com',
  tagline: 'Fire Safety Engineering, Systems & Authority Compliance',
  heroEyebrow: 'Fire Protection & Regulatory Compliance',
  heroTitle: 'Comprehensive Fire Safety Solutions You Can Trust',
  heroDescription:
    'Turnkey fire fighting systems, hydrant networks, equipment supply, annual maintenance contracts, and Fire NOC liaisoning engineered for commercial buildings, residential towers, hospitals, and industrial plants.',
  aboutEyebrow: 'About Reliable Fire Services',
  aboutHeadline: 'Protecting Lives and Properties Across Built Environments',
  aboutDescription:
    'We are a dedicated team of fire safety specialists committed to delivering dependable, compliant, and practical protection systems. From initial blueprint liaisoning and pump room erection to annual extinguisher servicing, we work alongside builders, facility managers, and property owners at every stage of building readiness.',
  phoneDisplay: '9762629002',
  phoneFormatted: '+91 97626 29002',
  phoneHref: 'tel:+919762629002',
  whatsappNumber: '919762629002',
  serviceFootprint:
    'Pune & Pimpri-Chinchwad (Aundh, Tathawade, Kiwale, Chinchwad, Ravet, Hinjewadi, Chikhali, Chakan, Moshi, Dudulgaon, Bhima Koregaon, Karegaon) and Greater Noida',
  contactFormEndpoint:
    (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() || null,
  copyrightYear: 2026,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SECTORS: SectorScope[] = [
  {
    id: 'commercial',
    code: 'SEC-01',
    title: 'Commercial Services',
    description:
      'Tailored fire safety solutions engineered to protect commercial complexes, retail hubs, hospitals, and corporate campuses.',
    typicalSystems: [
      'Addressable fire alarm & detection',
      'Wet risers & sprinkler zoning',
      'Fire NOC & annual compliance audits',
    ],
  },
  {
    id: 'residential',
    code: 'SEC-02',
    title: 'Residential Services',
    description:
      'End-to-end fire protection for high-rise housing societies and residential towers, keeping families and common infrastructure ready 24/7.',
    typicalSystems: [
      'Wet riser & landing valve lines',
      'Portable extinguisher placement & AMC',
      'Society Fire NOC renewals',
    ],
  },
  {
    id: 'industrial',
    code: 'SEC-03',
    title: 'Industrial Services',
    description:
      'Heavy-duty fire protection networks designed for warehouses, manufacturing facilities, and high-load industrial yards.',
    typicalSystems: [
      'External yard hydrant rings & monitors',
      'Dedicated diesel & electric pump rooms',
      'Hydrostatic testing & emergency support',
    ],
  },
];

export const WORK_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    summary:
      'Direct site evaluation to understand occupancy hazards, building geometry, statutory requirements, and operational timelines.',
    deliverables: [
      'Site hazard & water source review',
      'Applicable fire code scope alignment',
      'Preliminary system & equipment bill',
    ],
  },
  {
    number: '02',
    title: 'Planning and Design',
    summary:
      'Meticulously tailoring hydraulic layouts, detection zoning, equipment placement, and regulatory drawings to fit property needs.',
    deliverables: [
      'Hydrant, riser & sprinkler schematics',
      'Pump house & alarm loop planning',
      'Authority submission documentation',
    ],
  },
  {
    number: '03',
    title: 'Execution and Review',
    summary:
      'Disciplined erection, pressure calibration, commissioning inspections, and periodic maintenance reviews for sustained readiness.',
    deliverables: [
      'Hydrostatic pressure & flow testing',
      'System handover & occupant training',
      'Scheduled AMC & compliance renewals',
    ],
  },
];

