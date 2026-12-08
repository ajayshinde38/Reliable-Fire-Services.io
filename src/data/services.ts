import extinguisherWallImg from '../assets/media/services/extinguishers-wall.jpg';
import extinguisherTrolleyImg from '../assets/media/services/extinguisher-trolley.jpg';
import fireFightingPumpImg from '../assets/media/services/fire-fighting-pump.jpg';
import gasSuppressionImg from '../assets/media/services/gas-suppression.jpg';
import pumpRoomImg from '../assets/media/services/pump-room.jpg';
import hydrantManifoldImg from '../assets/media/services/hydrant-manifold.jpg';
import wetRiserImg from '../assets/media/services/wet-riser.jpg';
import sprinklerHeadImg from '../assets/media/services/sprinkler-head.jpg';
import smokeDetectorImg from '../assets/media/services/smoke-detector.jpg';
import pillarHydrantImg from '../assets/media/services/pillar-hydrant.jpg';
import alarmPanelLiaisoningImg from '../assets/media/services/alarm-panel-liaisoning.jpg';

export type VisualLanguageKind = 'extinguisher' | 'hydrant' | 'system' | 'compliance' | 'commissioning';

export interface ServiceDeliverable {
  code: string;
  title: string;
  description: string;
}

export interface ServiceDivision {
  id: string;
  code: string;
  path: string;
  navLabel: string;
  title: string;
  eyebrow: string;
  shortSummary: string;
  heroSummary: string;
  editorialTitle: string;
  editorialLead: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  visualLanguage: VisualLanguageKind;
  highlights: Array<{
    title: string;
    description: string;
  }>;
  deliverablesHeading: string;
  deliverablesLead: string;
  deliverables: ServiceDeliverable[];
  readinessTitle: string;
  readinessSummary: string;
  readinessPoints: string[];
  relatedIds: string[];
}

