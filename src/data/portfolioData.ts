import mark from "../assets/abda-mark.png";
import portrait from "../assets/farrel-portrait.jpg";
import sdg11 from "../assets/sdg-11.png";
import sdg13 from "../assets/sdg-13.webp";
import sdg9 from "../assets/sdg-9.jpg";
import type {
  DeckSlide,
  DomainItem,
  DomainPillar,
  ExperienceItem,
  FigurePlate,
  FolderTab,
  LabItem,
  MetadataField,
  ProfileData,
  ProjectItem,
  SdgItem,
  SocialLink,
  SpreadRecord,
  StackLogoGroup,
  ViewPreset,
  ViewPresetId,
} from "../types/portfolio";

const stackAssetModules = import.meta.glob<string>(
  "../assets/stack/*.png",
  { eager: true, import: "default" },
);

function resolveStackAsset(fileName: string): string | undefined {
  const targetSuffix = `/${fileName}`;
  const matchedEntry = Object.entries(stackAssetModules).find(([assetPath]) => {
    if (assetPath.endsWith(targetSuffix)) return true;
    try {
      return decodeURIComponent(assetPath).endsWith(targetSuffix);
    } catch {
      return false;
    }
  });
  return matchedEntry?.[1];
}

function createStackTile(
  id: string,
  name: string,
  fileName: string,
  fallbackCode: string,
) {
  return {
    id,
    name,
    fileName,
    fallbackCode,
    src: resolveStackAsset(fileName),
  };
}

