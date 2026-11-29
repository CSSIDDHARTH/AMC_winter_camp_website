import { Lock, CheckCircle2 } from 'lucide-react';

interface StatusBadgeProps {
  released: boolean;
  className?: string;
}

export function StatusBadge({ released, className = '' }: StatusBadgeProps) {
  if (released) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded border border-[color:var(--border-1e3a5f)]/30 bg-[color:var(--bg-1e3a5f)]/8 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[color:var(--text-1e3a5f)] whitespace-nowrap shrink-0 ${className}`}
      >
        <CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--text-1e3a5f)]" aria-hidden="true" />
        <span>RELEASED</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border border-[color:var(--border-ddd4bf)] bg-[color:var(--bg-f8f5ee)] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[color:var(--text-33465f)] whitespace-nowrap shrink-0 ${className}`}
    >
      <Lock className="h-3.5 w-3.5 text-[color:var(--text-b8354b)]" aria-hidden="true" />
      <span>NOT RELEASED</span>
    </span>
  );
}
