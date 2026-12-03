import { PROJECTS } from "./portfolio";
import type { Project, Trait } from "./portfolio";

export type { Trait };

export type EntryLink = { label: string; url: string };

export type Entry = {
  id: string;
  /** Drives the meta-column label: Employer / Organization / Project. */
  kind: "job" | "volunteer" | "project";
  org: string;
  role: string;
  location?: string;
  period: string;
  /** Meta-column focus tags, same role as a Project's tech/aiStack chips. */
  tags: string[];
  tagline: string;
  bullets: string[];
  links?: EntryLink[];
};

export type TabId = "home" | "logistics" | "software" | "it" | "cybersecurity" | "maintenance";

export type Domain = {
  id: Exclude<TabId, "home" | "software">;
  /** Short label for the tab selector. */
  navLabel: string;
  heroStatus: string;
  heroTitle: string;
  heroLede: string;
  certifications?: string[];
  workHeading: string;
  workLabel: string;
  entries: Entry[];
  traits: Trait[];
  contactHeadline: string;
};

const aiAdvocate = PROJECTS.find((p) => p.id === "ai-advocate");
const squadLogic = PROJECTS.find((p) => p.id === "squadlogic");
const formWaypoint = PROJECTS.find((p) => p.id === "formwaypoint");

/** Source/Live links for a project row reused as a domain entry, in the order the row shows them. */
function projectLinks(project: Project | undefined): EntryLink[] | undefined {
  if (!project) return undefined;
  return [
    ...(project.githubUrl ? [{ label: "Source", url: project.githubUrl }] : []),
    ...(project.liveUrl ? [{ label: "Live site", url: project.liveUrl }] : []),
  ];
}

// Each of these jobs appears in two different domains' entries (once framed
// for that domain's focus) — a single shared constant means a date fix only
// has to happen once instead of drifting between the two copies.
const OMRON_PERIOD = "May 2025 – Present";
const REDWOOD_PERIOD = "Feb 2017 – Mar 2025";
const REDWOOD_TENURE = "Eight years";
const REDWOOD_YEARS_RANGE = "2017 – 2025";

const cybersecurityEntries: Entry[] = [
  {
    id: "cyber-ai-advocate",
    kind: "project",
    org: "AI Advocate",
    role: "Developer",
    period: "Jun 2025 – Present",
    tags: ["Supabase", "PostgreSQL", "Legislation tracking"],
    tagline:
      "A personal software project for following California legislation.",
    bullets: [
      "AI Advocate uses Supabase PostgreSQL for application data.",
    ],
    links: projectLinks(aiAdvocate),
  },
  {
    id: "cyber-squadlogic",
    kind: "project",
    org: "SquadLogic",
    role: "Developer",
    period: "2026",
    tags: ["Supabase", "PostgreSQL"],
    tagline: "PostgreSQL in a personal sports-scheduling project.",
    bullets: [
      "SquadLogic uses Supabase PostgreSQL for application data.",
    ],
    links: projectLinks(squadLogic),
  },
  {
    id: "cyber-formwaypoint",
    kind: "project",
    org: "FormWaypoint",
    role: "Developer",
    period: "2025 – Present",
    tags: ["Export documentation", "Schedule B", "Document checks"],
    tagline:
      "Export-documentation software with checks for missing classification information.",
    bullets: [
      "Supports reviewing invoice and packing-list information before a carrier document is completed.",
    ],
    links: projectLinks(formWaypoint),
  },
  {
    id: "cyber-omron",
    kind: "job",
    org: "Omron Robotics & Safety Technologies",
    role: "Logistics, Shipping & Warehouse Specialist II",
    location: "Pleasanton, CA",
    period: OMRON_PERIOD,
    tags: ["Export controls", "Schedule B / HTSUS", "Controlled shipping forms"],
    tagline: "Trade compliance for outbound robotics shipments.",
    bullets: [
      "Research origin and ECCN/EAR99, determine license/NLR and SME requirements, and provide Section 232 semiconductor and Section 122 Chapter 99 determinations to customs brokers.",
      "Authored controlled commercial-invoice and shipping-authorization forms that capture line-level classification, origin and customs value.",
      "Authored a draft outbound-shipping work instruction and designed a Schedule B decision-register operating-model specification.",
    ],
  },
];