export interface CoreSystemItem {
  number: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  relatedServicePath: string;
  relatedServiceLabel: string;
  visualLanguage: VisualLanguageKind;
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'fire-safety-equipment',
    code: 'DIV-01',
    path: '/fire-safety-equipment/',
    navLabel: 'Fire Safety Equipment',
    title: 'Fire Safety Equipment',
    eyebrow: 'Hardware Supply & Installation',
    shortSummary:
      'Certified portable extinguishers, smoke and heat detectors, hose reels, landing valves, and emergency signage supplied and mounted to code.',
    heroSummary:
      'First-response fire safety hardware selected for occupancy hazard class, mounted with unobstructed clearance, and commissioned for immediate accessibility.',
    editorialTitle: 'Equipment Engineered for Immediate Response',
    editorialLead:
      'Every commercial lobby, residential corridor, electrical room, and factory floor requires calibrated first-line protection. We supply, mount, and inspect compliant fire safety hardware matched to Class A, B, C, electrical, and clean-agent hazards.',
    image: extinguisherWallImg,
    imageAlt:
      'Two red fire extinguishers mounted beside fire safety and hazardous gas warning signage against a perforated steel wall.',
    secondaryImage: extinguisherTrolleyImg,
    secondaryImageAlt:
      'Red fire extinguishers staged on a service cart prior to scheduled placement and pressure inspection.',
    visualLanguage: 'extinguisher',
    highlights: [
      {
        title: 'Hazard-Matched Supply',
        description:
          'ABC dry powder, CO2, foam, water-type, and clean-agent extinguishers alongside hose reels, cabinets, and detection devices.',
      },
      {
        title: 'Compliant Placement & Signage',
        description:
          'Strategic wall mounting at accessible travel distances with high-visibility photoluminescent signage and inspection tags.',
      },
    ],
    deliverablesHeading: 'Equipment Supply & Field Services',
    deliverablesLead:
      'Standardized hardware provisioning backed by installation verification and periodic compliance audits.',
    deliverables: [
      {
        code: '01',
        title: 'Portable & Wheeled Extinguishers',
        description:
          'Supply and wall/trolley installation of ABC, CO2, mechanical foam, and clean-agent cylinders sized to hazard load.',
      },
      {
        code: '02',
        title: 'Fire Detection & Alarm Hardware',
        description:
          'Optical smoke detectors, heat sensors, manual call points, hooters, and control panels for early stage warning.',
      },
      {
        code: '03',
        title: 'Hose Reels & Hydrant Accessories',
        description:
          'Swinging drum hose reels, RRL canvas hoses, branch pipes, gunmetal landing valves, and weather-resistant hose boxes.',
      },
      {
        code: '04',
        title: 'Clean Agent & Gas Suppression',
        description:
          'Cylinder bank assemblies and discharge manifolds tailored for server rooms, switchgear panels, and critical enclosures.',
      },
      {
        code: '05',
        title: 'Safety Signage & Escape Marking',
        description:
          'Clear directional exit indicators, extinguisher class placards, and emergency assembly signage across escape routes.',
      },
      {
        code: '06',
        title: 'Hardware Audit & Replacement',
        description:
          'Inspection of existing building hardware to identify expired gauges, corroded valves, or missing riser components.',
      },
    ],
    readinessTitle: 'Built for Audit Readiness and Daily Reliability',
    readinessSummary:
      'We pair certified hardware supply with exact mounting standards, documentation, and hands-on orientation for facility staff.',
    readinessPoints: [
      'Hazard-specific cylinder selection',
      'Standardized mounting height & clearance',
      'Pre-handover pressure & tag verification',
      'Integration with AMC inspection cycles',
    ],
    relatedIds: ['amc-of-fire-extinguisher', 'fire-fighting-system', 'liasoning'],
  },
  {
    id: 'fire-fighting-system',
    code: 'DIV-02',
    path: '/fire-fighting-system/',
    navLabel: 'Fire Fighting System',
    title: 'Fire Fighting System',
    eyebrow: 'Active Suppression & Detection',
    shortSummary:
      'Integrated design, installation, and maintenance of automatic sprinklers, hydrant lines, fire pumps, and alarm networks.',
    heroSummary:
      'End-to-end active fire protection systems combining detection, pressurized water delivery, and emergency response readiness.',
    editorialTitle: 'Comprehensive Installation & Active Protection',
    editorialLead:
      'Our fire fighting system engineering unifies hydraulic pump rooms, overhead sprinkler grids, wet risers, and fire alarm controls into one dependable network tailored to your building layout and statutory codes.',
    image: fireFightingPumpImg,
    imageAlt:
      'Red diesel fire pump, control panels, and overhead red suppression piping inside an industrial fire pump room.',
    secondaryImage: sprinklerHeadImg,
    secondaryImageAlt:
      'Close-up of an automatic glass-bulb ceiling fire sprinkler head mounted on red suppression piping.',
    visualLanguage: 'system',
    highlights: [
      {
        title: 'Comprehensive Installation & Maintenance',
        description:
          'Expert design, installation, and maintenance of fire suppression systems, including sprinklers, hydrants, and alarms, tailored to meet safety standards.',
      },
      {
        title: 'Inspection & Emergency Support',
        description:
          'Routine inspections, pressure testing, and responsive emergency support to preserve system reliability during critical situations.',
      },
    ],
    deliverablesHeading: 'Complete Fire Fighting Capabilities',
    deliverablesLead:
      'From hydraulic design and pump room setup to ongoing servicing, compliance checks, and occupant training.',
    deliverables: [
      {
        code: '01',
        title: 'System Design and Installation',
        description:
          'Tailored fire fighting solutions, including hydrants, sprinklers, and alarms, engineered for balanced pressure and coverage.',
      },
      {
        code: '02',
        title: 'Fire Alarm Systems',
        description:
          'Installation and servicing of conventional and addressable fire alarm panels for early smoke detection and swift alerting.',
      },
      {
        code: '03',
        title: 'Emergency Response Support',
        description:
          'Responsive 24/7 fault support to diagnose pump trips, valve leaks, or alarm trouble signals with minimal downtime.',
      },
      {
        code: '04',
        title: 'Maintenance and Repairs',
        description:
          'Scheduled preventive upkeep and prompt replacement of worn gaskets, pressure switches, valves, and sprinkler heads.',
      },
      {
        code: '05',
        title: 'Inspections and Compliance',
        description:
          'Routine operational checks verifying static pressure, jockey pump cut-in/out thresholds, and code readiness.',
      },
      {
        code: '06',
        title: 'Training and Consultation',
        description:
          'Practical fire safety drills and operator briefings so facility teams can respond decisively during emergencies.',
      },
    ],
    readinessTitle: 'All-in-One Fire Protection Engineering',
    readinessSummary:
      'We deliver complete fire fighting infrastructure—spanning installation, compliance certification, emergency planning, and continuous service.',
    readinessPoints: [
      'End-to-end installation services',
      'Compliance & statutory certification',
      'Emergency response planning',
      '24/7 support & repair readiness',
    ],
    relatedIds: ['fire-hydrant-system', 'erection-commissioning-of-fire', 'fire-safety-equipment'],
  },
  {
    id: 'amc-of-fire-extinguisher',
    code: 'DIV-03',
    path: '/amc-of-fire-extinguisher/',
    navLabel: 'AMC of Fire Extinguisher',
    title: 'AMC of Fire Extinguisher',
    eyebrow: 'Annual Maintenance Contracts',
    shortSummary:
      'Scheduled inspections, refilling and recharging, pressure testing, seal/hose replacement, and statutory certification.',
    heroSummary:
      'Reliable annual maintenance contracts keeping every extinguisher pressurized, unobstructed, tagged, and certified for immediate operation.',
    editorialTitle: 'Complete Fire Extinguisher Service & Lifecycle Care',
    editorialLead:
      'An unserviced extinguisher fails when seconds matter. Our technicians execute scheduled site inspections, controlled refilling, component replacements, and hydrostatic pressure testing so commercial, residential, and industrial facilities stay compliant year-round.',
    image: extinguisherTrolleyImg,
    imageAlt:
      'Red portable fire extinguishers organized on a service cart during scheduled AMC inspection and recharging.',
    secondaryImage: extinguisherWallImg,
    secondaryImageAlt:
      'Properly mounted and tagged fire extinguishers positioned against an industrial wall.',
    visualLanguage: 'extinguisher',
    highlights: [
      {
        title: 'Scheduled Preventive Checks',
        description:
          'Systematic cylinder weighing, pressure gauge verification, tamper seal inspection, and discharge path checks on fixed intervals.',
      },
      {
        title: 'Certified Refilling & Testing',
        description:
          'Controlled agent recharging and hydrostatic cylinder pressure testing backed by clear maintenance records for audits.',
      },
    ],
    deliverablesHeading: 'AMC Scope & Servicing Standards',
    deliverablesLead:
      'Six core maintenance disciplines that ensure every cylinder meets readiness and local fire code requirements.',
    deliverables: [
      {
        code: '01',
        title: 'Routine Inspections',
        description:
          'Regular scheduled checks ensuring extinguishers remain unobstructed, pressurized in the green zone, and sealed properly.',
      },
      {
        code: '02',
        title: 'Refilling and Recharging',
        description:
          'Prompt refilling after discharge or pressure drop using quality dry powder, CO2, foam, or clean-agent media.',
      },
      {
        code: '03',
        title: 'Emergency Support',
        description:
          'On-demand callouts for urgent cylinder replacements, accidental discharges, or audit punch-list rectification.',
      },
      {
        code: '04',
        title: 'Component Replacement',
        description:
          'Replacing worn or expired O-rings, safety pins, tamper seals, discharge hoses, horns, and pressure gauges.',
      },
      {
        code: '05',
        title: 'Compliance and Certification',
        description:
          'Service tagging, register updates, and inspection certificates required for statutory renewals and insurance audits.',
      },
      {
        code: '06',
        title: 'Pressure Testing',
        description:
          'Hydrostatic pressure testing at required intervals to verify cylinder shell integrity and safe operating margin.',
      },
    ],
    readinessTitle: 'Professional Fire Extinguisher Installation Standards',
    readinessSummary:
      'Proper placement is just as critical as cylinder pressure. Our team assesses travel distances, mounting heights, and visibility across every floor.',
    readinessPoints: [
      'Correct placement and unobstructed accessibility',
      'Full compliance with local safety regulations',
      'Secure wall-bracket mounting and labeling',
      'Occupant & security staff awareness briefings',
    ],
    relatedIds: ['fire-safety-equipment', 'liasoning', 'fire-fighting-system'],
  },
  {
    id: 'liasoning',
    code: 'DIV-04',
    path: '/liasoning/',
    navLabel: 'Liaisoning',
    title: 'Liaisoning',
    eyebrow: 'Fire NOC & Authority Clearances',
    shortSummary:
      'End-to-end assistance for Provisional and Final Fire NOCs, building plan approvals, compliance audits, and certificate renewals.',
    heroSummary:
      'Navigating municipal fire department approvals, technical drawings, site inspections, and timely certificate renewals without avoidable delays.',
    editorialTitle: 'Expert Liaisoning for Fire Safety Compliance',
    editorialLead:
      'Securing building occupancy or renewing annual fire safety certificates requires accurate drawings, compliant on-site installations, and coordinated authority inspections. We manage technical documentation and authority follow-through from initial plan scrutiny to final clearance.',
    image: alarmPanelLiaisoningImg,
    imageAlt:
      'Fire safety engineer inspecting and verifying a red addressable fire alarm control panel prior to compliance clearance.',
    secondaryImage: wetRiserImg,
    secondaryImageAlt:
      'Compliant wet riser control valves and pump room panel installed to statutory engineering specifications.',
    visualLanguage: 'compliance',
    highlights: [
      {
        title: 'Fire Safety Approvals and Compliance',
        description:
          'Assistance in obtaining provisional and final clearances from fire departments and regulatory authorities for new and existing structures.',
      },
      {
        title: 'Regulatory Documentation and Renewals',
        description:
          'Managing technical dossiers, system test certificates, and periodic renewals in adherence to local fire safety statutes.',
      },
    ],
    deliverablesHeading: 'Regulatory & Liaisoning Deliverables',
    deliverablesLead:
      'Structured documentation, pre-inspection audits, and coordinated representation with municipal fire authorities.',
    deliverables: [
      {
        code: '01',
        title: 'Fire NOC Approvals',
        description:
          'End-to-end support in obtaining Fire No Objection Certificates (NOCs) for new developments and existing commercial or residential buildings.',
      },
      {
        code: '02',
        title: 'Fire System Compliance Audits',
        description:
          'Pre-inspection technical audits verifying pumps, hydrants, extinguishers, and alarms satisfy statutory norms before authority visits.',
      },
      {
        code: '03',
        title: 'Certificate Renewals',
        description:
          'Timely preparation and submission of periodic fire safety renewal filings to avoid compliance lapses or penalties.',
      },
      {
        code: '04',
        title: 'Documentation Preparation',
        description:
          'Compiling accurate layout drawings, system specifications, hydrostatic test records, and maintenance logs required by authorities.',
      },
      {
        code: '05',
        title: 'Building Plan Approvals',
        description:
          'Coordinating fire protection schematics during architectural sanctioning for new construction or structural renovations.',
      },
      {
        code: '06',
        title: 'Authority Liaisoning',
        description:
          'Acting as a dedicated technical coordinator between project teams and fire officials through scrutiny, site demos, and clearance.',
      },
    ],
    readinessTitle: 'Simplifying Fire Safety Compliance for Builders & Facility Teams',
    readinessSummary:
      'Our liaisoning workflow removes administrative bottlenecks by aligning field engineering with exact authority checklist requirements.',
    readinessPoints: [
      'Practical guidance on code requirements',
      'Audit-ready technical compliance',
      'Predictable, timely approval tracking',
      'End-to-end inspection coordination',
    ],
    relatedIds: ['erection-commissioning-of-fire', 'fire-fighting-system', 'amc-of-fire-extinguisher'],
  },
  {
    id: 'fire-hydrant-system',
    code: 'DIV-05',
    path: '/fire-hydrant-system/',
    navLabel: 'Fire Hydrant System',
    title: 'Fire Hydrant System',
    eyebrow: 'High-Pressure Water Networks',
    shortSummary:
      'Custom design, yard & riser installation, hydrostatic pressure testing, modernization, and emergency repair of hydrant networks.',
    heroSummary:
      'Dependable high-pressure external yard hydrants, wet risers, landing valves, and pump headers built to sustain critical fire flow.',
    editorialTitle: 'Complete Fire Hydrant Engineering & Maintenance',
    editorialLead:
      'Large commercial campuses, high-rise towers, hospitals, and industrial warehouses depend on uninterrupted hydrant water supply. We design, fabricate, test, and maintain hydrant rings and risers built for dependable head pressure under load.',
    image: hydrantManifoldImg,
    imageAlt:
      'Red fire hydrant zone manifold with wheel isolation valves, pressure gauges, and numbered zone risers.',
    secondaryImage: pillarHydrantImg,
    secondaryImageAlt:
      'Red outdoor fire hydrant pillar assembly installed for immediate fire brigade and yard hose connection.',
    visualLanguage: 'hydrant',
    highlights: [
      {
        title: 'Installation and Commissioning',
        description:
          'Complete fabrication and installation of MS/GI hydrant headers, yard standposts, landing valves, pumps, and control panels.',
      },
      {
        title: 'Inspection and Maintenance',
        description:
          'Scheduled valve exercising, gland packing checks, pressure gauge calibration, and flushing to guarantee emergency readiness.',
      },
    ],
    deliverablesHeading: 'Essential Fire Hydrant Services',
    deliverablesLead:
      'Complete lifecycle capability from hydraulic engineering and commissioning to pressure testing and urgent fault repair.',
    deliverables: [
      {
        code: '01',
        title: 'Design and Planning',
        description:
          'Hydraulic layout planning tailored to building height, yard perimeter, storage tank capacity, and code pressure norms.',
      },
      {
        code: '02',
        title: 'Installation and Commissioning',
        description:
          'Complete piping network erection, landing valves, hose cabinets, booster pumps, and automated pressure switch commissioning.',
      },
      {
        code: '03',
        title: 'Hydrostatic Pressure Testing',
        description:
          'High-pressure hydrostatic testing across underground and above-ground lines to detect joint leaks or weak sections early.',
      },
      {
        code: '04',
        title: 'Inspection and Maintenance',
        description:
          'Periodic servicing of hydrant valves, RRL hoses, nozzles, NRVs, and butterfly valves to ensure smooth operation.',
      },
      {
        code: '05',
        title: 'Upgrades and Modernization',
        description:
          'Retrofitting aging hydrant mains, corroded risers, and manual pump controls to meet current regulatory standards.',
      },
      {
        code: '06',
        title: 'Emergency Repairs',
        description:
          'Rapid response to line leaks, valve failures, or pump pressure drops so fire mains remain charged without extended outage.',
      },
    ],
    readinessTitle: 'Engineered for Sustained Line Pressure',
    readinessSummary:
      'Every hydrant installation undergoes strict joint inspection, pressure verification, and operational demonstration prior to handover.',
    readinessPoints: [
      'Site-specific hydraulic design',
      'Code-compliant piping & valve erection',
      'Scheduled pressure & valve inspections',
      'Rapid emergency fault response',
    ],
    relatedIds: ['erection-commissioning-of-fire', 'fire-fighting-system', 'liasoning'],
  },
  {
    id: 'erection-commissioning-of-fire',
    code: 'DIV-06',
    path: '/erection-commissioning-of-fire/',
    navLabel: 'Erection & Commissioning',
    title: 'Erection and Commissioning',
    eyebrow: 'Turnkey Project Execution',
    shortSummary:
      'Full-scale mechanical erection, pump room setup, detection integration, system calibration, testing, and team handover.',
    heroSummary:
      'Structured on-site execution transforming fire protection blueprints into tested, calibrated, and handover-ready life safety systems.',
    editorialTitle: 'Seamless Fire System Installation & Commissioning',
    editorialLead:
      'From bare-shell construction sites to occupied commercial upgrades, our project engineers manage pipework erection, pump alignment, alarm loop wiring, pressure calibration, and formal handover training with builders and MEP consultants.',
    image: wetRiserImg,
    imageAlt:
      'Installed red wet riser manifold, pressure gauges, control cabinet, and pump room piping assembly.',
    secondaryImage: pumpRoomImg,
    secondaryImageAlt:
      'Multi-pump fire protection room featuring electric and jockey pumps connected to red suction and delivery headers.',
    visualLanguage: 'commissioning',
    highlights: [
      {
        title: 'System Installation and Setup',
        description:
          'Disciplined mechanical and electrical installation of suppression piping, pump skids, hydrant risers, and alarm devices.',
      },
      {
        title: 'System Testing and Activation',
        description:
          'Comprehensive hydrostatic tests, pump auto-start sequencing, alarm cause-and-effect checks, and live flow activation.',
      },
    ],
    deliverablesHeading: 'Erection & Commissioning Scope',
    deliverablesLead:
      'Six coordinated execution stages taking projects from blueprint layout to verified handover.',
    deliverables: [
      {
        code: '01',
        title: 'Fire Safety System Design and Planning',
        description:
          'Coordinating riser shafts, pump house footprints, and sprinkler routing with structural and MEP site teams.',
      },
      {
        code: '02',
        title: 'Installation of Fire Suppression Systems',
        description:
          'Erection of sprinkler networks, wet risers, clean-agent banks, and portable safety points for seamless coverage.',
      },
      {
        code: '03',
        title: 'Commissioning and System Calibration',
        description:
          'Precision pressure switch tuning, jockey/main/diesel pump sequencing, and flow meter verification to design specs.',
      },
      {
        code: '04',
        title: 'Hydrant and Water Supply System Setup',
        description:
          'Connecting underground fire tanks, suction manifolds, courtyard hydrants, and rooftop booster systems.',
      },
      {
        code: '05',
        title: 'Integration of Fire Detection and Alarm Systems',
        description:
          'Wiring and programming smoke detectors, heat sensors, hooters, and control panels for reliable zone annunciation.',
      },
      {
        code: '06',
        title: 'System Handover and Training',
        description:
          'Delivering as-built documentation, test reports, and practical training for building engineers and security staff.',
      },
    ],
    readinessTitle: 'Accountable From First Pipe to Final Sign-Off',
    readinessSummary:
      'We coordinate closely with civil contractors, developers, and fire officials so commissioning milestones align with occupancy targets.',
    readinessPoints: [
      'Compliance with statutory safety norms',
      'Site-tailored engineering execution',
      'Post-handover AMC & service continuity',
      'Practical operator guidance & training',
    ],
    relatedIds: ['fire-hydrant-system', 'liasoning', 'fire-fighting-system'],
  },
];

