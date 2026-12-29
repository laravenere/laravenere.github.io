export type Language = 'en' | 'es';
export type Localized = Readonly<Record<Language, string>>;

export const localize = (en: string, es: string): Localized => ({ en, es });

export interface Resource {
  label: Localized;
  href: string;
  download?: boolean;
}

export interface PortfolioImage {
  src: string;
  alt: Localized;
  caption?: Localized;
  width: number;
  height: number;
}

export interface Profile {
  email?: string;
  cv?: Resource;
  portrait?: PortfolioImage;
  github: string;
  linkedin: string;
}

export interface Initiative extends Omit<Project, 'category' | 'summary'> {
  description: Localized;
}

export interface Experience {
  company: string;
  domain: Localized;
  role: Localized;
  dates: Localized;
  summary: Localized;
  contributions: readonly Localized[];
  technologies: readonly (string | Localized)[];
  initiatives?: readonly Initiative[];
}

export interface EngineeringOverview {
  approachTitle?: Localized;
  stepLayout?: 'linear';
  returnLabel?: Localized;
  stackTitle?: Localized;
  steps?: readonly { label: Localized; description: Localized }[];
  contributionsTitle?: Localized;
  contributions?: readonly { label: Localized; icon: string }[];
  functionalAreas?: readonly Localized[];
  stack: readonly (string | Localized)[];
}

export interface ThesisDetail {
  institution: string;
  solution: Localized;
  results: Localized;
  workflow: {
    sources: readonly Localized[];
    requests: Localized;
    worklist: Localized;
    capabilities: readonly Localized[];
  };
  engineering: EngineeringOverview;
  presentation?: {
    title: Localized;
    files: Readonly<Record<Language, { pdf: string; cover: string }>>;
  };
}

export interface SentimentStudy {
  engineering: EngineeringOverview;
}

export interface EcommerceDetail {
  engineering: EngineeringOverview;
  demonstrations: readonly {
    title: Localized;
    description: Localized;
    url: string;
    thumbnail: PortfolioImage;
  }[];
  report: { view: string; download: string };
  sourceCode?: string;
}

export interface AllocationStudy {
  pruning: { exhaustive: number; pruned: number; passed: number };
  heuristic: { pruned: number; heuristic: number; passed: number; students: number; threshold: number };
}

export interface Project {
  id: string;
  title: Localized;
  shortTitle?: Localized;
  category: Localized;
  summary: Localized;
  problem?: Localized;
  approach?: Localized;
  engineering?: EngineeringOverview;
  thesisDetail?: ThesisDetail;
  sentimentStudy?: SentimentStudy;
  ecommerceDetail?: EcommerceDetail;
  compilerDetail?: EngineeringOverview;
  spellCheckerDetail?: EngineeringOverview;
  allocationStudy?: AllocationStudy;
  mipsDetail?: EngineeringOverview;
  chatbotDetail?: EngineeringOverview;
  huffmanDetail?: EngineeringOverview;
  originalTitle?: string;
  topics?: readonly (Localized | string)[];
  status?: Localized;
  image?: PortfolioImage;
  capabilities?: readonly Localized[];
  screenshots?: readonly PortfolioImage[];
  resources?: readonly Resource[];
}

export interface Credential {
  title: Localized;
  detail: Localized;
  originalTitle?: string;
  resources?: readonly Resource[];
}

export interface Skill {
  name: Localized | string;
  months: number;
  atLeast?: boolean;
}

export interface SkillGroup {
  title: Localized;
  academic?: readonly Localized[];
  items: readonly Skill[];
}
