export type FolderId = "about" | "works" | "experience" | "lab";

export type ViewPresetId = "default" | "data-eng" | "strategy";

export interface FolderTab {
  id: FolderId;
  no: string;
  label: string;
}

export interface SocialLink {
  label: string;
  detail: string;
  href: string;
}

export interface SdgItem {
  id: string;
  code: string;
  src: string;
  alt: string;
}

export interface DomainItem {
  no: string;
  title: string;
  copy: string;
}

export interface DomainPillar {
  no: string;
  title: string;
  copy: string;
}

export interface StackItem {
  category: string;
  items: string;
}

export interface StackLogoTile {
  id: string;
  name: string;
  fileName: string;
  fallbackCode: string;
  src?: string;
}

export interface StackLogoGroup {
  no: string;
  title: string;
  items: StackLogoTile[];
}

export interface MetadataField {
  label: string;
  value: string;
}

export interface ArtifactLink {
  badge: string;
  badgeClass: "github-badge" | "looker-badge" | "colab-badge";
  label: string;
  href?: string;
  statusText?: string;
}

export interface FigurePlate {
  id: string;
  plateNo: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
  sourceNote?: string;
}

export interface DeckSlide {
  id: string;
  slideNo: string;
  kicker: string;
  title: string;
  summary: string;
  metrics?: { label: string; value: string }[];
  bullets: string[];
  footnote?: string;
}

export interface ProjectItem {
  slug: string;
  no: string;
  year: string;
  title: string;
  sector: string;
  evidence: string;
  githubUrl: string;
  liveDemoUrl?: string;
  problem: string;
  approach: string;
  impact: string;
  stack: string[];
  steps: string[];
  formula: string;
  formulaMeta: string;
  auditState: string;
  artifacts: ArtifactLink[];
  figures: FigurePlate[];
  deckUrl?: string;
  slides: DeckSlide[];
}

export interface ExperienceItem {
  no: string;
  year: string;
  org: string;
  role: string;
  description: string;
  tags: string;
}

export interface LabItem {
  slug: string;
  no: string;
  year: string;
  title: string;
  sector: string;
  tool: string;
  meta: string;
  href?: string;
  githubUrl?: string;
  problem: string;
  approach: string;
  impact: string;
  stack: string[];
  steps: string[];
  formula: string;
  formulaMeta: string;
  auditState: string;
  artifacts: ArtifactLink[];
  figures: FigurePlate[];
  deckUrl?: string;
  slides: DeckSlide[];
}

export interface SpreadRecord {
  slug: string;
  sourceFolder: "works" | "lab";
  no: string;
  year: string;
  title: string;
  sector: string;
  evidence: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  problem: string;
  approach: string;
  impact: string;
  stack: string[];
  steps: string[];
  formula: string;
  formulaMeta: string;
  auditState: string;
  artifacts: ArtifactLink[];
  figures: FigurePlate[];
  deckUrl?: string;
  slides: DeckSlide[];
}

export interface ViewPreset {
  id: ViewPresetId;
  shortLabel: string;
  label: string;
  editionStamp: string;
  editionNote: string;
  cvUrl: string;
  cvFileName: string;
  cvButtonLabel: string;
  worksOrder: string[];
  labOrder: string[];
}

export interface ProfileData {
  brandTitle: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  githubUrl: string;
  hook: string;
  statement: string;
  portraitSrc: string;
  portraitAlt: string;
  portraitCaption: string;
  markSrc: string;
  markAlt: string;
  introLabel: string;
}