export const CORE_SYSTEMS: CoreSystemItem[] = [
  {
    number: '01',
    name: 'Fire Extinguisher System',
    description:
      'First-line protection tailored for offices, residences, and industrial plants—covering hazard-matched supply, code-compliant mounting, refilling, and scheduled AMC maintenance.',
    image: extinguisherWallImg,
    imageAlt:
      'Red portable fire extinguishers staged along an industrial metal wall.',
    relatedServicePath: '/amc-of-fire-extinguisher/',
    relatedServiceLabel: 'View Extinguisher AMC',
    visualLanguage: 'extinguisher',
  },
  {
    number: '02',
    name: 'Smoke Detector System',
    description:
      'Round-the-clock early smoke and heat detection integrated into conventional or addressable alarm panels to provide critical evacuation warning.',
    image: smokeDetectorImg,
    imageAlt:
      'Technician installing a ceiling-mounted optical smoke detector.',
    relatedServicePath: '/fire-safety-equipment/',
    relatedServiceLabel: 'View Safety Equipment',
    visualLanguage: 'system',
  },
  {
    number: '03',
    name: 'Wet Riser System',
    description:
      'Pressurized vertical standpipes and landing valves engineered for multi-storey and high-rise buildings, delivering rapid water access at every floor.',
    image: wetRiserImg,
    imageAlt:
      'Red wet riser piping assembly with alarm valve stations and control cabinet.',
    relatedServicePath: '/erection-commissioning-of-fire/',
    relatedServiceLabel: 'View Erection & Commissioning',
    visualLanguage: 'hydrant',
  },
  {
    number: '04',
    name: 'Fire Sprinkler System',
    description:
      'Heat-activated automatic sprinkler grids designed for immediate fire suppression and containment across basements, offices, and storage bays.',
    image: sprinklerHeadImg,
    imageAlt:
      'Glass-bulb ceiling fire sprinkler head connected to red fire suppression pipe.',
    relatedServicePath: '/fire-fighting-system/',
    relatedServiceLabel: 'View Fire Fighting Systems',
    visualLanguage: 'system',
  },
  {
    number: '05',
    name: 'Fire Hydrant System',
    description:
      'Internal and external hydrant loops, standposts, and hose stations engineered for high-volume manual firefighting in large complexes and industrial yards.',
    image: hydrantManifoldImg,
    imageAlt:
      'Red fire hydrant zone manifold with isolation handwheels and gauges.',
    relatedServicePath: '/fire-hydrant-system/',
    relatedServiceLabel: 'View Hydrant Systems',
    visualLanguage: 'hydrant',
  },
  {
    number: '06',
    name: 'Fire Pumps Room',
    description:
      'Main electrical, standby diesel, and jockey pump skids paired with automated control panels to maintain pressurized flow under emergency demand.',
    image: pumpRoomImg,
    imageAlt:
      'Installed fire pump room with three electric pumps and red suction manifold.',
    relatedServicePath: '/erection-commissioning-of-fire/',
    relatedServiceLabel: 'View Pump Commissioning',
    visualLanguage: 'commissioning',
  },
];

export const GAS_SUPPRESSION_IMAGE = {
  src: gasSuppressionImg,
  alt: 'Bank of red fire gas suppression cylinders with manifold release mechanisms.',
};

export function getServiceById(id: string): ServiceDivision | undefined {
  return SERVICE_DIVISIONS.find((service) => service.id === id);
}