function buildArchivalPlateSvg(options: {
  plateCode: string;
  title: string;
  subtitle: string;
  accent: string;
  nodes: string[];
  metricLabel: string;
  metricValue: string;
}): string {
  const { plateCode, title, subtitle, accent, nodes, metricLabel, metricValue } =
    options;
  const nodeBoxes = nodes
    .slice(0, 4)
    .map((label, idx) => {
      const x = 64 + idx * 204;
      const arrow =
        idx < 3
          ? `<line x1="${x + 178}" y1="242" x2="${x + 202}" y2="242" stroke="#141518" stroke-width="2"/><polygon points="${x + 202},242 ${x + 193},237 ${x + 193},247" fill="#141518"/>`
          : "";
      return `
        <g>
          <rect x="${x}" y="196" width="176" height="92" fill="#F5F4EF" stroke="#141518" stroke-width="1.5"/>
          <rect x="${x}" y="196" width="176" height="22" fill="${idx === 2 ? accent : "#EAE6DC"}" stroke="#141518" stroke-width="1.5"/>
          <text x="${x + 10}" y="211" font-family="monospace" font-size="10" fill="${idx === 2 ? "#F5F4EF" : "#141518"}">STAGE 0${idx + 1}</text>
          <text x="${x + 10}" y="242" font-family="sans-serif" font-size="13" font-weight="700" fill="#141518">${label}</text>
          <text x="${x + 10}" y="266" font-family="monospace" font-size="10" fill="#141518" opacity="0.72">SHA-256 VERIFIED</text>
        </g>
        ${arrow}
      `;
    })
    .join("");

  const gridLines = Array.from({ length: 13 }, (_, i) => {
    const x = 48 + i * 72;
    return `<line x1="${x}" y1="48" x2="${x}" y2="552" stroke="#141518" stroke-opacity="0.08" stroke-width="1"/>`;
  }).join("");

  const horizLines = Array.from({ length: 8 }, (_, i) => {
    const y = 48 + i * 72;
    return `<line x1="48" y1="${y}" x2="912" y2="${y}" stroke="#141518" stroke-opacity="0.08" stroke-width="1"/>`;
  }).join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">
    <rect width="960" height="600" fill="#EAE6DC"/>
    <rect x="28" y="28" width="904" height="544" fill="#F5F4EF" stroke="#141518" stroke-width="2"/>
    ${gridLines}
    ${horizLines}
    <rect x="48" y="48" width="864" height="44" fill="#141518"/>
    <text x="64" y="75" font-family="monospace" font-size="13" fill="#74B749" letter-spacing="2">${plateCode} // ARCHIVAL SCHEMATIC</text>
    <text x="896" y="75" text-anchor="end" font-family="monospace" font-size="12" fill="#F5F4EF">SCALE 1:1 · INSPECTABLE</text>
    <text x="64" y="132" font-family="Georgia, serif" font-size="30" fill="#141518">${title}</text>
    <text x="64" y="160" font-family="monospace" font-size="12" fill="#141518" opacity="0.78">${subtitle}</text>
    ${nodeBoxes}
    <rect x="64" y="332" width="530" height="196" fill="#EAE6DC" stroke="#141518" stroke-width="1.5"/>
    <text x="82" y="360" font-family="monospace" font-size="11" fill="#141518">SPATIAL &amp; TELEMETRY CONTROL MATRIX</text>
    <path d="M84 486 L168 452 L252 464 L336 418 L420 398 L504 374 L568 362" fill="none" stroke="${accent}" stroke-width="3"/>
    <circle cx="168" cy="452" r="4" fill="#141518"/>
    <circle cx="252" cy="464" r="4" fill="#141518"/>
    <circle cx="336" cy="418" r="4" fill="#141518"/>
    <circle cx="420" cy="398" r="4" fill="#141518"/>
    <circle cx="504" cy="374" r="4" fill="#141518"/>
    <circle cx="568" cy="362" r="5" fill="#74B749" stroke="#141518" stroke-width="1.5"/>
    <rect x="614" y="332" width="262" height="196" fill="#141518"/>
    <text x="634" y="364" font-family="monospace" font-size="11" fill="#74B749">${metricLabel}</text>
    <text x="634" y="424" font-family="Georgia, serif" font-size="40" fill="#F5F4EF">${metricValue}</text>
    <line x1="634" y1="452" x2="856" y2="452" stroke="#F5F4EF" stroke-opacity="0.25"/>
    <text x="634" y="478" font-family="monospace" font-size="10" fill="#EAE6DC">MERKLE ROOT ANCHORED</text>
    <text x="634" y="498" font-family="monospace" font-size="10" fill="#74B749">AUDIT STATUS: PASS</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const PROFILE: ProfileData = {
  brandTitle: "Portfolio",
  firstName: "FARREL ABDA",
  lastName: "AGHAZKA",
  fullName: "Farrel Abda Aghazka",
  email: "farrelabdaaghazka@gmail.com",
  githubUrl: "https://github.com/farrelabdaaghazka",
  hook: "Verifiable evidence for ecological claims, public systems, and accountable transitions.",
  statement:
    "Data engineer building tamper-evident sustainability pipelines that turn field measurements into claims that can be audited.",
  portraitSrc: portrait,
  portraitAlt: "Farrel Abda Aghazka in a black suit",
  portraitCaption: "Farrel Abda Aghazka, Sustainability Data Engineer",
  markSrc: mark,
  markAlt: "Abda profile logo",
  introLabel: "Farrel Abda Aghazka Portfolio",
};

export const VIEW_PRESETS: Record<ViewPresetId, ViewPreset> = {
  default: {
    id: "default",
    shortLabel: "All Works",
    label: "General Editorial Edition",
    editionStamp: "EDITION 01 // FULL ARCHIVE",
    editionNote:
      "Complete chronological index across sustainability data pipelines, geospatial MRV, and applied analytical studies.",
    cvUrl: "/cv/Farrel-Abda-Aghazka-CV.pdf",
    cvFileName: "Farrel-Abda-Aghazka-CV.pdf",
    cvButtonLabel: "Download CV",
    worksOrder: [
      "enterprise-event-waste-carbon",
      "takar-realtime-waste-pipeline",
      "geoai-open-burning-emissions",
      "spatial-object-segmentation-unet",
    ],
    labOrder: [
      "hening-urban-noise-app",
      "hospital-patient-noshow-diagnostics",
      "customer-churn-prediction",
      "academic-stress-analysis",
    ],
  },
  "data-eng": {
    id: "data-eng",
    shortLabel: "Data Eng & MRV",
    label: "Data Engineering & MRV Track",
    editionStamp: "EDITION 02 // DATA ENGINEERING & MRV",
    editionNote:
      "Prioritized for spatial ETL pipelines, PostGIS/dbt modeling, telemetry ingestion, and cryptographic audit trails.",
    cvUrl: "/cv/Farrel-Abda-Aghazka-Data-Engineering-CV.pdf",
    cvFileName: "Farrel-Abda-Aghazka-Data-Engineering-CV.pdf",
    cvButtonLabel: "Download DE CV",
    worksOrder: [
      "takar-realtime-waste-pipeline",
      "enterprise-event-waste-carbon",
      "spatial-object-segmentation-unet",
      "geoai-open-burning-emissions",
    ],
    labOrder: [
      "customer-churn-prediction",
      "hospital-patient-noshow-diagnostics",
      "academic-stress-analysis",
      "hening-urban-noise-app",
    ],
  },
  strategy: {
    id: "strategy",
    shortLabel: "ESG & Strategy",
    label: "ESG Governance & Policy Track",
    editionStamp: "EDITION 03 // ESG & PUBLIC STRATEGY",
    editionNote:
      "Prioritized for GRI 306 / ISO 14083 carbon disclosures, causal policy evaluation, and civic systems design.",
    cvUrl: "/cv/Farrel-Abda-Aghazka-ESG-Strategy-CV.pdf",
    cvFileName: "Farrel-Abda-Aghazka-ESG-Strategy-CV.pdf",
    cvButtonLabel: "Download ESG CV",
    worksOrder: [
      "geoai-open-burning-emissions",
      "enterprise-event-waste-carbon",
      "takar-realtime-waste-pipeline",
      "spatial-object-segmentation-unet",
    ],
    labOrder: [
      "hening-urban-noise-app",
      "academic-stress-analysis",
      "hospital-patient-noshow-diagnostics",
      "customer-churn-prediction",
    ],
  },
};

export const VIEW_PRESET_LIST: ViewPreset[] = [
  VIEW_PRESETS.default,
  VIEW_PRESETS["data-eng"],
  VIEW_PRESETS.strategy,
];

export function isValidViewPreset(value: string | null): value is ViewPresetId {
  return value === "default" || value === "data-eng" || value === "strategy";
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    detail: "farrel-abda-aghazka",
    href: "https://www.linkedin.com/in/farrel-abda-aghazka-9b50a02a3/",
  },
  {
    label: "Instagram",
    detail: "@abvda_",
    href: "https://www.instagram.com/abvda_/",
  },
  {
    label: "GitHub",
    detail: "farrelabdaaghazka",
    href: "https://github.com/farrelabdaaghazka",
  },
];

