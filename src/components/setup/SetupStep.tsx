import { ReactNode } from 'react';
import { Check, LucideIcon } from 'lucide-react';
import { Accent, ACCENTS } from './SectionCard';

interface SetupStepProps {
  id: string;
  stepNumber: string;
  heading: string;
  subheading: string;
  icon: LucideIcon;
  accent?: Accent;
  completed?: boolean;
  isLast?: boolean;
  children: ReactNode;
}

export function SetupStep({
  id,
  stepNumber,
  heading,
  subheading,
  icon: Icon,
  accent = 'navy',
  completed = false,
  isLast = false,
  children,
}: SetupStepProps) {
  const colors = ACCENTS[accent];
  return (
    <section id={id} className="relative scroll-mt-24 sm:pl-14">
      {/* Vertical Connecting Line (hidden on phones to give the cards full width) */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="absolute top-11 -bottom-10 left-[19px] hidden w-0.5 bg-[color:var(--bg-cbd8ea)] sm:block"
        />
      )}

      {/* Numbered Progression Marker */}
      <div
        aria-hidden="true"
        className={`absolute top-5 left-0 hidden h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-sm font-bold tabular-nums transition-colors sm:flex ${
          completed
            ? 'border-[#2F7D4F] bg-[#2F7D4F] text-[#FFFCF7]'
            : 'border-[#DE546A] bg-[color:var(--bg-fffcf7)] text-[color:var(--text-1e3a5f)]'
        }`}
      >
        {completed ? <Check className="h-4 w-4" /> : stepNumber}
      </div>

      {/* Step Card Container */}
      <div
        className={`overflow-hidden rounded-2xl border-2 bg-[color:var(--bg-fffcf7)] shadow-xs ${
          completed ? 'border-[color:var(--border-a9cdb5)]' : colors.card
        }`}
      >
        <div
          className={`flex items-start gap-4 px-5 py-5 sm:px-8 ${
            completed ? 'bg-[color:var(--bg-f0f8f2)]' : colors.header
          }`}
        >
          <span
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[#FFFCF7] ${
              completed ? 'bg-[#2F7D4F]' : colors.badge
            }`}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className={`font-mono text-xs font-semibold tracking-wider ${colors.label}`}>
                STEP {stepNumber} · {subheading}
              </p>
              {completed && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#2F7D4F] px-2.5 py-0.5 text-xs font-semibold text-[#FFFCF7]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Verified
                </span>
              )}
            </div>
            <h2 className="font-display mt-1 text-xl font-extrabold tracking-[-0.02em] text-balance text-[color:var(--text-13243c)] sm:text-2xl">
              {stepNumber} — {heading}
            </h2>
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-8">{children}</div>
      </div>
    </section>
  );
}
