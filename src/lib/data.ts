export type HvacService = {
  slug: "ac-installation" | "heating-repair" | "hvac-maintenance" | "emergency-services";
  code: string;
  title: string;
  shortTitle: string;
  accent: "amber" | "blue";
  summary: string;
  heroCopy: string;
  symptoms: string[];
  included: string[];
  equipmentNote: string;
  faqs: { q: string; a: string }[];
};

export const hvacServices: HvacService[] = [
  {
    slug: "ac-installation",
    code: "SVC-01",
    title: "AC & Heat Pump Installation",
    shortTitle: "AC Installation",
    accent: "blue",
    summary:
      "Right-sized central cooling and high-efficiency heat pump systems engineered around your building's actual load.",
    heroCopy:
      "Oversized units short-cycle and waste energy. Every installation proposal starts with room-by-room load calculations, duct static checks, and clear equipment comparisons.",
    symptoms: [
      "Existing unit is 12+ years old or needs recurring refrigerant recharges",
      "Uneven temperatures between upper and lower floors",
      "Rising summer utility bills without changes in usage",
      "System struggles to dehumidify or runs continuously on peak days",
    ],
    included: [
      "Manual J-style load assessment & airflow review",
      "Two-tier equipment option sheet (Standard vs. Variable-Speed)",
      "Safe recovery & haul-away of retired equipment",
      "Thermostat commissioning, static pressure log & walkthrough",
    ],
    equipmentNote:
      "Supports split systems, ducted heat pumps, and ductless mini-split zones. Final brand/model availability depends on local distributor stock.",
    faqs: [
      {
        q: "How long does a standard central AC replacement take?",
        a: "Most like-for-like residential replacements are completed in a single workday once equipment is staged and duct transitions are confirmed.",
      },
      {
        q: "Do you offer an instant online installation price?",
        a: "No binding quote is issued blindly online. A site assessment verifies ductwork condition, electrical capacity, and condensate routing before final pricing.",
      },
    ],
  },
  {
    slug: "heating-repair",
    code: "SVC-02",
    title: "Furnace & Heating Repair",
    shortTitle: "Heating Repair",
    accent: "amber",
    summary:
      "Systematic fault diagnosis and durable repairs for gas furnaces, electric air handlers, and cold-climate heat pumps.",
    heroCopy:
      "We isolate root causes—ignition sequences, blower motors, airflow restrictions, and control boards—instead of swapping parts by guesswork.",
    symptoms: [
      "No heat, weak airflow, or cool air blowing during a heat call",
      "Short cycling, clicking ignition, or frequent breaker trips",
      "Unusual metallic grinding, rattling, or whistling ductwork",
      "Thermostat unresponsive or drifting off setpoint",
    ],
    included: [
      "Full electrical, combustion/safety, and airflow diagnostic check",
      "Written fault summary before repair work begins",
      "OEM-compatible replacement components where available",
      "Post-repair temperature rise & cycle verification",
    ],
    equipmentNote:
      "If you smell gas or trigger a carbon monoxide detector, evacuate immediately and contact your local emergency services or utility provider first.",
    faqs: [
      {
        q: "Should I repair or replace an older furnace?",
        a: "We compare repair cost, safety inspection status, heat exchanger condition, and equipment age so you can decide without pressure.",
      },
      {
        q: "Can I prepare anything before a heating visit?",
        a: "Share your thermostat display code, equipment brand/model plate photo, and when the issue started in the request brief.",
      },
    ],
  },
  {
    slug: "hvac-maintenance",
    code: "SVC-03",
    title: "Preventive HVAC Maintenance",
    shortTitle: "HVAC Maintenance",
    accent: "blue",
    summary:
      "Scheduled spring cooling and autumn heating tune-ups designed to keep equipment efficient and reduce surprise breakdowns.",
    heroCopy:
      "Seasonal inspections catch failing capacitors, clogged condensate drains, and drifting refrigerant pressures well before peak-weather load.",
    symptoms: [
      "System hasn't been professionally inspected in over 12 months",
      "Noticeable dust buildup around supply registers",
      "Higher seasonal energy bills or noisy outdoor condenser",
      "Light-commercial rooftop units requiring documented service logs",
    ],
    included: [
      "Condenser & evaporator coil inspection and light cleaning",
      "Electrical terminal tightening & capacitor reading log",
      "Filter replacement guidance & condensate drain flush",
      "Written system condition snapshot after every visit",
    ],
    equipmentNote:
      "Available as a one-time seasonal tune-up or structured semi-annual service agreement for homes and small offices.",
    faqs: [
      {
        q: "How often should filters be replaced between visits?",
        a: "Standard 1-inch pleated filters typically need attention every 30–90 days depending on occupancy, pets, and local air quality.",
      },
      {
        q: "Are maintenance plan prices fixed?",
        a: "All plans shown in this concept are illustrative tiers. Actual rates depend on system count, accessibility, and commercial vs. residential scope.",
      },
    ],
  },
  {
    slug: "emergency-services",
    code: "SVC-04",
    title: "Urgent & After-Hours Dispatch",
    shortTitle: "Emergency Service",
    accent: "amber",
    summary:
      "Priority triage for sudden cooling loss, no-heat conditions, and critical commercial comfort interruptions.",
    heroCopy:
      "When equipment fails during extreme weather, you need clear triage steps and a direct request path—without misleading live countdown widgets.",
    symptoms: [
      "Complete loss of heat during freezing temperatures",
      "No cooling for vulnerable occupants or heat-sensitive spaces",
      "Active water leak around indoor air handler or drain pan",
      "Burning electrical odor or tripped disconnect switch",
    ],
    included: [
      "Direct phone triage placeholder & structured urgent intake form",
      "Safe shutdown guidance while awaiting dispatch confirmation",
      "Stabilization repair options to restore operation safely",
      "Follow-up assessment if major replacement is recommended",
    ],
    equipmentNote:
      "Concept notice: no live 24/7 dispatch crew is connected to this demonstration website. For real emergencies, contact a local licensed contractor.",
    faqs: [
      {
        q: "What should I check before calling for urgent no-heat?",
        a: "Verify thermostat batteries/mode, confirm the furnace switch and breaker are on, and check if a heavily clogged filter caused a limit trip.",
      },
      {
        q: "Does submitting the online form guarantee same-day arrival?",
        a: "No. Urgent scheduling requires direct confirmation from a dispatcher. This demo form stores zero requests.",
      },
    ],
  },
];