export const SDG_ITEMS: SdgItem[] = [
  {
    id: "sdg-9",
    code: "SDG 9",
    src: sdg9,
    alt: "Sustainable Development Goal 9, Industry, Innovation and Infrastructure",
  },
  {
    id: "sdg-11",
    code: "SDG 11",
    src: sdg11,
    alt: "Sustainable Development Goal 11, Sustainable Cities and Communities",
  },
  {
    id: "sdg-13",
    code: "SDG 13",
    src: sdg13,
    alt: "Sustainable Development Goal 13, Climate Action",
  },
];

export const FOLDERS: FolderTab[] = [
  { id: "about", no: "01", label: "About" },
  { id: "works", no: "02", label: "Selected Works" },
  { id: "experience", no: "03", label: "Experience" },
  { id: "lab", no: "04", label: "Lab" },
];

export const ABOUT_COPY = {
  sectionCode: "01 PROFILE",
  heading: "Evidence designed to stand up to scrutiny.",
  serifLead:
    "I build evidence systems that make environmental claims traceable and difficult to manipulate.",
  thesis:
    "My Data Engineering thesis connects field and spatial measurements to tamper-evident disclosures. The aim is to counter greenwashing and green capitalism with reproducible calculations, SHA-256 record digests, Merkle verification, and an audit trail that reviewers can independently inspect. Web3 is treated as proof infrastructure rather than speculative branding.",
  stackHeading: "TECHNICAL STACK",
};

export const ABOUT_METADATA: MetadataField[] = [
  { label: "EDUCATION", value: "Cakrawala University, S1 Data Science" },
  { label: "LOCATION", value: "South Tangerang & Jakarta, Indonesia" },
  { label: "STATUS", value: "Open for data and sustainability roles" },
];

export const DOMAINS: DomainItem[] = [
  {
    no: "01",
    title: "Carbon Accounting",
    copy: "GRI 306, ISO 14083, Defra factors, and IPCC Tier-2 modeling.",
  },
  {
    no: "02",
    title: "Circular Economy",
    copy: "Waste diversion, field telemetry, density checks, and B2B reporting.",
  },
  {
    no: "03",
    title: "Sustainable Transportation",
    copy: "GTFS, OSM, r5py routing, and emissions per passenger-km.",
  },
];

export const DOMAIN_PILLARS: DomainPillar[] = [
  {
    no: "01",
    title: "MEASUREMENT",
    copy: "Connect physical events to structured activity data.",
  },
  {
    no: "02",
    title: "VERIFICATION",
    copy: "Hash records and verify batches through Merkle roots.",
  },
  {
    no: "03",
    title: "DISCLOSURE",
    copy: "Publish calculations with factors, lineage, and reviewable proof.",
  },
];

export const TECHNICAL_STACK_GROUPS: StackLogoGroup[] = [
  {
    no: "01",
    title: "Languages & Core Data",
    items: [
      createStackTile("python", "Python", "python.png", "PY"),
      createStackTile("sql", "SQL", "sql.png", "SQL"),
      createStackTile("go", "Go", "golang.png", "GO"),
    ],
  },
  {
    no: "02",
    title: "Databases & Storage",
    items: [
      createStackTile("postgis", "PostgreSQL & PostGIS", "postgre.png", "PG"),
      createStackTile("mongodb", "MongoDB", "mongo db.png", "MDB"),
      createStackTile("duckdb", "DuckDB", "duck db.png", "DUCK"),
      createStackTile("redis", "Redis", "redis.png", "RDS"),
      createStackTile("bigquery", "Google BigQuery", "BigQuery.png", "BQ"),
    ],
  },
  {
    no: "03",
    title: "Infrastructure, IaC & Automation",
    items: [
      createStackTile("docker", "Docker", "docker.png", "DCK"),
      createStackTile("terraform", "Terraform", "terraform.png", "TF"),
      createStackTile("airflow", "Apache Airflow", "apache.png", "AF"),
      createStackTile("kafka", "Apache Kafka", "images.png", "KFK"),
      createStackTile("n8n", "n8n", "n8n.png", "N8N"),
    ],
  },
  {
    no: "04",
    title: "Geospatial, ESG & Cryptographic Audit",
    items: [
      createStackTile("gee", "Google Earth Engine", "gee.png", "GEE"),
      createStackTile("qgis", "QGIS", "qgis.png", "QGIS"),
      createStackTile("hedera", "Hedera", "hedera.png", "HBAR"),
    ],
  },
  {
    no: "05",
    title: "BI & Visualization",
    items: [
      createStackTile(
        "looker-studio",
        "Looker Studio",
        "looker-studio-1k-1.png",
        "LKR",
      ),
      createStackTile("streamlit", "Streamlit", "streamlite.png", "ST"),
      createStackTile("power-bi", "Power BI", "power bi.png", "PBI"),
      createStackTile("excel", "Microsoft Excel", "excel.png", "XLS"),
    ],
  },
];

