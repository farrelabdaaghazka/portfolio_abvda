export type FolderId = "about" | "works" | "experience" | "lab";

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

export interface ProjectItem {
  no: string;
  title: string;
  sector: string;
  evidence: string;
  githubUrl: string;
  problem: string;
  approach: string;
  impact: string;
  stack: string[];
  steps: string[];
  formula: string;
  formulaMeta: string;
  auditState: string;
  artifacts: ArtifactLink[];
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
  no: string;
  title: string;
  tool: string;
  meta: string;
  href?: string;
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
