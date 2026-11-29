import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

export type Accent = 'navy' | 'coral';

export const ACCENTS: Record<
  Accent,
  { card: string; header: string; badge: string; label: string }
> = {
  navy: {
    card: 'border-[color:var(--border-1e3a5f)]/25',
    header: 'bg-[color:var(--bg-eaf0f8)]',
    badge: 'bg-[color:var(--bg-1e3a5f)]',
    label: 'text-[color:var(--text-1e3a5f)]',
  },
  coral: {
    card: 'border-[#DE546A]/35',
    header: 'bg-[color:var(--bg-fdf1f3)]',
    badge: 'bg-[#B8354B]',
    label: 'text-[color:var(--text-b8354b)]',
  },
};

interface SectionCardProps {
  id: string;
  icon: LucideIcon;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  accent?: Accent;
  children: ReactNode;
}

/** Card with a tinted header band, shared by the setup page sections. */
export function SectionCard({
  id,
  icon: Icon,
  eyebrow,
  title,
  intro,
  aside,
  accent = 'navy',
  children,
}: SectionCardProps) {
  const colors = ACCENTS[accent];
  return (
    <section
      id={id}
      className={`scroll-mt-24 overflow-hidden rounded-2xl border-2 bg-[color:var(--bg-fffcf7)] shadow-xs ${colors.card}`}
    >
      <div className={`px-5 py-5 sm:px-8 ${colors.header}`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[#FFFCF7] ${colors.badge}`}
            >
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className={`font-mono text-xs font-semibold tracking-wider ${colors.label}`}>
                {eyebrow}
              </p>
              <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[color:var(--text-13243c)] sm:text-2xl">
                {title}
              </h2>
            </div>
          </div>
          {aside}
        </div>
        {intro && <div className="mt-3 space-y-2 text-sm leading-relaxed text-[color:var(--text-33465f)]">{intro}</div>}
      </div>
      <div className="p-5 sm:p-8">{children}</div>
    </section>
  );
}