export const CYBERSECURITY: Domain = {
  id: "cybersecurity",
  navLabel: "Cybersecurity",
  heroStatus: "Open to full-time roles and project work",
  heroTitle: "Security-minded operator, translating risk into controls that hold.",
  heroLede:
      "My work on international shipments includes classification research, controlled customs forms and change-logged tariff corrections. Shipping and inventory adjustment are separated under J-SOX.",
  workHeading: "Security & risk work",
  workLabel: `${cybersecurityEntries.length} roles & projects`,
  entries: cybersecurityEntries,
  traits: [
    {
      title: "Controls over check-boxes",
      description:
        "Every requirement maps to an actual control and an audit trail, not a policy document nobody reads.",
    },
    {
      title: "Least privilege by default",
      description:
        "Access starts locked down. Every exception is documented, time-boxed, and reviewed.",
    },
    {
      title: "Root cause, then remediation",
      description:
        "Every incident gets triaged to its actual cause before I call it closed, not just patched at the symptom.",
    },
  ],
  contactHeadline: "Looking for someone who treats access control as a first-class citizen?",
};

const itEntries: Entry[] = [
  {
    id: "it-omron",
    kind: "job",
    org: "Omron Robotics & Safety Technologies",
    role: "Logistics, Shipping & Warehouse Specialist II",
    location: "Pleasanton, CA",
    period: OMRON_PERIOD,
    tags: ["JD Edwards", "RFgen", "Excel", "Label printing"],
    tagline: "Review customs-document output and troubleshoot outbound shipping exceptions.",
    bullets: [
      "Authored JD Edwards enhancement requirements for invoice pricing, packing-list weights and customs value on no-charge orders. Found defects during pre-production output review.",
      "Triage RFgen, label-printing and ship-confirm exceptions. Maintained manual-label continuity during a print-service outage.",
    ],
  },
  {
    id: "it-redwood",
    kind: "job",
    org: "Redwood Chapel Community Church",
    role: "Custodian / Facilities Technician (Systems Focus)",
    location: "Castro Valley, CA",
    period: REDWOOD_PERIOD,
    tags: ["Hikvision CCTV", "Baofeng Radios", "Physical Security"],
    tagline: "Ran the surveillance and communications systems across two multi-use campuses.",
    bullets: [
      "Configured and maintained campus surveillance (Hikvision) and communication systems (Baofeng) across two multi-use campuses.",
      "Standardized detailed maintenance checklists and built inventory trackers, ensuring operational readiness at both campuses.",
    ],
  },
];

export const IT: Domain = {
  id: "it",
  navLabel: "IT",
  heroStatus: "Open to full-time roles and project work",
  heroTitle: "Systems-minded operator who automates the boring parts and documents everything.",
  heroLede:
      "I work with JD Edwards item data, RFgen and shipping labels on the warehouse floor. I review document changes before release and help maintain outbound operations when systems are unavailable.",
  workHeading: "Systems & support work",
  workLabel: `${itEntries.length} roles`,
  entries: itEntries,
  traits: [
    {
      title: "Automate the repeatable, document the rest",
      description: "If I do it twice, it becomes a script. If I do it once, it becomes an SOP.",
    },
    {
      title: "Fix it so it doesn't come back",
      description: "Root-cause troubleshooting over band-aids, even under ticket-queue pressure.",
    },
    {
      title: "Plan for the next person",
      description:
        "Naming conventions, checklists, and asset trackers exist so whoever inherits the system isn't guessing.",
    },
  ],
  contactHeadline: "Need someone who troubleshoots systems end-to-end and documents the fix?",
};

