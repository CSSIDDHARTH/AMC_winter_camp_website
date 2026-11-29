import { ExternalLink, FileText } from 'lucide-react';

interface InstallationGuideLinkProps {
  label: string;
  url: string;
  variant?: 'primary' | 'secondary';
}

export function InstallationGuideLink({
  label,
  url,
  variant = 'primary',
}: InstallationGuideLinkProps) {
  const styles =
    variant === 'primary'
      ? 'bg-[color:var(--bg-1e3a5f)] text-[#FFFCF7] hover:bg-[#B8354B] shadow-xs'
      : 'border border-[color:var(--border-1e3a5f)]/25 bg-[color:var(--bg-f8f5ee)] text-[color:var(--text-1e3a5f)] hover:border-[#DE546A] hover:bg-[color:var(--bg-fdf1f3)] hover:text-[color:var(--text-b8354b)]';

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex w-full items-center justify-between gap-3 rounded-xl px-5 py-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] focus-visible:ring-offset-2 sm:inline-flex sm:w-auto sm:justify-start ${styles}`}
    >
      <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
