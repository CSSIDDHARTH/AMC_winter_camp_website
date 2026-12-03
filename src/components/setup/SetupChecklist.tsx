import { CheckCircle2, CheckSquare, ClipboardCheck, RotateCcw, Square } from 'lucide-react';
import { SectionCard } from './SectionCard';

export const FINAL_CHECKLIST_ITEMS = [
  'I have installed SolidWorks or Fusion 360.',
  'I can create and save a simple CAD model.',
  'I have prepared my Ubuntu 22.04 environment.',
  'I can open the Ubuntu terminal and run basic commands.',
  'I have installed ROS 2 Humble.',
  'I have completed the ROS 2 verification steps.',
  'I have installed and tested the required Gazebo simulator.',
] as const;

interface SetupChecklistProps {
  checkedItems: boolean[];
  onToggleItem: (index: number) => void;
  onReset: () => void;
}

export function SetupChecklist({
  checkedItems,
  onToggleItem,
  onReset,
}: SetupChecklistProps) {
  const totalCount = FINAL_CHECKLIST_ITEMS.length;
  const completedCount = checkedItems.filter(Boolean).length;
  const allCompleted = completedCount === totalCount;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <SectionCard
      id="final-checklist"
      icon={ClipboardCheck}
      eyebrow="FINAL SETUP CHECKLIST"
      title={
        <>
          Ready for <span className="text-[color:var(--text-b8354b)]">Winter Camp?</span>
        </>
      }
      intro={<p>Before December 3, make sure you have completed the following preparations.</p>}
      aside={
        <button
          type="button"
          onClick={onReset}
          disabled={completedCount === 0}
          className="inline-flex items-center gap-1.5 rounded-md border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] px-3 py-1.5 text-xs font-medium text-[color:var(--text-33465f)] transition-colors hover:border-[#DE546A] hover:text-[color:var(--text-b8354b)] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Checklist</span>
        </button>
      }
    >
      {/* Progress Bar */}
      <div>
        <div className="mb-2 flex items-end justify-between gap-3">
          <span className="font-mono text-xs font-semibold text-[color:var(--text-1e3a5f)] tabular-nums">
            {completedCount} of {totalCount} checks completed
          </span>
          <span className="font-display text-2xl font-extrabold text-[color:var(--text-2f7d4f)] tabular-nums">
            {progressPercent}%
          </span>
        </div>
        <div aria-hidden="true" className="h-3 w-full overflow-hidden rounded-full bg-[color:var(--bg-efe9dc)]">
          <div
            className="h-full rounded-full bg-[#2F7D4F] transition-[width] duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Interactive Checklist Items */}
      <ul className="mt-6 space-y-2.5">
        {FINAL_CHECKLIST_ITEMS.map((label, index) => {
          const isChecked = Boolean(checkedItems[index]);
          return (
            <li key={label}>
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => onToggleItem(index)}
                className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] ${
                  isChecked
                    ? 'border-[#2F7D4F] bg-[color:var(--bg-f0f8f2)] text-[color:var(--text-13243c)]'
                    : 'border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] text-[color:var(--text-33465f)] hover:border-[#DE546A]'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="h-5 w-5 shrink-0 text-[color:var(--text-2f7d4f)]" aria-hidden="true" />
                ) : (
                  <Square className="h-5 w-5 shrink-0 text-[color:var(--text-7a8799)]" aria-hidden="true" />
                )}
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Completion State Banner */}
      {allCompleted && (
        <div className="mt-6 rounded-xl border-2 border-[#2F7D4F] bg-[color:var(--bg-f0f8f2)] p-6">
          <div className="flex items-start gap-3.5">
            <CheckCircle2 className="mt-0.5 h-8 w-8 shrink-0 text-[color:var(--text-2f7d4f)]" aria-hidden="true" />
            <div className="space-y-2">
              <h3 className="font-display text-xl font-bold text-[color:var(--text-13243c)]">
                You&apos;re Ready for Winter Camp!
              </h3>
              <p className="text-sm leading-relaxed text-[color:var(--text-33465f)]">
                Great work! Your software environment is prepared.
              </p>
              <p className="text-sm leading-relaxed text-[color:var(--text-33465f)]">
                The Winter Camp officially begins on December 3, 2026. Keep your installation
                guides bookmarked, as you may need to refer to them during the camp.
              </p>
              <p className="text-sm font-semibold text-[color:var(--text-b8354b)]">See you in Week 1!</p>
            </div>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
