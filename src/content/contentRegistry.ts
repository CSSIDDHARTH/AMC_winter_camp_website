import { WeekId } from '../config/campConfig';
import { ReleasedWeekContent } from './types';
import { week1CadContent } from './week1Cad';
import { week2RosContent } from './week2Ros';
import { week3ComponentsContent } from './week3Components';

/**
 * Content registry for released weeks.
 *
 * Unreleased weeks intentionally resolve to null so no confidential tasks,
 * instructions, assets, or submission URLs are bundled into production builds.
 * When releasing a week, import its Markdown/content module here and flip
 * `released: true` in `src/config/campConfig.ts`.
 */
const weekContentRegistry: Partial<Record<WeekId, ReleasedWeekContent>> = {
  1: week1CadContent,
  2: week2RosContent,
  3: week3ComponentsContent,
};

export function getWeekContent(weekId: WeekId): ReleasedWeekContent | null {
  return weekContentRegistry[weekId] ?? null;
}
