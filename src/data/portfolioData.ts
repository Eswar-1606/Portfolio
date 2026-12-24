export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  isExternal?: boolean;
}

export interface ProjectDetail {
  id: string;
  label: string;
  company: string;
  year: string;
  kind: 'Experience' | 'Project' | 'Hackathon' | 'Activity';
  summary: string;
  highlights: string[];
  venue?: string;
  externalUrl?: string;
  externalLabel?: string;
}

export interface ExperienceRole {
  company: string;
  years: string;
  title: string;
  location?: string;
  topics: ProjectDetail[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  tools: string;
  description: string;
  externalUrl?: string;
  externalLabel?: string;
  detail: ProjectDetail;
}

export interface SkillGroup {
  category: string;
  note?: string;
  items: string;
}

export interface ArchiveEntry {
  id: string;
  title: string;
  meta: string;
  category: 'Hackathon' | 'Activity';
  externalUrl?: string;
  detail: ProjectDetail;
}

export const INTERACTUP_URL = 'https://interactup-website.vercel.app/';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    handle: 'Eswar-1606',
    href: 'https://github.com/Eswar-1606',
    isExternal: true,
  },
  {
    label: 'LinkedIn',
    handle: 'g-shanmuk-eswar',
    href: 'https://www.linkedin.com/in/g-shanmuk-eswar-aa8801394/',
    isExternal: true,
  },
  {
    label: 'InteractUp Website',
    handle: 'interactup-website.vercel.app',
    href: INTERACTUP_URL,
    isExternal: true,
  },
  {
    label: 'Email',
    handle: 'seswar2005@gmail.com',
    href: 'mailto:seswar2005@gmail.com',
    isExternal: false,
  },
];

export const ABOUT_PARAGRAPHS: [string, string] = [
  "I'm Gulipalli Shanmukeswar, a Mechanical Engineering undergraduate at NIT Durgapur (2023–2027 expected) drawn to projects where physical engineering meets data, automation, and digital craft. From designing DFM-ready SolidWorks assemblies and 4-DOF robotic arms to building predictive maintenance ML pipelines, I like taking messy problems all the way to working prototypes.",
  "Alongside core engineering and industrial exposure in SAP ERP planning and welding operations at BHEL, HPVP, I prototype and ship web applications using modern AI-assisted workflows—including a full website redesign built for the InteractUp Nexus Hackathon. On campus, I serve as an Executive Member of CCA and teach STEM weekly to 50+ underprivileged students through BMEP.",
];

