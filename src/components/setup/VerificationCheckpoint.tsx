import { useState } from 'react';
import { Check, CheckSquare, Copy, ShieldCheck, Square } from 'lucide-react';

interface VerificationCheckpointProps {
  title: string;
  criteria: string;
  checkboxLabel: string;
  checked: boolean;
  onToggle: () => void;
  command?: string;
  commandExplanation?: string;
  commandCaveat?: string;
}

export function VerificationCheckpoint({
  title,
  criteria,
  checkboxLabel,
  checked,
  onToggle,
  command,
  commandExplanation,
  commandCaveat,
}: VerificationCheckpointProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!command) return;
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-[color:var(--border-a9cdb5)] bg-[color:var(--bg-f0f8f2)] p-5 sm:p-6">
      <div className="space-y-3">
        <p className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[color:var(--text-1f5133)] uppercase">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          Verification Check
        </p>
        <h3 className="font-display text-base font-bold text-[color:var(--text-13243c)] sm:text-lg">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[color:var(--text-33465f)] whitespace-pre-line">
          {criteria}
        </p>

        {command && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#243B5C] bg-[color:var(--bg-13243c)] px-4 py-2.5 text-[#FFFCF7]">
              <code className="font-mono text-xs sm:text-sm text-[#F8F5EE] overflow-x-auto">
                {command}
              </code>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy command ${command}`}
                className="inline-flex items-center gap-1.5 rounded border border-[#2B466B] bg-[#1B314F] px-2.5 py-1 font-mono text-[11px] font-medium text-[#F8F5EE] transition-colors hover:border-[#DE546A] hover:text-[#F48B9B] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DE546A]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F48B9B]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            {commandExplanation && (
              <p className="text-xs leading-relaxed text-[color:var(--text-4b5e77)]">
                {commandExplanation}
              </p>
            )}
            {commandCaveat && (
              <p className="text-xs font-medium text-[color:var(--text-b8354b)]">
                {commandCaveat}
              </p>
            )}
          </div>
        )}

        <div className="pt-3 border-t border-[color:var(--border-cfe3d5)]">
          <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            onClick={onToggle}
            className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] ${
              checked
                ? 'border-[#2F7D4F] bg-[color:var(--bg-fffcf7)] text-[color:var(--text-13243c)] ring-1 ring-[#2F7D4F]'
                : 'border-[color:var(--border-cfe3d5)] bg-[color:var(--bg-fffcf7)] text-[color:var(--text-33465f)] hover:border-[#2F7D4F]'
            }`}
          >
            {checked ? (
              <CheckSquare className="h-5 w-5 shrink-0 text-[color:var(--text-2f7d4f)]" aria-hidden="true" />
            ) : (
              <Square className="h-5 w-5 shrink-0 text-[color:var(--text-7a8799)]" aria-hidden="true" />
            )}
            <span>{checkboxLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
