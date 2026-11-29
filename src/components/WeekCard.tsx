import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WeekConfig } from '../config/campConfig';
import { StatusBadge } from './StatusBadge';
import { WeekSchematic } from './WeekSchematic';

interface WeekCardProps {
  week: WeekConfig;
  waypointLabel?: string;
}

export function WeekCard({ week, waypointLabel }: WeekCardProps) {
  return (
    <Link
      to={`/week/${week.id}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-6 shadow-sm shadow-[#13243C]/5 transition-colors duration-150 hover:border-[#DE546A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[color:var(--text-1e3a5f)] tabular-nums">
            {waypointLabel && (
              <>
                <span className="text-[color:var(--text-b8354b)]">{waypointLabel}</span>
                <span aria-hidden="true" className="text-[#D4CCB8]">·</span>
              </>
            )}
            <span>WEEK 0{week.id}</span>
          </div>
          <StatusBadge released={week.released} />
        </div>

        <div className="theme-line-art mb-5 overflow-hidden rounded-lg border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] p-2">
          <WeekSchematic weekId={week.id} />
        </div>

        <h3 className="font-display text-lg font-bold tracking-tight text-[color:var(--text-13243c)] transition-colors group-hover:text-[color:var(--text-b8354b)] sm:text-xl">
          {week.roadmapTitle}
        </h3>

        <p className="mt-1 font-mono text-xs font-medium text-[color:var(--text-b8354b)]">
          {week.dateRange}
        </p>

        <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-4b5e77)]">
          {week.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[color:var(--border-efe9dc)] pt-4 text-xs font-semibold text-[color:var(--text-1e3a5f)] transition-colors group-hover:text-[color:var(--text-b8354b)]">
        <span>{week.released ? 'Open Week Module' : 'View Release Status'}</span>
        <ArrowRight
          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
