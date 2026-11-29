import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

export type Accent = 'navy' | 'coral';

export const ACCENTS: Record<
  Accent,
  { card: string; header: string; badge: string; label: string }
> = {
  navy: {
    card: 'border-[#1E3A5F]/25',
    header: 'bg-[#EAF0F8]',
    badge: 'bg-[#1E3A5F]',
    label: 'text-[#1E3A5F]',
  },
  coral: {
    card: 'border-[#DE546A]/35',
    header: 'bg-[#FDF1F3]',
    badge: 'bg-[#B8354B]',
    label: 'text-[#B8354B]',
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
      className={`scroll-mt-24 overflow-hidden rounded-2xl border-2 bg-[#FFFCF7] shadow-xs ${colors.card}`}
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
              <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#13243C] sm:text-2xl">
                {title}
              </h2>
            </div>
          </div>
          {aside}
        </div>
        {intro && <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#33465F]">{intro}</div>}
      </div>
      <div className="p-5 sm:p-8">{children}</div>
    </section>
  );
}