export const getServiceBySlug = (slug: string) =>
  hvacServices.find((service) => service.slug === slug);

export type ServiceArea = {
  id: string;
  region: string;
  zones: string;
  focus: "Residential" | "Light Commercial" | "Both";
  responseNote: string;
};

export const serviceAreas: ServiceArea[] = [
  {
    id: "north-metro",
    region: "North Metro Sector (Sample)",
    zones: "ZIP 00100 – 00149 · Suburban residential corridor",
    focus: "Both",
    responseNote: "Primary weekday routing & seasonal maintenance blocks",
  },
  {
    id: "downtown-core",
    region: "Central Business District (Sample)",
    zones: "ZIP 00200 – 00239 · Suites, retail & rooftops",
    focus: "Light Commercial",
    responseNote: "Early-morning access windows available on request",
  },
  {
    id: "west-ridge",
    region: "West Ridge Estates (Sample)",
    zones: "ZIP 00300 – 00359 · Single-family & multi-zone homes",
    focus: "Residential",
    responseNote: "Heat pump upgrades & duct airflow balancing",
  },
  {
    id: "harbor-industrial",
    region: "Harbor Park District (Sample)",
    zones: "ZIP 00400 – 00449 · Warehouses & offices",
    focus: "Light Commercial",
    responseNote: "Scheduled quarterly filter & belt maintenance",
  },
];

export const maintenancePlans = [
  {
    name: "Essential Care",
    cadence: "1 visit / year · Illustrative tier",
    highlight: false,
    description: "Foundational seasonal check for newer single-system homes.",
    points: [
      "Cooling or heating performance check",
      "Electrical & capacitor reading log",
      "Condensate drain inspection",
      "Written equipment snapshot",
    ],
  },
  {
    name: "Complete Care",
    cadence: "2 visits / year · Illustrative tier",
    highlight: true,
    description: "Spring AC + autumn heating coverage with priority scheduling notes.",
    points: [
      "Both cooling and heating seasonal tune-ups",
      "Coil cleaning & airflow delta check",
      "Thermostat schedule optimization",
      "Priority booking window (subject to availability)",
    ],
  },
  {
    name: "Commercial RTU",
    cadence: "Quarterly · Illustrative tier",
    highlight: false,
    description: "Structured logbooks for offices, clinics, and light-commercial spaces.",
    points: [
      "Multi-unit filter & belt schedule",
      "Static pressure & drain-pan checks",
      "Asset tag & service history tracking",
      "Replacement forecasting summary",
    ],
  },
];