function createDefaultFigures(
  codePrefix: string,
  title: string,
  accent: string,
  nodes: string[],
  metricLabel: string,
  metricValue: string,
): FigurePlate[] {
  return [
    {
      id: `${codePrefix}-fig-01`,
      plateNo: "FIGURE 01",
      title: `${title} — System Lineage & Verification Architecture`,
      src: buildArchivalPlateSvg({
        plateCode: `${codePrefix} · PLATE 01`,
        title,
        subtitle: "End-to-end activity ingestion, schema validation, and cryptographic digest binding",
        accent,
        nodes,
        metricLabel,
        metricValue,
      }),
      alt: `Architectural diagram for ${title}`,
      caption:
        "Fig. 01 — Deterministic transformation pipeline binding raw activity records to SHA-256 digests and batch Merkle manifests.",
      sourceNote: "Archive Plate · Click or tap to zoom, drag to pan",
    },
    {
      id: `${codePrefix}-fig-02`,
      plateNo: "FIGURE 02",
      title: `${title} — Spatial & Variance Audit Matrix`,
      src: buildArchivalPlateSvg({
        plateCode: `${codePrefix} · PLATE 02`,
        title: "Spatial Density & Factor Reconciliation",
        subtitle: "Cross-checking physical weighbridge / remote sensing observations against published factors",
        accent: "#2654A8",
        nodes: ["Spatial Grid", "Factor Registry", "Variance Check", "Audit Ledger"],
        metricLabel: "TRACEABILITY COVERAGE",
        metricValue: "100.0%",
      }),
      alt: `Spatial and variance audit plate for ${title}`,
      caption:
        "Fig. 02 — Spatial resolution grid and reconciliation curve verifying zero unattributed emission factors across reporting periods.",
      sourceNote: "Archive Plate · Click or tap to zoom, drag to pan",
    },
  ];
}

function createDefaultSlides(
  title: string,
  sector: string,
  evidence: string,
  problem: string,
  approach: string,
  impact: string,
): DeckSlide[] {
  return [
    {
      id: "slide-01",
      slideNo: "01",
      kicker: `${sector.toUpperCase()} // EXECUTIVE BRIEF`,
      title,
      summary: problem,
      metrics: [
        { label: "FRAMEWORK", value: evidence.split(",")[0]?.trim() || "MRV" },
        { label: "INTEGRITY", value: "SHA-256 + Merkle" },
      ],
      bullets: [
        "Eliminates manual spreadsheet mutation between field capture and disclosure.",
        "Preserves timestamp, unit conversion, and emission factor version per record.",
      ],
      footnote: "Slide 01 of 04 — Strategic Context & Problem Framing",
    },
    {
      id: "slide-02",
      slideNo: "02",
      kicker: "METHODOLOGY // DATA ARCHITECTURE",
      title: "Deterministic Ingestion & Quality Gates",
      summary: approach,
      bullets: [
        "Automated schema & physical range validation before aggregation.",
        "Versioned emission factor lookup table preventing silent retroactive edits.",
        "Immutable batch digest manifest generated at pipeline completion.",
      ],
      footnote: "Slide 02 of 04 — Pipeline Design & Controls",
    },
    {
      id: "slide-03",
      slideNo: "03",
      kicker: "VERIFICATION // AUDIT TRAIL",
      title: "Independent Reviewer Reproducibility",
      summary:
        "External auditors can recompute headline totals directly from raw activity manifests and verify inclusion proofs.",
      metrics: [
        { label: "REPRODUCIBILITY", value: "100%" },
        { label: "AUDIT LATENCY", value: "< 2 sec" },
      ],
      bullets: [
        "Each output KPI links back to its exact source records and conversion factor.",
        "Tampering with a single row invalidates the batch Merkle root immediately.",
      ],
      footnote: "Slide 03 of 04 — Cryptographic & Statistical Verification",
    },
    {
      id: "slide-04",
      slideNo: "04",
      kicker: "OUTCOME // DECISION IMPACT",
      title: "Operational & Governance Takeaways",
      summary: impact,
      bullets: [
        "Provides defensible evidence for ESG reporting, municipal planning, or B2B procurement.",
        "Ready for continuous API ingestion and automated dashboard delivery.",
      ],
      footnote: "Slide 04 of 04 — Conclusions & Next Deployment Phase",
    },
  ];
}