export const ABOUT_ED_NOTE =
  'EDUCATION — B.Tech, Mechanical Engineering · NIT Durgapur (Aug 2023 – 2027 Expected) · Vizianagaram, Andhra Pradesh, India';

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    company: 'BHEL, HPVP',
    years: 'May 2026 – Jun 2026',
    title: 'Vocational Trainee — Welding Technology & Planning',
    location: 'Visakhapatnam, India',
    topics: [
      {
        id: 'bhel-planning',
        label: 'Production Planning',
        company: 'Bharat Heavy Electricals Limited (BHEL), HPVP',
        year: 'May 2026 – Jun 2026',
        kind: 'Experience',
        venue: 'Visakhapatnam, India',
        summary:
          'Studied production planning, capacity allocation, and shop-floor scheduling for heavy pressure vessels, heat exchangers, and boiler components built under ASME Section VIII and IX codes.',
        highlights: [
          'Observed capacity allocation and milestone tracking across heavy fabrication bays',
          'Learned how ASME Section VIII and IX standards govern manufacturing sequences',
        ],
      },
      {
        id: 'bhel-sap',
        label: 'SAP ERP (MM & PS)',
        company: 'Bharat Heavy Electricals Limited (BHEL), HPVP',
        year: 'May 2026 – Jun 2026',
        kind: 'Experience',
        venue: 'Visakhapatnam, India',
        summary:
          'Gained observational exposure to SAP ERP Materials Management (MM) and Project System (PS) modules supporting active heavy-manufacturing orders.',
        highlights: [
          'Tracked Work Breakdown Structure (WBS) elements tied to fabrication jobs',
          'Monitored Purchase Requisitions (PRs), Purchase Orders (POs), and inventory status',
        ],
      },
      {
        id: 'bhel-quality',
        label: 'WPS / PQR & Dossiers',
        company: 'Bharat Heavy Electricals Limited (BHEL), HPVP',
        year: 'May 2026 – Jun 2026',
        kind: 'Experience',
        venue: 'Visakhapatnam, India',
        summary:
          'Reviewed Welding Procedure Specifications (WPS), Procedure Qualification Records (PQR), and welder qualification logs alongside engineering drawings.',
        highlights: [
          'Assisted in compiling quality documentation and final Dossier checklists',
          'Verified critical pressure-equipment compliance records against drawing callouts',
        ],
      },
      {
        id: 'bhel-fabrication',
        label: 'Fabrication & NDT',
        company: 'Bharat Heavy Electricals Limited (BHEL), HPVP',
        year: 'May 2026 – Jun 2026',
        kind: 'Experience',
        venue: 'Visakhapatnam, India',
        summary:
          'Observed SAW, SMAW, and GTAW welding workflows across heavy fabrication bays while tracking planned versus actual progress.',
        highlights: [
          'Noted NDT clearance stages (RT, UT, and DPT) across assembly checkpoints',
          'Tracked post-weld heat treatment (PWHT) bottlenecks impacting shop flow',
        ],
      },
    ],
  },
  {
    company: 'CCA, NIT Durgapur',
    years: '2024 – Present',
    title: 'Executive Member — Centre for Cognitive Activities',
    location: 'Durgapur, India',
    topics: [
      {
        id: 'cca-aarohan',
        label: 'AAROHAN Fest',
        company: 'Centre for Cognitive Activities (CCA), NIT Durgapur',
        year: '2024 – Present',
        kind: 'Experience',
        venue: 'NIT Durgapur',
        summary:
          'Organized AAROHAN, the annual techno-management fest of NIT Durgapur, coordinating multi-day events and managing on-ground operations.',
        highlights: [
          'Collaborated across management, entrepreneurship, web dev, robotics, and research cells',
          'Coordinated logistics and participant execution for one of campus’s largest technical fests',
        ],
      },
      {
        id: 'cca-sih',
        label: 'SIH Internal 2024',
        company: 'Centre for Cognitive Activities (CCA), NIT Durgapur',
        year: '2024',
        kind: 'Experience',
        venue: 'NIT Durgapur',
        summary:
          'Successfully organized the Smart India Hackathon (SIH) Internal Hackathon 2024 at NIT Durgapur.',
        highlights: [
          'Supported team onboarding, evaluation logistics, and event coordination end to end',
        ],
      },
      {
        id: 'cca-domains',
        label: 'Multi-domain Club Ops',
        company: 'Centre for Cognitive Activities (CCA), NIT Durgapur',
        year: '2024 – Present',
        kind: 'Experience',
        venue: 'NIT Durgapur',
        summary:
          'Active contributor across one of NIT Durgapur’s largest technical societies, bridging hardware, software, management, and research teams.',
        highlights: [
          'Coordinated cross-functional initiatives spanning robotics, web development, and entrepreneurship',
        ],
      },
    ],
  },
  {
    company: 'BMEP',
    years: '2024 – Present',
    title: 'Senior Member & Volunteer — Bihari More Educational Project',
    location: 'Durgapur, India',
    topics: [
      {
        id: 'bmep-teaching',
        label: 'STEM Education (50+)',
        company: 'Bihari More Educational Project (BMEP)',
        year: '2024 – Present',
        kind: 'Experience',
        venue: 'Durgapur, India',
        summary:
          'Served as a core educator delivering structured STEM lessons to 50+ underprivileged students through a student-run non-profit initiative.',
        highlights: [
          'Built approachable weekly math and science lesson plans tailored for clarity',
          'Mentored students consistently across academic terms',
        ],
      },
      {
        id: 'bmep-ops',
        label: 'Schedules & Onboarding',
        company: 'Bihari More Educational Project (BMEP)',
        year: '2024 – Present',
        kind: 'Experience',
        venue: 'Durgapur, India',
        summary:
          'Coordinated teaching schedules, learning-resource distribution, and volunteer onboarding alongside fellow members to keep weekly classes running smoothly.',
        highlights: [
          'Maintained reliable volunteer rotations and classroom material supply',
        ],
      },
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'interactup-website',
    name: 'InteractUp Website',
    tools: 'Stitch · Google AI Studio · OpenCode · Kimi 3.1 Pro',
    description:
      'Redesigned and shipped the website for the InteractUp Nexus Hackathon using UI/UX prototyping and AI-assisted development workflows.',
    externalUrl: INTERACTUP_URL,
    externalLabel: 'Live site',
    detail: {
      id: 'interactup-website',
      label: 'InteractUp Website Redesign',
      company: 'InteractUp Nexus Hackathon',
      year: 'Web Design',
      kind: 'Project',
      summary:
        'Designed and built a modern, responsive web experience for the InteractUp Nexus Hackathon—combining visual interface prototyping in Stitch with rapid prompting, code generation, and iteration across Google AI Studio, OpenCode, and NVIDIA API (Kimi 3.1 Pro).',
      highlights: [
        'Prototyped visual layout structure and UI/UX flows in Stitch before coding',
        'Structured features and generated core layout blocks with Google AI Studio',
        'Edited, debugged, and assembled final source files in OpenCode powered by NVIDIA API (Kimi 3.1 Pro)',
      ],
      externalUrl: INTERACTUP_URL,
      externalLabel: 'Visit interactup-website.vercel.app',
    },
  },
  {
    id: 'dfm-modular-assembly',
    name: 'DFM-Focused Modular Mechanical Assembly',
    tools: 'SolidWorks · DFM/DFA · GD&T · BOM Documentation',
    description:
      'Production-ready modular mechanical assembly featuring standardized interfaces, tolerance analysis, exploded views, and BOM documentation.',
    detail: {
      id: 'dfm-modular-assembly',
      label: 'DFM-Focused Modular Mechanical Assembly',
      company: 'Mechanical Design & CAD',
      year: 'SolidWorks',
      kind: 'Project',
      summary:
        'Designed a modular mechanical assembly in SolidWorks—developing individual components, sub-assemblies, and a complete production-ready system built around standardized interfaces.',
      highlights: [
        'Applied Design for Manufacturing and Assembly (DFM/DFA) to simplify geometry, cut part count, and improve assembly accessibility',
        'Performed tolerance analysis covering fits, clearances, and fasteners for dimensional compatibility and reliable assembly',
        'Produced detailed manufacturing drawings, exploded views, and BOM documentation across machining, 3D printing, and sheet-metal workflows',
      ],
    },
  },
  {
    id: 'predictive-maintenance',
    name: 'Predictive Maintenance of Manufacturing Machinery',
    tools: 'Python · Machine Learning · Time-Series Analysis',
    description:
      'End-to-end ML pipeline analyzing vibration, temperature, load, tool wear, and acoustic signals to estimate equipment failure risk.',
    detail: {
      id: 'predictive-maintenance',
      label: 'Predictive Maintenance of Manufacturing Machinery',
      company: 'Data & Machine Learning',
      year: 'Python',
      kind: 'Project',
      summary:
        'Engineered feature extraction pipelines and processed high-dimensional industrial sensor time-series data to monitor critical machinery parameters and predict equipment failures before downtime strikes.',
      highlights: [
        'Processed sensor streams spanning vibration, temperature, machine/spindle load, tool wear, acoustic emissions, and operating conditions',
        'Trained machine learning classification models to evaluate operational health degradation and estimate failure probabilities in real time',
        'Enabled proactive maintenance scheduling to reduce unplanned manufacturing downtime',
      ],
    },
  },
  {
    id: 'robotic-arm-4dof',
    name: '4-DOF Robotic Arm with Mechanical Gripper',
    tools: 'Autodesk Inventor · Kinematics · Arduino · Servo Actuation',
    description:
      'Servo-driven pick-and-place robotic arm designed in Autodesk Inventor, validated with kinematic analysis and a working physical prototype.',
    detail: {
      id: 'robotic-arm-4dof',
      label: '4-DOF Robotic Arm with Mechanical Gripper',
      company: 'Robotics & CAD',
      year: 'Autodesk Inventor',
      kind: 'Project',
      summary:
        'Designed and developed a 4-DOF robotic arm paired with a servo-driven mechanical gripper, moving from detailed CAD assemblies to physical motion testing.',
      highlights: [
        'Created modular CAD models and full assemblies for pick-and-place operations in Autodesk Inventor',
        'Applied robotic kinematics and mechanical design principles to analyze joint motion, workspace, and end-effector positioning',
        'Validated physical prototype through coordinated motion testing, optimizing stability and assembly reliability',
      ],
    },
  },
  {
    id: 'supply-chain-optimization',
    name: 'Supply Chain Network Optimization',
    tools: 'Python · Data Pipelines · Capacity Planning',
    description:
      'Quantitative modeling workflows evaluating material flow, inventory allocation, capacity bottlenecks, and MPS/MRP-style planning decisions.',
    detail: {
      id: 'supply-chain-optimization',
      label: 'Supply Chain Network Optimization',
      company: 'Operations & Analytics',
      year: 'Python',
      kind: 'Project',
      summary:
        'Structured quantitative modeling workflows in Python to analyze material movement, inventory distribution, and capacity constraints across multi-stage supply networks.',
      highlights: [
        'Analyzed material flow, inventory allocation, capacity planning, and bottlenecks',
        'Built decision support logic analogous to MPS/MRP and warehouse reconciliation workflows',
      ],
    },
  },
  {
    id: 'autonomous-rover',
    name: 'Autonomous Multi-Modal Rover',
    tools: 'Arduino · ESP8266 · Sensor Calibration · Motor Control',
    description:
      'Embedded IoT rover integrating calibrated multi-sensor hardware and motor control logic for autonomous navigation and field prototyping.',
    detail: {
      id: 'autonomous-rover',
      label: 'Autonomous Multi-Modal Rover',
      company: 'Embedded / IoT',
      year: 'Arduino / ESP8266',
      kind: 'Project',
      summary:
        'Built and calibrated a multi-sensor hardware platform combining Arduino, ESP8266 connectivity, and motor control logic for autonomous navigation.',
      highlights: [
        'Integrated real-time sensor calibration for consistent navigation readings',
        'Implemented embedded motor control routines for field prototyping',
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Mechanical Design & CAD',
    items:
      'SolidWorks, Autodesk Inventor, Design for Manufacturing & Assembly (DFM/DFA), GD&T, Tolerance Analysis, Robotic Kinematics, ANSYS, AutoCAD',
  },
  {
    category: 'Programming & Data',
    items:
      'Python, C++, SQL, Data Analysis, Machine Learning, Time-Series Analysis, Numerical Computation',
  },
  {
    category: 'Web & AI Tooling',
    items:
      'Google AI Studio (prompting & app iteration), Stitch (UI/UX layout prototyping), OpenCode (AI-assisted editing & debugging), NVIDIA API Integration (Kimi 3.1 Pro)',
  },
  {
    category: 'Embedded & Hardware',
    items: 'Arduino, ESP8266, Servo Actuation, Sensor Calibration, Motor Control',
  },
  {
    category: 'ERP & Manufacturing Ops',
    note: 'Observational Exposure — BHEL HPVP',
    items:
      'SAP ERP (MM & PS Overview), Work Breakdown Structure (WBS), Purchase Requisitions/Orders (PR/PO), Production Planning, Capacity Allocation, Shop-Floor Scheduling, Inventory Tracking, BOM Documentation, WPS/PQR/Dossier Checklists',
  },
  {
    category: 'Core & Leadership',
    items:
      'Problem Solving, Analytical Thinking, Root Cause Analysis, Teamwork, Leadership, Time Management, Eager to Learn, Self-Driven',
  },
];

export const HACKATHONS_AND_ACTIVITIES: ArchiveEntry[] = [
  {
    id: 'h-hp-power-lab',
    title: 'HP Power Lab 3.0 — AI Fouling Digital Twin',
    meta: 'Featured Challenge · HPCL Rajasthan Refinery',
    category: 'Hackathon',
    detail: {
      id: 'h-hp-power-lab',
      label: 'HP Power Lab 3.0',
      company: 'HPCL Rajasthan Refinery',
      year: 'Featured Challenge',
      kind: 'Hackathon',
      summary:
        'Addressed industrial refinery heat-exchange fouling—buildup that degrades thermal efficiency, raises energy consumption, and drives unplanned downtime—alongside significant waste-heat and water losses.',
      highlights: [
        'Proposed an industry-ready AI fouling digital twin integrated with a waste-heat water recovery system',
        'Enabled predictive monitoring of fouling degradation to support proactive maintenance and better thermal/water efficiency',
      ],
    },
  },
  {
    id: 'h-interactup',
    title: 'InteractUp Nexus Hackathon — Website Redesign',
    meta: 'Hackathon · Web Design & Prototyping',
    category: 'Hackathon',
    externalUrl: INTERACTUP_URL,
    detail: {
      id: 'h-interactup',
      label: 'InteractUp Nexus Hackathon',
      company: 'Web Design Hackathon',
      year: 'Live Deployment',
      kind: 'Hackathon',
      summary:
        'Participated in the InteractUp Nexus Hackathon focused on redesigning a complete website using modern UI/UX prototyping and AI-assisted development workflows.',
      highlights: [
        'Combined Stitch visual prototyping with Google AI Studio, OpenCode, and NVIDIA API (Kimi 3.1 Pro)',
        'Deployed the redesigned website live on Vercel',
      ],
      externalUrl: INTERACTUP_URL,
      externalLabel: 'Open live website',
    },
  },
  {
    id: 'h-brandstorm',
    title: 'BrandStorm — Visual Identity Challenge',
    meta: "IIT Roorkee (HiRes'27) · Team: SuperPlugs",
    category: 'Hackathon',
    detail: {
      id: 'h-brandstorm',
      label: 'BrandStorm — Visual Identity Challenge',
      company: "IIT Roorkee (HiRes'27)",
      year: 'Team: SuperPlugs',
      kind: 'Hackathon',
      summary:
        'Competed in the visual identity and branding challenge covering creative direction and graphic design.',
      highlights: [
        'Attempted Round 1 online quiz spanning design principles, branding fundamentals, and brand case studies',
      ],
    },
  },
  {
    id: 'a-sih-2024',
    title: 'Smart India Hackathon (SIH) Internal Hackathon',
    meta: '2024 · Organizer, CCA NIT Durgapur',
    category: 'Activity',
    detail: {
      id: 'a-sih-2024',
      label: 'Smart India Hackathon (SIH) Internal 2024',
      company: 'CCA, NIT Durgapur',
      year: '2024',
      kind: 'Activity',
      venue: 'NIT Durgapur',
      summary:
        'Helped organize the official internal selection round for Smart India Hackathon 2024 at NIT Durgapur as part of the Centre for Cognitive Activities.',
      highlights: [
        'Coordinated team logistics, scheduling, and event operations',
      ],
    },
  },
  {
    id: 'a-recstacy',
    title: 'Recstacy — Annual Cultural Fest',
    meta: 'Logistics & Event Coordination · NIT Durgapur',
    category: 'Activity',
    detail: {
      id: 'a-recstacy',
      label: 'Recstacy — Annual Cultural Fest',
      company: 'NIT Durgapur',
      year: 'Campus Fest',
      kind: 'Activity',
      venue: 'NIT Durgapur',
      summary:
        'Oversaw logistics and event coordination for Recstacy, NIT Durgapur’s annual cultural festival, ensuring smooth execution across thousands of attendees.',
      highlights: [
        'Managed cross-team scheduling, venue readiness, and on-ground attendee operations',
      ],
    },
  },
  {
    id: 'a-badminton',
    title: 'Intra-College Badminton Championship',
    meta: 'Runners-Up · Hall Team',
    category: 'Activity',
    detail: {
      id: 'a-badminton',
      label: 'Intra-College Badminton Championship',
      company: 'NIT Durgapur Sports',
      year: 'Runners-Up',
      kind: 'Activity',
      summary:
        'Represented the hall team in the intra-college Badminton Championship, finishing as Runners-Up.',
      highlights: [
        'Competed across team fixtures against halls throughout NIT Durgapur',
      ],
    },
  },
  {
    id: 'a-cricket',
    title: 'Gulties — Intra-College Cricket Tournament',
    meta: 'Participant · NIT Durgapur',
    category: 'Activity',
    detail: {
      id: 'a-cricket',
      label: 'Gulties — Intra-College Cricket Tournament',
      company: 'NIT Durgapur Sports',
      year: 'Tournament',
      kind: 'Activity',
      summary:
        'Participated in Gulties, the intra-college cricket tournament at NIT Durgapur.',
      highlights: [
        'Competed in high-energy campus knockout matches',
      ],
    },
  },
];
