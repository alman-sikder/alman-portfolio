export type EraTheme =
  | "field-notebook"
  | "swiss-blueprint"
  | "alabaster-atelier"
  | "dark-telemetry";

export interface HeroData {
  name: string;
  roleLine: string;
  headline: string;
  subheadline: string;
  motto: string;
  bio: string;
  location: string;
  portraitPath: string;
  whatsappNumber: string;
  whatsappUrl: string;
  email: string;
  badges: string[];
  collarCard: {
    idCode: string;
    clearance: string;
    statusNote: string;
    quickFact: string;
  };
}

export interface ChapterMilestone {
  id: string;
  year: string;
  title: string;
  detail: string;
  tag: string;
}

export interface TourChapter {
  id: string;
  number: string;
  eraTheme: EraTheme;
  eyebrow: string;
  title: string;
  subtitle: string;
  summary: string;
  marginalia: string[];
  milestones: ChapterMilestone[];
}

export interface Venture {
  id: string;
  name: string;
  roleTag: string;
  funnelStage: "Top of Funnel" | "Core Engine" | "D2C Commerce" | "Advisory";
  platformUrl?: string;
  platformLabel?: string;
  communityUrl?: string;
  communityLabel?: string;
  investorCopy: {
    thesis: string;
    mechanics: string;
    signal: string;
  };
  studentCopy: {
    offer: string;
    outcome: string;
    format: string;
  };
}

export interface Publication {
  id: string;
  title: string;
  venue: string;
  contributions: string;
  summary: string;
  paperUrl?: string;
}

export interface HonorItem {
  id: string;
  title: string;
  award: string;
  scope: string;
  year: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  result: string;
  location: string;
}

export interface ClubItem {
  id: string;
  organization: string;
  position: string;
  period: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  title: string;
  affiliation: string;
  email: string;
}

export interface CapabilityItem {
  id: string;
  category:
    | "Research & Mentorship"
    | "DSAT / IELTS / Academic Tutoring"
    | "AI / ML & Automation"
    | "Weather & Drainage Systems"
    | "Business & Investor Consultancy";
  title: string;
  description: string;
  deliverables: string[];
  whatsappPrefill: string;
}

export interface LedgerPage {
  id: string;
  pageNumber: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  fieldNote: string;
}

export interface PredictorConfig {
  horizons: { id: string; label: string; note: string }[];
  constraints: { id: string; label: string; riskNote: string }[];
  pathways: { id: string; label: string; focusPillars: string[]; nextSteps: string[] }[];
}

export interface PortfolioData {
  updatedAt: string;
  hero: HeroData;
  chapters: TourChapter[];
  ventures: Venture[];
  publications: Publication[];
  honors: HonorItem[];
  education: EducationItem[];
  clubs: ClubItem[];
  references: ReferenceItem[];
  capabilities: CapabilityItem[];
  ledgerPages: LedgerPage[];
  predictor: PredictorConfig;
}