const logisticsEntries: Entry[] = [
  {
    id: "logistics-formwaypoint",
    kind: "project",
    org: "FormWaypoint",
    role: "Developer",
    period: "2025 – Present",
    tags: ["Schedule B", "SLI Preparation", "Census AES Concordance", "Item Master"],
    tagline:
      "Export-documentation software for preparing a carrier Shipper’s Letter of Instruction.",
    bullets: [
      "Checks document totals and Schedule B classifications before preparing output for review.",
      "Prepares carrier forms or keying sheets from invoice and packing-list information.",
    ],
    links: projectLinks(formWaypoint),
  },
  {
    id: "logistics-omron",
    kind: "job",
    org: "Omron Robotics & Safety Technologies",
    role: "Logistics, Shipping & Warehouse Specialist II",
    location: "Pleasanton, CA",
    period: OMRON_PERIOD,
    tags: ["Global Shipping", "HTSUS / Schedule B", "JD Edwards ERP", "Change Control"],
    tagline: "Trade compliance and outbound shipping across approximately 66,000 classifiable ERP items.",
    bullets: [
      "Completed mass uploads that added 21,443 descriptions, standardized 5,529 tariff-code formats and applied 217 documented corrections.",
      "Separately researched and reclassified 1,090 parts. Measured weights were recorded for 737 of those parts in change-logged Excel tools.",
      "Authored controlled commercial-invoice and shipping-authorization forms. Determine Schedule B for U.S. exports and HTSUS for U.S. imports, and research ECCN/EAR99.",
      "File EEI to AES through FedEx, select Incoterms, and process international repair, return, loan, no-charge and lithium-battery shipments.",
      "Authored JD Edwards customs-document requirements and reviewed output before production release. Authored a draft outbound-shipping work instruction and designed a Schedule B decision-register operating-model specification.",
    ],
  },
  {
    id: "logistics-cvsc",
    kind: "volunteer",
    org: "Castro Valley Soccer Club",
    role: "Recreational Program Director, Scheduling (Board Member)",
    period: "Jan 2025 – Present",
    tags: ["Scheduling", "Contingency Planning", "Process Standardization"],
    tagline: "Conflict-free season schedules for ~144 teams and ~1,400 players within tight field windows.",
    bullets: [
      "Build conflict-free season schedules with contingency plans for field closures and weather.",
      "Every season started on time, with zero field double-bookings and zero conflicts for sole coaches of multiple teams.",
    ],
  },
];

export const LOGISTICS: Domain = {
  id: "logistics",
  navLabel: "Logistics",
  heroStatus: "Open to full-time roles and project work",
  heroTitle: "Logistics operator who turns warehouse chaos into auditable process.",
  heroLede:
      "I prepare international shipping documents, research export and import classifications, and maintain ERP item data. The work ranges from controlled forms to change-logged corrections and carrier coordination.",
  certifications: ["Dangerous Goods: Lithium Cells & Batteries — Labelmaster Services"],
  workHeading: "Logistics & operations work",
  workLabel: `${logisticsEntries.length} roles & projects`,
  entries: logisticsEntries,
  traits: [
    {
      title: "Compliance is a process, not a scramble",
      description:
        "Classifications get validated and logged before the shipment moves, not after it's held at the border.",
    },
    {
      title: "Change control over tribal memory",
      description:
      "Change-logged Excel lookup and update tools keep classification corrections and measured weights traceable.",
    },
    {
      title: "Month-end billing automation",
      description:
        "At Xpress Global Systems, an AS/400 month-end billing process went from two people spending 16 person-hours to one five-hour review.",
    },
  ],
  contactHeadline: "Need someone who turns messy shipping data into a clean, auditable process?",
};

const maintenanceEntries: Entry[] = [
  {
    id: "maintenance-redwood",
    kind: "job",
    org: "Redwood Chapel Community Church",
    role: "Custodian / Facilities Technician",
    location: "Castro Valley, CA",
    period: REDWOOD_PERIOD,
    tags: ["Electrical", "Plumbing", "Security Hardware", "Preventive Maintenance"],
    tagline: "Hands-on repairs and security systems across two multi-use campuses.",
    bullets: [
      "Executed hands-on repairs for building infrastructure: electrical fixtures (switches, outlets, 120V/240V lighting) and plumbing components.",
      "Configured and maintained campus surveillance (Hikvision CCTV) and communication systems (Baofeng radios), and coordinated vendors for hazardous-waste removal and elevator maintenance.",
      "Standardized daily/weekly preventive-maintenance checklists and built an inventory tracker covering both campuses, reducing reactive fixes and stockouts.",
      "Triaged work requests with clear priorities and SLAs across two campuses.",
    ],
  },
];

export const MAINTENANCE: Domain = {
  id: "maintenance",
  navLabel: "Building Maintenance",
  heroStatus: "Open to full-time roles and project work",
  heroTitle: "Facilities technician who keeps buildings, security systems, and the paperwork honest.",
  heroLede:
    `${REDWOOD_TENURE} maintaining two multi-use campuses: electrical fixtures, plumbing, security hardware, and the preventive-maintenance schedules that keep a small fix from becoming an emergency work order.`,
  workHeading: "Facilities & maintenance work",
  workLabel: `${maintenanceEntries.length} role${maintenanceEntries.length === 1 ? "" : "s"} · ${REDWOOD_YEARS_RANGE}`,
  entries: maintenanceEntries,
  traits: [
    {
      title: "Preventive over reactive",
      description:
        "Standardized PM checklists catch the small failure before it becomes an emergency work order.",
    },
    {
      title: "Safety-first on live systems",
      description:
        "Electrical, plumbing, and security hardware get the same access-control mindset as any production system.",
    },
    {
      title: "The building doesn't know it's after hours",
      description:
        "Vendor coordination, inventory tracking, and triage happen on whatever schedule keeps the campus safe and running.",
    },
  ],
  contactHeadline: "Need someone who keeps the building running and the maintenance log honest?",
};

