export interface ServiceHighlight {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceContentSection {
  title: string;
  content: string;
  image?: string;
}

export interface RelatedEquipmentItem {
  category: string;
  name: string;
  image: string;
  specs: { label: string; value: string }[];
}

export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  breadcrumbLabel: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  icon: string;
  image: string;
  description: string;
  features: string[];
  highlights: ServiceHighlight[];
  capabilitiesHeading: string;
  capabilitiesTitle: string;
  capabilities: string[];
  contentSections: ServiceContentSection[];
  relatedEquipment: RelatedEquipmentItem[];
  showFleetSection: boolean;
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: 'equipment-rental',
    number: '01',
    title: 'Heavy Equipment Rental',
    breadcrumbLabel: 'Equipment Rental',
    heroTitle: 'Heavy Equipment\nRental.',
    heroDescription:
      'Empower your construction projects with our world-class fleet of heavy machinery. From heavy-duty excavators to specialized mining equipment, we provide flexible rental solutions tailored to your operational needs.',
    heroImage:
      'https://images.unsplash.com/photo-1582266255765-fa5cf1a1d501?auto=format&fit=crop&q=80&w=1200',
    icon: 'agriculture',
    image:
      'https://images.pexels.com/photos/29281411/pexels-photo-29281411.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
    description:
      'Excavators, bulldozers, dump trucks, and support units ready for demanding site work.',
    features: [
      'Daily, weekly, and monthly rental terms',
      'Certified operators available',
      'Telematics-enabled fleet monitoring',
      'On-site maintenance support',
    ],
    highlights: [
      {
        icon: 'settings',
        title: 'Zero Downtime\nGuarantee',
        description:
          'Our maintenance protocols ensure that every piece of equipment arrives in peak condition, minimizing delays on your job site.',
      },
      {
        icon: 'schedule',
        title: 'Flexible Rental\nPeriods',
        description:
          "Daily, weekly, or monthly—our rental plans are designed to scale with your project's unique timeline and budget.",
      },
      {
        icon: 'groups',
        title: 'Optional Operator Support',
        description:
          'Access our pool of certified, highly experienced operators to ensure professional handling and maximum site safety.',
      },
    ],
    capabilitiesHeading: 'Capabilities',
    capabilitiesTitle: 'Industry-leading infrastructure support.',
    capabilities: [
      'Logistics Coordination',
      'On-site Maintenance',
      'Equipment Tracking',
      'Fuel Management',
    ],
    contentSections: [
      {
        title: 'Precision Maintenance Protocols',
        content:
          'At Titan Heavy, we understand that equipment reliability is the backbone of project success. Every rental unit undergoes a rigorous 50-point inspection before delivery. Our dedicated technical team is available 24/7 for on-site support, ensuring that your operations never lose momentum due to mechanical issues.',
        image:
          'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200',
      },
      {
        title: 'Strategic Fleet Management',
        content:
          "We don't just rent machines; we provide strategic operational support. Our consultants work closely with your project leads to determine the optimal machine configuration, balancing power requirements with fuel efficiency and site maneuverability. From massive 40-ton excavators for bulk earthworks to nimble wheel loaders for urban utility work.",
      },
    ],
    relatedEquipment: [
      {
        category: 'Excavator',
        name: 'Caterpillar 320D',
        image:
          'https://images.unsplash.com/photo-1590422501869-d933e4b7b25f?auto=format&fit=crop&q=80&w=800',
        specs: [
          { label: 'Operating Weight', value: '21,500 KG' },
          { label: 'Net Power', value: '103 KW' },
        ],
      },
      {
        category: 'Dump Truck',
        name: 'Volvo FMX 440',
        image:
          'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80&w=800',
        specs: [
          { label: 'Payload Capacity', value: '32,000 KG' },
          { label: 'Axle Config', value: '6X4' },
        ],
      },
      {
        category: 'Bulldozer',
        name: 'Komatsu D155',
        image:
          'https://images.unsplash.com/photo-1579844390325-f077cc72614a?auto=format&fit=crop&q=80&w=800',
        specs: [
          { label: 'Blade Capacity', value: '9.4 M³' },
          { label: 'Ground Pressure', value: '107 KPA' },
        ],
      },
    ],
    showFleetSection: true,
  },
  {
    slug: 'construction',
    number: '02',
    title: 'Construction Services',
    breadcrumbLabel: 'Construction',
    heroTitle: 'Construction\nServices.',
    heroDescription:
      'Reliable civil works execution backed by disciplined project supervision and modern machinery. We deliver infrastructure and building support from mobilization through handover.',
    heroImage:
      'https://images.pexels.com/photos/36842322/pexels-photo-36842322.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
    icon: 'foundation',
    image:
      'https://images.pexels.com/photos/36842322/pexels-photo-36842322.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
    description:
      'Reliable civil works execution backed by disciplined project supervision and modern machinery.',
    features: [
      'Site preparation and foundation work',
      'Road and infrastructure construction',
      'Project management and supervision',
      'Quality-controlled execution standards',
    ],
    highlights: [
      {
        icon: 'engineering',
        title: 'End-to-End\nProject Control',
        description:
          'Integrated planning, supervision, and field execution to keep civil works on schedule and within specification.',
      },
      {
        icon: 'verified',
        title: 'Quality\nAssurance',
        description:
          'Structured QA/QC checkpoints and documentation aligned with industry and client compliance requirements.',
      },
      {
        icon: 'groups',
        title: 'Dedicated Site\nTeams',
        description:
          'Experienced foremen, engineers, and operators coordinated for safe, productive daily site output.',
      },
    ],
    capabilitiesHeading: 'Capabilities',
    capabilitiesTitle: 'Full-scale construction execution.',
    capabilities: [
      'Civil Works Packages',
      'Foundation Systems',
      'Road & Drainage Works',
      'Site Supervision',
    ],
    contentSections: [
      {
        title: 'Disciplined Site Execution',
        content:
          'Our construction teams follow standardized mobilization plans, daily toolbox briefings, and milestone tracking to maintain productivity across complex multi-phase projects. We integrate equipment, labor, and logistics under one operational command structure.',
        image:
          'https://images.pexels.com/photos/9370034/pexels-photo-9370034.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
      },
      {
        title: 'Infrastructure-Ready Delivery',
        content:
          'From industrial estates to urban utility corridors, Titan Heavy supports clients with scalable construction packages that adapt to changing site conditions while maintaining safety and quality benchmarks.',
      },
    ],
    relatedEquipment: [],
    showFleetSection: false,
  },
  {
    slug: 'earthmoving',
    number: '03',
    title: 'Earthmoving & Excavation',
    breadcrumbLabel: 'Earthmoving',
    heroTitle: 'Earthmoving &\nExcavation.',
    heroDescription:
      'Cut, fill, site preparation, and excavation packages delivered with productivity and safety in mind. We mobilize the right fleet for bulk earthworks and precision trenching.',
    heroImage:
      'https://images.pexels.com/photos/30810999/pexels-photo-30810999.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
    icon: 'landscape',
    image:
      'https://images.pexels.com/photos/30810999/pexels-photo-30810999.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
    description:
      'Cut, fill, site preparation, and excavation packages delivered with productivity and safety in mind.',
    features: [
      'Bulk cut and fill operations',
      'Trenching and deep excavation',
      'Grading and compaction services',
      'Soil management and disposal coordination',
    ],
    highlights: [
      {
        icon: 'terrain',
        title: 'High-Volume\nEarthworks',
        description:
          'Optimized machine combinations for large-scale cut-and-fill with consistent cycle times and haul efficiency.',
      },
      {
        icon: 'straighten',
        title: 'Precision\nGrading',
        description:
          'GPS-guided grading and compaction workflows for accurate levels and stable subgrade preparation.',
      },
      {
        icon: 'recycling',
        title: 'Material\nManagement',
        description:
          'Coordinated topsoil stripping, stockpiling, and disposal to keep sites organized and compliant.',
      },
    ],
    capabilitiesHeading: 'Capabilities',
    capabilitiesTitle: 'Productive earthmoving operations.',
    capabilities: ['Bulk Excavation', 'Trenching Works', 'Compaction Control', 'Haul Road Access'],
    contentSections: [
      {
        title: 'Site Preparation at Scale',
        content:
          'We deploy excavators, dozers, and haul fleets configured for your soil conditions and production targets. Our earthmoving supervisors monitor daily volumes, cycle times, and safety zones to maximize output.',
        image:
          'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200',
      },
      {
        title: 'Deep Excavation Expertise',
        content:
          'For utility corridors, foundations, and industrial basins, our teams execute shoring coordination, dewatering support, and precision trenching with disciplined method statements and permit compliance.',
      },
    ],
    relatedEquipment: [],
    showFleetSection: false,
  },
  {
    slug: 'land-clearing',
    number: '04',
    title: 'Land Clearing',
    breadcrumbLabel: 'Land Clearing',
    heroTitle: 'Land\nClearing.',
    heroDescription:
      'Fast land opening and terrain preparation for industrial, infrastructure, and mining projects. We clear, strip, and prepare sites for immediate construction mobilization.',
    heroImage:
      'https://images.pexels.com/photos/15493415/pexels-photo-15493415.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
    icon: 'forest',
    image:
      'https://images.pexels.com/photos/15493415/pexels-photo-15493415.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
    description:
      'Fast land opening and terrain preparation for industrial, infrastructure, and mining projects.',
    features: [
      'Vegetation and obstacle removal',
      'Topsoil stripping and stockpiling',
      'Terrain leveling and access roads',
      'Environmental compliance procedures',
    ],
    highlights: [
      {
        icon: 'forest',
        title: 'Rapid Site\nOpening',
        description:
          'Mechanized clearing packages that accelerate project start dates across greenfield and brownfield sites.',
      },
      {
        icon: 'eco',
        title: 'Compliance\nFocused',
        description:
          'Environmental procedures for vegetation management, erosion control, and waste handling documentation.',
      },
      {
        icon: 'route',
        title: 'Access Road\nDevelopment',
        description:
          'Temporary and permanent haul routes built to support heavy equipment mobilization and logistics flow.',
      },
    ],
    capabilitiesHeading: 'Capabilities',
    capabilitiesTitle: 'Prepared land, ready to build.',
    capabilities: [
      'Vegetation Clearing',
      'Topsoil Management',
      'Initial Grading',
      'Access Infrastructure',
    ],
    contentSections: [
      {
        title: 'Industrial Land Preparation',
        content:
          'Our land clearing teams combine dozers, excavators, and support equipment to remove obstacles, strip topsoil, and establish workable platforms for subsequent construction phases.',
        image:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200',
      },
      {
        title: 'Mining & Estate Readiness',
        content:
          'For mining support zones and industrial estates, we deliver coordinated clearing scopes that align with client land-use plans and regulatory submission requirements.',
      },
    ],
    relatedEquipment: [],
    showFleetSection: false,
  },
  {
    slug: 'mining',
    number: '05',
    title: 'Mining Support',
    breadcrumbLabel: 'Mining Support',
    heroTitle: 'Mining\nSupport.',
    heroDescription:
      'Heavy logistics and haulage support for ore extraction, overburden removal, and mine site operations. Built for remote sites, shift operations, and high-utilization fleets.',
    heroImage:
      'https://images.pexels.com/photos/37416308/pexels-photo-37416308.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
    icon: 'precision_manufacturing',
    image:
      'https://images.pexels.com/photos/37416308/pexels-photo-37416308.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
    description:
      'Heavy logistics and haulage support for ore extraction, overburden removal, and mine site operations.',
    features: [
      'Haul road construction and maintenance',
      'Overburden and ore hauling fleets',
      '24/7 shift-based operations',
      'Remote site mobilization capability',
    ],
    highlights: [
      {
        icon: 'local_shipping',
        title: 'Haulage Fleet\nOperations',
        description:
          'High-capacity dump trucks and support units configured for continuous production in mining environments.',
      },
      {
        icon: 'nightlight',
        title: '24/7 Shift\nCoverage',
        description:
          'Round-the-clock operational models with shift supervisors, maintenance windows, and safety protocols.',
      },
      {
        icon: 'map',
        title: 'Remote Site\nMobilization',
        description:
          'Logistics planning and convoy support for equipment delivery to Kalimantan, Papua, and remote industrial zones.',
      },
    ],
    capabilitiesHeading: 'Capabilities',
    capabilitiesTitle: 'Mining logistics and haulage support.',
    capabilities: [
      'Overburden Removal',
      'Haul Road Works',
      'Fleet Telematics',
      'Shift Operations',
    ],
    contentSections: [
      {
        title: 'Production Haulage Support',
        content:
          'Titan Heavy supports mining contractors with hauling fleets, road maintenance crews, and field mechanics to sustain production targets across challenging terrain and weather conditions.',
        image:
          'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80&w=1200',
      },
      {
        title: 'Integrated Mine Site Logistics',
        content:
          'From pit to port support workflows, we align equipment availability, operator rosters, and maintenance schedules with your production plan to reduce unplanned downtime.',
      },
    ],
    relatedEquipment: [],
    showFleetSection: false,
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function getServiceListItems(): Pick<
  ServiceDetail,
  'slug' | 'number' | 'title' | 'description' | 'icon' | 'image' | 'features'
>[] {
  return SERVICES.map(({ slug, number, title, description, icon, image, features }) => ({
    slug,
    number,
    title,
    description,
    icon,
    image,
    features,
  }));
}
