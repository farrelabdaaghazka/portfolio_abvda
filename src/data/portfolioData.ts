import mark from "../assets/abda-mark.png";
import portrait from "../assets/farrel-portrait.jpg";
import sdg11 from "../assets/sdg-11.png";
import sdg13 from "../assets/sdg-13.webp";
import sdg9 from "../assets/sdg-9.jpg";
import type {
  DomainItem,
  DomainPillar,
  ExperienceItem,
  FolderTab,
  LabItem,
  MetadataField,
  ProfileData,
  ProjectItem,
  SdgItem,
  SocialLink,
  StackLogoGroup,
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
    no: "01",
    title: "Enterprise Event Waste & Carbon Accounting System",
    sector: "Waste & Circular Systems",
    evidence: "GRI 306, physical audit, SHA-256 record digests",
    githubUrl: "https://github.com/farrelabdaaghazka",
    ...DEFAULT_PROJECT_SPREAD,
  },
  {
    no: "02",
    title: "TAKAR: Real-Time Waste & Carbon Pipeline",
    sector: "Circular Economy",
    evidence: "Defra emission factors, live waste and emissions tracking",
    githubUrl: "https://github.com/farrelabdaaghazka",
    ...DEFAULT_PROJECT_SPREAD,
  },
  {
    no: "03",
    title: "GeoAI Open-Burning & Spatial Emission Modeling",
    sector: "Remote Sensing & Carbon",
    evidence: "Sentinel-2, DML, IPCC Tier-2 Monte Carlo",
    githubUrl: "https://github.com/farrelabdaaghazka",
    ...DEFAULT_PROJECT_SPREAD,
  },
  {
    no: "04",
    title: "Spatial Object Segmentation with GeoAI & U-Net",
    sector: "Spatial Data",
    evidence: "IoU and F1-Score, CRS-Preserved Mosaics",
    githubUrl: "https://github.com/farrelabdaaghazka",
    ...DEFAULT_PROJECT_SPREAD,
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
    no: "05",
    title: "Hening: Urban Noise Management App",
    tool: "Figma",
    meta: "Urban wellbeing, Product UX",
  },
  {
    no: "06",
    title: "Hospital Patient No-Show Diagnostics",
    tool: "Colab",
    meta: "Healthcare, Diagnostic analytics",
  },
  {
    no: "07",
    title: "Customer Churn Prediction",
    tool: "Colab",
    meta: "84.62% accuracy",
  },
  {
    no: "08",
    title: "Academic Stress Analysis",
    tool: "Google Sheets",
    meta: "74.66% cohort",
  },
];

export const LAB_QUOTE =
  "“A useful model is only complete when its assumptions can be read.”";