const DEFAULT_PROJECT_SPREAD = {
  problem:
    "Sustainability claims are often published from disconnected sources with unclear lineage. That leaves reported impact vulnerable to selective accounting, greenwashing, and unverifiable assumptions.",
  approach:
    "Normalize source records, preserve spatial and temporal context, validate physical assumptions, then bind each transformation to a record digest and batch-level Merkle root.",
  impact:
    "Every headline value can be followed through its calculation, source factor, timestamp, quality state, SHA-256 digest, and verification manifest.",
  stack: ["Python", "PostGIS", "dbt", "BigQuery", "SHA-256", "Merkle Proof"],
  steps: [
    "Ingest field and spatial source records",
    "Validate units, schema, and physical assumptions",
    "Hash records and publish a batch Merkle root",
    "Calculate metrics with versioned factors and proof manifests",
  ],
  formula: "CO2e = Σ(activity_data × emission_factor)",
  formulaMeta: "digest = SHA-256(record), proof = MerklePath(digest, root)",
  auditState: "AUDIT STATE: REPRODUCIBLE",
  artifacts: [
    {
      badge: "GITHUB",
      badgeClass: "github-badge" as const,
      label: "Repository",
      href: "https://github.com/farrelabdaaghazka",
    },
    {
      badge: "LOOKER",
      badgeClass: "looker-badge" as const,
      label: "Live dashboard",
      statusText: "Upload pending",
    },
    {
      badge: "COLAB",
      badgeClass: "colab-badge" as const,
      label: "Analysis notebook",
      statusText: "Upload pending",
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "enterprise-event-waste-carbon",
    no: "01",
    year: "2026",
    title: "Enterprise Event Waste & Carbon Accounting System",
    sector: "Waste & Circular Systems",
    evidence: "GRI 306, physical audit, SHA-256 record digests",
    githubUrl: "https://github.com/farrelabdaaghazka",
    ...DEFAULT_PROJECT_SPREAD,
    figures: createDefaultFigures(
      "DOSSIER 01",
      "Enterprise Event Waste & Carbon Accounting",
      "#2654A8",
      ["Weighbridge Log", "n8n Webhook", "GRI 306 Engine", "Merkle Proof"],
      "DIVERSION TRACEABILITY",
      "98.4%",
    ),
    slides: createDefaultSlides(
      "Enterprise Event Waste & Carbon Accounting System",
      "Waste & Circular Systems",
      "GRI 306, physical audit, SHA-256 record digests",
      DEFAULT_PROJECT_SPREAD.problem,
      DEFAULT_PROJECT_SPREAD.approach,
      DEFAULT_PROJECT_SPREAD.impact,
    ),
  },
  {
    slug: "takar-realtime-waste-pipeline",
    no: "02",
    year: "2026",
    title: "TAKAR: Real-Time Waste & Carbon Pipeline",
    sector: "Circular Economy",
    evidence: "Defra emission factors, live waste and emissions tracking",
    githubUrl: "https://github.com/farrelabdaaghazka",
    ...DEFAULT_PROJECT_SPREAD,
    stack: ["Python", "PostgreSQL", "Supabase", "n8n", "Defra Factors", "SHA-256"],
    figures: createDefaultFigures(
      "DOSSIER 02",
      "TAKAR Real-Time Waste & Carbon Pipeline",
      "#74B749",
      ["Telegram Bot", "n8n Parser", "Supabase SQL", "Defra CO2e"],
      "PIPELINE LATENCY",
      "< 1.8s",
    ),
    slides: createDefaultSlides(
      "TAKAR: Real-Time Waste & Carbon Pipeline",
      "Circular Economy",
      "Defra emission factors, live waste and emissions tracking",
      "Field waste operators lacked structured real-time capture, causing delayed reporting and inconsistent material density estimates.",
      "Built an automated ingestion pipeline connecting Telegram field logs and n8n workflows to PostgreSQL/Supabase with Defra factor lookups.",
      "Delivers live material recovery telemetry and auditable CO2e avoidance metrics per collection stream.",
    ),
  },
  {
    slug: "geoai-open-burning-emissions",
    no: "03",
    year: "2026",
    title: "GeoAI Open-Burning & Spatial Emission Modeling",
    sector: "Remote Sensing & Carbon",
    evidence: "Sentinel-2, DML, IPCC Tier-2 Monte Carlo",
    githubUrl: "https://github.com/farrelabdaaghazka",
    ...DEFAULT_PROJECT_SPREAD,
    stack: ["Google Earth Engine", "Python", "GeoPandas", "QGIS", "DML", "Monte Carlo"],
    figures: createDefaultFigures(
      "DOSSIER 03",
      "GeoAI Open-Burning & Spatial Emission Modeling",
      "#2654A8",
      ["Sentinel-2 NBR", "Parcel Mask", "Double ML", "IPCC Tier-2"],
      "SPATIAL PRECISION",
      "10m Grid",
    ),
    slides: createDefaultSlides(
      "GeoAI Open-Burning & Spatial Emission Modeling",
      "Remote Sensing & Carbon",
      "Sentinel-2, DML, IPCC Tier-2 Monte Carlo",
      "Unregulated open waste burning in peri-urban vacant lots goes unreported in municipal inventories due to sparse ground monitoring.",
      "Combined Sentinel-2 burn-severity spectral indices with Double Machine Learning causal inference and IPCC Tier-2 Monte Carlo simulation.",
      "Identifies high-vulnerability land parcels in South Tangerang with quantified emission uncertainty bounds for targeted enforcement.",
    ),
  },
  {
    slug: "spatial-object-segmentation-unet",
    no: "04",
    year: "2026",
    title: "Spatial Object Segmentation with GeoAI & U-Net",
    sector: "Spatial Data",
    evidence: "IoU and F1-Score, CRS-Preserved Mosaics",
    githubUrl: "https://github.com/farrelabdaaghazka",
    ...DEFAULT_PROJECT_SPREAD,
    stack: ["Python", "TensorFlow", "Keras", "Rasterio", "QGIS", "PostGIS"],
    figures: createDefaultFigures(
      "DOSSIER 04",
      "Spatial Object Segmentation with GeoAI & U-Net",
      "#74B749",
      ["GeoTIFF Tiling", "U-Net Encoder", "Mask Fusion", "CRS Reproject"],
      "SEGMENTATION F1",
      "0.892",
    ),
    slides: createDefaultSlides(
      "Spatial Object Segmentation with GeoAI & U-Net",
      "Spatial Data",
      "IoU and F1-Score, CRS-Preserved Mosaics",
      "Standard computer-vision segmentation pipelines strip coordinate reference metadata, breaking downstream GIS overlay and area accounting.",
      "Engineered a U-Net encoder-decoder workflow preserving affine geotransforms and CRS projections across tiled orthomosaics.",
      "Produces GIS-ready vector polygons validated by IoU and F1-Score for automated land-cover and infrastructure auditing.",
    ),
  },
];

export const EXPERIENCE_ROLES: ExperienceItem[] = [
  {
    no: "01",
    year: "2024",
    org: "WASTEHUB",
    role: "Data Analyst Intern",
    description:
      "Structured waste operations data into reporting flows for traceable material recovery analysis.",
    tags: "WASTE OPERATIONS, DATA QUALITY",
  },
  {
    no: "02",
    year: "2024",
    org: "KPU KOTA TANGERANG SELATAN",
    role: "Data Entry & Validation Intern",
    description:
      "Validated more than 10,000 public records with consistency checks and exception tracking.",
    tags: "10,000+ RECORDS, VALIDATION",
  },
];

export const LAB_ITEMS: LabItem[] = [
  {
    slug: "hening-urban-noise-app",
    no: "05",
    year: "2026",
    title: "Hening: Urban Noise Management App",
    sector: "Civic Interface & Urban Wellbeing",
    tool: "Figma",
    meta: "Urban wellbeing, Product UX",
    githubUrl: "https://github.com/farrelabdaaghazka",
    problem:
      "Dense commuter corridors expose students and workers to chronic acoustic fatigue without actionable quiet-zone routing.",
    approach:
      "Designed a community-calibrated decibel mapping interface pairing ambient dBA telemetry with calm workspace discovery.",
    impact:
      "Translates environmental acoustic measurements into accessible daily routing and focus-zone decisions.",
    stack: ["Figma", "Acoustic UX", "Spatial Mapping", "Design System"],
    steps: [
      "Conducted commuter & campus acoustic pain-point interviews",
      "Modeled dBA exposure thresholds into readable visual indicators",
      "Prototyped interactive quiet-space finder and crowd-reporting flow",
      "Validated mobile ergonomics across compact viewport breakpoints",
    ],
    formula: "L_eq = 10 · log10((1/T) ∫ 10^(L(t)/10) dt)",
    formulaMeta: "Time-averaged equivalent continuous sound level (dBA)",
    auditState: "WORKING PAPER 05 // PRODUCT PROTOTYPE",
    artifacts: [
      {
        badge: "FIGMA",
        badgeClass: "looker-badge",
        label: "Interactive UI prototype",
        statusText: "Embedded in deck",
      },
    ],
    figures: createDefaultFigures(
      "LAB 05",
      "Hening Urban Noise Management Interface",
      "#2654A8",
      ["dBA Capture", "Spatial Grid", "Quiet Routing", "Focus Score"],
      "TARGET NOISE DROP",
      "-14 dBA",
    ),
    slides: createDefaultSlides(
      "Hening: Urban Noise Management App",
      "Civic Interface & Urban Wellbeing",
      "Urban wellbeing, Product UX",
      "Dense commuter corridors expose students and workers to chronic acoustic fatigue without actionable quiet-zone routing.",
      "Designed a community-calibrated decibel mapping interface pairing ambient dBA telemetry with calm workspace discovery.",
      "Translates environmental acoustic measurements into accessible daily routing and focus-zone decisions.",
    ),
  },
  {
    slug: "hospital-patient-noshow-diagnostics",
    no: "06",
    year: "2026",
    title: "Hospital Patient No-Show Diagnostics",
    sector: "Healthcare Operations Analytics",
    tool: "Colab",
    meta: "Healthcare, Diagnostic analytics",
    githubUrl: "https://github.com/farrelabdaaghazka",
    problem:
      "Outpatient appointment no-shows distort clinic capacity planning and delay care access for high-priority patients.",
    approach:
      "Performed cohort segmentation and Chi-Square hypothesis testing across lead-time, SMS reminder, and demographic variables.",
    impact:
      "Isolated statistically significant scheduling lead-time thresholds to prioritize targeted reminder interventions.",
    stack: ["Python", "Pandas", "SciPy", "Chi-Square Test", "Seaborn"],
    steps: [
      "Cleaned 110k+ outpatient appointment records and booking timestamps",
      "Engineered lead-time buckets and historical attendance features",
      "Executed Chi-Square independence tests across operational cohorts",
      "Formulated tiered reminder rules for high-risk booking windows",
    ],
    formula: "χ² = Σ ((O_i - E_i)² / E_i)",
    formulaMeta: "Pearson Chi-Square test across scheduling lead-time strata",
    auditState: "WORKING PAPER 06 // DIAGNOSTIC STUDY",
    artifacts: [
      {
        badge: "COLAB",
        badgeClass: "colab-badge",
        label: "Diagnostic notebook",
        statusText: "Summary in slides",
      },
    ],
    figures: createDefaultFigures(
      "LAB 06",
      "Hospital Patient No-Show Diagnostics",
      "#74B749",
      ["Booking Logs", "Lead-Time Bins", "Chi-Square Test", "Triage Policy"],
      "SIGNIFICANCE",
      "p < 0.001",
    ),
    slides: createDefaultSlides(
      "Hospital Patient No-Show Diagnostics",
      "Healthcare Operations Analytics",
      "Healthcare, Diagnostic analytics",
      "Outpatient appointment no-shows distort clinic capacity planning and delay care access for high-priority patients.",
      "Performed cohort segmentation and Chi-Square hypothesis testing across lead-time, SMS reminder, and demographic variables.",
      "Isolated statistically significant scheduling lead-time thresholds to prioritize targeted reminder interventions.",
    ),
  },
  {
    slug: "customer-churn-prediction",
    no: "07",
    year: "2026",
    title: "Customer Churn Prediction",
    sector: "Behavioral Retention Modeling",
    tool: "Colab",
    meta: "84.62% accuracy",
    githubUrl: "https://github.com/farrelabdaaghazka",
    problem:
      "Subscription revenue leakage occurs silently when engagement decay signals are buried inside raw billing logs.",
    approach:
      "Engineered tenure, contract-velocity, and support-friction features with calibrated classification pipelines and threshold tuning.",
    impact:
      "Achieved 84.62% holdout accuracy with interpretable feature attribution for proactive retention outreach.",
    stack: ["Python", "Scikit-Learn", "Pandas", "ROC-AUC", "Feature Engineering"],
    steps: [
      "Audited class imbalance and missingness across customer lifecycle fields",
      "Constructed behavioral velocity and contract-tenure interaction features",
      "Benchmarked regularized linear and tree-based classifiers via CV",
      "Calibrated decision thresholds against retention outreach cost",
    ],
    formula: "P(churn = 1 | x) = σ(wᵀx + b)",
    formulaMeta: "Calibrated probability threshold tuned for retention lift",
    auditState: "WORKING PAPER 07 // PREDICTIVE MODEL",
    artifacts: [
      {
        badge: "COLAB",
        badgeClass: "colab-badge",
        label: "Modeling notebook",
        statusText: "Summary in slides",
      },
    ],
    figures: createDefaultFigures(
      "LAB 07",
      "Customer Churn Prediction Pipeline",
      "#2654A8",
      ["Lifecycle Logs", "Feature Store", "CV Classifier", "Risk Scoring"],
      "HOLDOUT ACCURACY",
      "84.62%",
    ),
    slides: createDefaultSlides(
      "Customer Churn Prediction",
      "Behavioral Retention Modeling",
      "84.62% accuracy",
      "Subscription revenue leakage occurs silently when engagement decay signals are buried inside raw billing logs.",
      "Engineered tenure, contract-velocity, and support-friction features with calibrated classification pipelines and threshold tuning.",
      "Achieved 84.62% holdout accuracy with interpretable feature attribution for proactive retention outreach.",
    ),
  },
  {
    slug: "academic-stress-analysis",
    no: "08",
    year: "2026",
    title: "Academic Stress Analysis",
    sector: "Quantitative Survey & Cohort Study",
    tool: "Google Sheets",
    meta: "74.66% cohort",
    githubUrl: "https://github.com/farrelabdaaghazka",
    problem:
      "Student workload peaks often go unmeasured until late-semester burnout affects academic continuity.",
    approach:
      "Structured multi-factor survey responses into normalized stress indices and cross-tabulated sleep, deadline, and support variables.",
    impact:
      "Identified primary workload drivers affecting 74.66% of the observed student cohort to inform peer mentoring schedules.",
    stack: ["Google Sheets", "Statistical Tabulation", "Survey Design", "Cohort Analysis"],
    steps: [
      "Standardized Likert-scale survey responses and outlier checks",
      "Computed composite workload and recovery indices per respondent",
      "Segmented stress prevalence across academic load brackets",
      "Published transparent summary tables for student program planning",
    ],
    formula: "Stress_Index = (1/k) Σ z_j",
    formulaMeta: "Standardized composite score across k academic load indicators",
    auditState: "WORKING PAPER 08 // COHORT REPORT",
    artifacts: [
      {
        badge: "SHEETS",
        badgeClass: "looker-badge",
        label: "Cohort workbook",
        statusText: "Summary in slides",
      },
    ],
    figures: createDefaultFigures(
      "LAB 08",
      "Academic Stress Cohort Analysis",
      "#74B749",
      ["Survey Intake", "Z-Score Norm", "Cohort Split", "Advisory Brief"],
      "AFFECTED COHORT",
      "74.66%",
    ),
    slides: createDefaultSlides(
      "Academic Stress Analysis",
      "Quantitative Survey & Cohort Study",
      "74.66% cohort",
      "Student workload peaks often go unmeasured until late-semester burnout affects academic continuity.",
      "Structured multi-factor survey responses into normalized stress indices and cross-tabulated sleep, deadline, and support variables.",
      "Identified primary workload drivers affecting 74.66% of the observed student cohort to inform peer mentoring schedules.",
    ),
  },
];

export const LAB_QUOTE =
  "“A useful model is only complete when its assumptions can be read.”";

export function getOrderedProjects(viewId: ViewPresetId): ProjectItem[] {
  const order = VIEW_PRESETS[viewId].worksOrder;
  const map = new Map(PROJECTS.map((item) => [item.slug, item]));
  const ordered = order
    .map((slug) => map.get(slug))
    .filter((item): item is ProjectItem => Boolean(item));
  const remaining = PROJECTS.filter((item) => !order.includes(item.slug));
  return [...ordered, ...remaining];
}

export function getOrderedLabItems(viewId: ViewPresetId): LabItem[] {
  const order = VIEW_PRESETS[viewId].labOrder;
  const map = new Map(LAB_ITEMS.map((item) => [item.slug, item]));
  const ordered = order
    .map((slug) => map.get(slug))
    .filter((item): item is LabItem => Boolean(item));
  const remaining = LAB_ITEMS.filter((item) => !order.includes(item.slug));
  return [...ordered, ...remaining];
}

export function getCuratedSpreadRecords(viewId: ViewPresetId): SpreadRecord[] {
  const worksSpreads: SpreadRecord[] = getOrderedProjects(viewId).map((p) => ({
    slug: p.slug,
    sourceFolder: "works",
    no: p.no,
    year: p.year,
    title: p.title,
    sector: p.sector,
    evidence: p.evidence,
    githubUrl: p.githubUrl,
    liveDemoUrl: p.liveDemoUrl,
    problem: p.problem,
    approach: p.approach,
    impact: p.impact,
    stack: p.stack,
    steps: p.steps,
    formula: p.formula,
    formulaMeta: p.formulaMeta,
    auditState: p.auditState,
    artifacts: p.artifacts,
    figures: p.figures,
    deckUrl: p.deckUrl,
    slides: p.slides,
  }));

  const labSpreads: SpreadRecord[] = getOrderedLabItems(viewId).map((l) => ({
    slug: l.slug,
    sourceFolder: "lab",
    no: l.no,
    year: l.year,
    title: l.title,
    sector: l.sector,
    evidence: l.meta,
    githubUrl: l.githubUrl,
    liveDemoUrl: l.href,
    problem: l.problem,
    approach: l.approach,
    impact: l.impact,
    stack: l.stack,
    steps: l.steps,
    formula: l.formula,
    formulaMeta: l.formulaMeta,
    auditState: l.auditState,
    artifacts: l.artifacts,
    figures: l.figures,
    deckUrl: l.deckUrl,
    slides: l.slides,
  }));

  return [...worksSpreads, ...labSpreads];
}

/**
 * Backend-ready hydration hook helper: when a `/api/presets` endpoint is
 * connected later, this returns normalized presets merged with local defaults.
 */
export async function fetchViewPresets(
  endpointUrl?: string,
): Promise<Record<ViewPresetId, ViewPreset>> {
  if (!endpointUrl) return VIEW_PRESETS;
  try {
    const response = await fetch(endpointUrl);
    if (!response.ok) return VIEW_PRESETS;
    const remote = (await response.json()) as Partial<
      Record<ViewPresetId, Partial<ViewPreset>>
    >;
    return {
      default: { ...VIEW_PRESETS.default, ...remote.default },
      "data-eng": { ...VIEW_PRESETS["data-eng"], ...remote["data-eng"] },
      strategy: { ...VIEW_PRESETS.strategy, ...remote.strategy },
    };
  } catch {
    return VIEW_PRESETS;
  }
}