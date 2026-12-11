export type WeekId = 1 | 2 | 3;

export type WeekSection = 'instructions' | 'tasks' | 'submission';

export interface PreCampConfig {
  title: string;
  subtitle: string;
  description: string;
  startDate: string;
  endDate: string;
  dateLabel: string;
  shortDateLabel: string;
  released: boolean;
}

export interface WeekConfig {
  id: WeekId;
  title: string;
  shortTitle: string;
  releaseDate: string;
  endDate: string;
  dateRange: string;
  released: boolean;
  roadmapTitle: string;
  description: string;
}

export interface CampSchedule {
  campTitle: string;
  campTagline: string;
  campDateRange: string;
  campDurationLabel: string;
  preCampHeroNote: string;
  footerLabel: string;
}

export interface CampConfig {
  preCamp: PreCampConfig;
  weeks: Record<WeekId, WeekConfig>;
  leaderboardReleased: boolean;
}

export const campSchedule: CampSchedule = {
  campTitle: 'AMC WINTER CAMP 2026',
  campTagline: 'Your First Flight Into Innovation.',
  campDateRange: 'December 3–24, 2026',
  campDurationLabel: '22 days',
  preCampHeroNote: 'Pre-Camp Software Setup: December 1–2',
  footerLabel: 'AMC Winter Camp 2026 (December 3–24, 2026)',
};

export const campConfig: CampConfig = {
  preCamp: {
    title: 'Pre-Camp Setup',
    subtitle: 'Get Ready for Your First Flight',
    description:
      'Before the Winter Camp officially begins, participants are expected to install and configure the required software. This two-day preparation phase ensures that everyone is ready to begin the hands-on learning modules from December 3.',
    startDate: '2026-12-01',
    endDate: '2026-12-02',
    dateLabel: 'December 1–2, 2026',
    shortDateLabel: 'till Dec 2, 2026',
    released: true,
  },
  weeks: {
    1: {
      id: 1,
      title: 'Computer-Aided Design',
      shortTitle: 'CAD',
      releaseDate: '2026-12-03',
      endDate: '2026-12-10',
      dateRange: 'December 3–10, 2026',
      released: true,
      roadmapTitle: 'Week 1 — Computer-Aided Design (CAD)',
      description:
        'Introduction to 3D modelling, parametric design, mechanical components and assemblies.',
    },
    2: {
      id: 2,
      title: 'ROS 2',
      shortTitle: 'ROS 2',
      releaseDate: '2026-12-11',
      endDate: '2026-12-17',
      dateRange: 'December 11–17, 2026',
      released: true,
      roadmapTitle: 'Week 2 — ROS 2',
      description:
        'Introduction to robotics software, ROS nodes, topics, communication, simulation and control.',
    },
    3: {
      id: 3,
      title: 'Component Selection',
      shortTitle: 'Component Selection',
      releaseDate: '2026-12-18',
      endDate: '2026-12-24',
      dateRange: 'December 18–24, 2026',
      released: false,
      roadmapTitle: 'Week 3 — Component Selection',
      description:
        'Understanding and selecting engineering components, with a focus on UAV systems, component compatibility and design trade-offs.',
    },
  },
  leaderboardReleased: false,
};

export const WEEK_IDS: WeekId[] = [1, 2, 3];

export function isValidWeekId(value: string | undefined): value is `${WeekId}` {
  return value === '1' || value === '2' || value === '3';
}
