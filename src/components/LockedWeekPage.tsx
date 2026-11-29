import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Lock } from 'lucide-react';
import { PreCampConfig, WeekConfig, WeekSection } from '../config/campConfig';
import { StatusBadge } from './StatusBadge';

interface LockedWeekPageProps {
  week?: WeekConfig;
  preCamp?: PreCampConfig;
  requestedSection?: WeekSection;
}

const SECTION_LABELS: Record<WeekSection, string> = {
  instructions: 'Instructions',
  tasks: 'Tasks',
  submission: 'Submission',
};

export function LockedWeekPage({ week, preCamp, requestedSection }: LockedWeekPageProps) {
  const headerCode = week
    ? `WEEK 0${week.id} — ${week.title.toUpperCase()}`
    : preCamp
      ? `${preCamp.title.toUpperCase()} — ${preCamp.dateLabel.toUpperCase()}`
      : 'MODULE';

  const dateInfo = week ? week.dateRange : preCamp ? preCamp.shortDateLabel : undefined;

  const descriptionText = preCamp
    ? 'The setup overview and installation guides for the Pre-Camp Setup phase have not been released yet. Stay tuned for the official announcement.'
    : 'The instructions, tasks, and submission details for this week have not been released yet. Stay tuned for the official announcement.';

  return (
    <section className="flex min-h-[calc(100vh-12rem)] items-center justify-center bg-[color:var(--bg-f8f5ee)] px-4 py-16 sm:px-6 lg:px-8 blueprint-grid">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl rounded-2xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-8 text-center shadow-xs sm:p-12"
      >
        <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
          <span className="font-mono text-xs font-semibold tracking-wider text-[color:var(--text-1e3a5f)]">
            {headerCode}
          </span>
          {dateInfo && (
            <>
              <span aria-hidden="true" className="text-[#D4CCB8]">·</span>
              <span className="font-mono text-xs text-[color:var(--text-5a6c84)]">{dateInfo}</span>
            </>
          )}
          {requestedSection && (
            <>
              <span aria-hidden="true" className="text-[#D4CCB8]">·</span>
              <span className="font-mono text-xs text-[color:var(--text-5a6c84)]">
                {SECTION_LABELS[requestedSection]}
              </span>
            </>
          )}
        </div>

        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl border border-[color:var(--border-f3c5ce)] bg-[color:var(--bg-fdf1f3)]">
          <Lock className="h-8 w-8 text-[color:var(--text-b8354b)]" aria-hidden="true" />
        </div>

        <div className="mb-4 flex justify-center">
          <StatusBadge released={false} />
        </div>

        <h1 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-[color:var(--text-13243c)] sm:text-4xl text-balance">
          Not Released <span className="text-[color:var(--text-b8354b)]">Yet</span>
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-[color:var(--text-4b5e77)] sm:text-base">
          {descriptionText}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[color:var(--bg-1e3a5f)] px-5 py-2.5 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#B8354B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