// Ordered the way the tab bar orders them: strongest, longest-running domain
// first, with Building Maintenance last as the one least like the others.
export const DOMAINS: Domain[] = [LOGISTICS, IT, CYBERSECURITY, MAINTENANCE];

export type HubCard = {
  tabId: TabId;
  teaser: string;
  blurb: string;
  focus: string;
};

export const HUB_CARDS: HubCard[] = [
  {
    tabId: "logistics",
    teaser: "Export and import classification for a global robotics supply chain.",
    blurb:
      "My logistics work spans controlled shipping documents, ERP item-data remediation, export filing and international freight.",
    focus: "Global shipping · trade compliance · export documentation",
  },
  {
    tabId: "software",
    teaser: "Production software built by directing AI agents through constraints defined up front.",
    blurb:
      `${PROJECTS.length} projects (deployed production tools, an offline export-compliance tool, a playable strategy-game prototype, and the template they are built under): architecture and test suites first, AI agents executing against them, human review before merge.`,
    focus: "React · TypeScript · Supabase · AI-directed delivery",
  },
  {
    tabId: "it",
    teaser: "Shipping systems, from ERP data to printers on the warehouse floor.",
    blurb:
      "JD Edwards item-data remediation, RFgen and label-workflow triage, and pre-production review of shipping-document enhancements.",
    focus: "ERP item data · troubleshooting · document controls",
  },
  {
    tabId: "cybersecurity",
    teaser: "Trade compliance and governance in outbound operations.",
    blurb:
      "Controlled customs forms, change-logged tariff corrections and separation of duties in international shipping.",
    focus: "Export controls · classification · governance",
  },
  {
    tabId: "maintenance",
    teaser: "Electrical, plumbing, and security hardware, with a preventive-maintenance mindset.",
    blurb:
      `${REDWOOD_TENURE} of hands-on facility repairs and surveillance/comms systems management across two multi-use campuses.`,
    focus: "Electrical · plumbing · security hardware",
  },
];

export const HOME = {
  navLabel: "Home",
  heroStatus: "Open to full-time roles and project work",
  heroTitle:
    "Operations, trade compliance and the systems behind international shipping.",
  heroLede:
    "I've moved between warehouse floors, ERP terminals, security consoles, and AI-directed software delivery, always the person who turns a mess into a documented, auditable process. Pick a focus below, or read the whole story across every tab.",
  workHeading: "Explore my work",
  workLabel: `${HUB_CARDS.length} focus area${HUB_CARDS.length === 1 ? "" : "s"}`,
  traits: [
    {
      title: "Documented, not tribal knowledge",
      description:
        "SOPs, checklists, and schemas exist before I call anything done, so the next person isn't guessing.",
    },
    {
      title: "Root cause over quick fix",
      description:
        "Customs hold, security policy, or a leaking faucet: I trace back to why it happened before I close it out.",
    },
    {
      title: "Comfortable at both ends of the stack",
      description:
        "Physical plant to cloud infrastructure: I move between them without needing a translator.",
    },
  ] satisfies Trait[],
  contactHeadline: "Not sure which hat fits the role you're hiring for?",
};

export type TabMeta = { id: TabId; navLabel: string };

// Tab order is deliberate: the domains with the deepest and most current
// experience lead, and Building Maintenance sits last as the one furthest from
// the rest of the work rather than the least of it.
export const TABS: TabMeta[] = [
  { id: "home", navLabel: HOME.navLabel },
  { id: "logistics", navLabel: LOGISTICS.navLabel },
  { id: "software", navLabel: "Software Engineering" },
  { id: "it", navLabel: IT.navLabel },
  { id: "cybersecurity", navLabel: CYBERSECURITY.navLabel },
  { id: "maintenance", navLabel: MAINTENANCE.navLabel },
];

export const TAB_IDS: TabId[] = TABS.map((t) => t.id);

export function getDomain(id: TabId): Domain | undefined {
  return DOMAINS.find((d) => d.id === id);
}

export function getTabLabel(id: TabId): string {
  return TABS.find((t) => t.id === id)?.navLabel ?? id;
}
