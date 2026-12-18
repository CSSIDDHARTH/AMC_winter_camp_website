import { WeekId } from '../config/campConfig';

export interface DownloadableResource {
  label: string;
  description?: string;
  href: string;
  fileType?: string;
}

export interface EmbeddedVideo {
  title: string;
  embedUrl: string;
  caption?: string;
}

export type GuideIcon =
  | 'setup'
  | 'learn'
  | 'practise'
  | 'build'
  | 'check'
  | 'sketch'
  | 'extrude'
  | 'cut'
  | 'fillet'
  | 'revolve'
  | 'shell'
  | 'sweep'
  | 'pattern'
  | 'text'
  | 'assembly'
  | 'terminal'
  | 'vision'
  | 'tune'
  | 'code';

/** Structured, visual layout for the Instructions tab. Text accepts inline Markdown. */
export interface InstructionsGuide {
  intro: string;
  journey: {
    icon: GuideIcon;
    title: string;
    text: string;
    /** Section id on this page. Omit to link to the Tasks tab. */
    anchor?: string;
  }[];
  /** Leave out for a week that needs no software. */
  installation?: { text: string; linkLabel: string; linkUrl: string; footnote: string };
  /** Leave out when there is nothing to check first. */
  prerequisites?: { intro: string; items: string[] };
  tutorials: {
    /** Defaults to the video tutorial heading. */
    heading?: string;
    intro: string;
    /** Leave `url` blank until the material is ready; the card shows "coming soon". */
    items: { software: string; tag: string; title: string; url: string; icon?: GuideIcon }[];
    /** A second group shown below the main cards, such as slides from a live session. */
    sessionMaterials?: {
      heading: string;
      intro: string;
      items: { software: string; tag: string; title: string; url: string; icon?: GuideIcon }[];
    };
  };
  practice: {
    items: { when: string; detail?: string; text: string; taskSlug?: string }[];
    reminder: string;
  };
  tools: {
    intro: string;
    items: { icon: GuideIcon; name: string; alias?: string; use: string }[];
  };
  explore?: { intro: string; links: { label: string; url: string }[] };
  workflow: {
    intro: string;
    steps: { title: string; text: string }[];
    checks: string[];
  };
  /** Leave out until there are known problems to list. */
  troubleshooting?: { items: { problem: string; fix: string }[]; help: string };
}

export interface WeekInstructionsContent {
  /** When provided, replaces the Markdown sections with the visual layout. */
  guide?: InstructionsGuide;
  overviewMarkdown: string;
  prerequisitesMarkdown: string;
  softwareInstallationMarkdown: string;
  learningResourcesMarkdown: string;
  proceduresMarkdown: string;
  troubleshootingMarkdown: string;
  downloads?: DownloadableResource[];
  videos?: EmbeddedVideo[];
}

export interface SubtaskContent {
  /** Word on the badge above the code. Defaults to "Task". */
  prefix?: string;
  code: string;
  title: string;
  steps: string[];
}

/** Text fields accept inline Markdown: **bold** and links. */
export interface TaskPageContent {
  /** URL segment: /week/:weekId/tasks/:slug */
  slug: string;
  label: string;
  title: string;
  isOptional: boolean;
  deadline?: { short: string; full: string };
  deliverables?: string[];
  notice?: string;
  skills: string[];
  summary: string;
  subtasks: SubtaskContent[];
  designNotes: string[];
  hints: string;
  selfCheck: string[];
  images?: { src: string; alt: string }[];
  /** Targets or limits shown under the sub-tasks. */
  targets?: { title: string; markdown: string };
  /** External reference material, such as the full task sheet. */
  resources?: { label: string; url: string }[];
}

export interface WeekTasksContent {
  objectivesMarkdown: string;
  problemStatementsMarkdown: string;
  /** When provided, each task gets its own page with a switcher in the Tasks tab. */
  taskPages?: TaskPageContent[];
  requirementsMarkdown: string;
  expectedOutputsMarkdown: string;
  evaluationCriteriaMarkdown: string;
  downloads?: DownloadableResource[];
}

export interface TaskSubmissionForm {
  label: string;
  title: string;
  /** Leave out until announced. */
  deadline?: string;
  /** Leave out when answers are not uploaded in a folder. */
  folderName?: string;
  /** Leave blank until the form is ready. */
  url: string;
}

export interface WeekSubmissionContent {
  /** One form per task. When provided, replaces the single form and deadline block. */
  taskForms?: TaskSubmissionForm[];
  guidelinesMarkdown: string;
  requiredDeliverables: string[];
  deadlineText: string;
  formUrl: string;
  notesMarkdown?: string;
}

export interface ReleasedWeekContent {
  weekId: WeekId;
  instructions: WeekInstructionsContent;
  tasks: WeekTasksContent;
  submission: WeekSubmissionContent;
}

export interface LeaderboardEntry {
  rank: number;
  participantName: string;
  identifier?: string;
  weekScores: Partial<Record<WeekId, number>>;
  totalScore: number;
}
