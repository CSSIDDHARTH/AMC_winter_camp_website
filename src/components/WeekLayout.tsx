import { Link, NavLink } from 'react-router-dom';
import { ArrowLeft, BookOpen, ClipboardList, Send } from 'lucide-react';
import { WeekConfig, WeekSection } from '../config/campConfig';
import { StatusBadge } from './StatusBadge';
import { ReleasedWeekContent } from '../content/types';
import { InstructionsPage } from './InstructionsPage';
import { TaskPage } from './TaskPage';
import { SubmissionPage } from './SubmissionPage';

interface WeekLayoutProps {
  week: WeekConfig;
  section: WeekSection;
  content: ReleasedWeekContent | null;
}

const TABS: { key: WeekSection; label: string; icon: typeof BookOpen }[] = [
  { key: 'instructions', label: 'Instructions', icon: BookOpen },
  { key: 'tasks', label: 'Tasks', icon: ClipboardList },
  { key: 'submission', label: 'Submission', icon: Send },
];

export function WeekLayout({ week, section, content }: WeekLayoutProps) {
  return (
    <div className="min-h-[calc(100vh-12rem)] bg-[color:var(--bg-f8f5ee)]">
      <div className="border-b border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)]">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[color:var(--text-5a6c84)] transition-colors hover:text-[color:var(--text-b8354b)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold tracking-wider text-[color:var(--text-b8354b)]">
                WEEK 0{week.id} <span className="text-[color:var(--text-c8bfa8)]">·</span>{' '}
                <span className="text-[color:var(--text-5a6c84)]">{week.dateRange}</span>
              </p>
              <h1 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[color:var(--text-13243c)] sm:text-4xl">
                {week.title}
              </h1>
              <p className="max-w-2xl text-sm text-[color:var(--text-4b5e77)]">{week.description}</p>
            </div>
            <StatusBadge released={week.released} />
          </div>

          <nav aria-label={`Week ${week.id} sections`} className="mt-8 flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <NavLink
                  key={tab.key}
                  to={`/week/${week.id}/${tab.key}`}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'border-[color:var(--border-f3c5ce)] bg-[color:var(--bg-fdf1f3)] text-[color:var(--text-b8354b)]'
                        : 'border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] text-[color:var(--text-4b5e77)] hover:border-[#DE546A]/60 hover:text-[color:var(--text-13243c)]'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {section === 'instructions' && <InstructionsPage content={content?.instructions ?? null} />}
        {section === 'tasks' && <TaskPage content={content?.tasks ?? null} />}
        {section === 'submission' && <SubmissionPage content={content?.submission ?? null} />}
      </div>
    </div>
  );
}
