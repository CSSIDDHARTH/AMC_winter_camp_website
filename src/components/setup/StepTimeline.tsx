/** Numbered steps joined by a vertical line. */
export function StepTimeline({ steps }: { steps: readonly string[] }) {
  return (
    <div className="space-y-4">
      <h3 className="font-display text-lg font-bold text-[color:var(--text-13243c)]">What you need to do</h3>
      <ol>
        {steps.map((step, idx) => (
          <li key={step} className="relative flex gap-4 pb-4 last:pb-0">
            {idx < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-9 bottom-0 left-[1.0625rem] w-0.5 bg-[color:var(--bg-cbd8ea)]"
              />
            )}
            <span
              aria-hidden="true"
              className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[color:var(--border-1e3a5f)] bg-[color:var(--bg-fffcf7)] text-sm font-bold text-[color:var(--text-1e3a5f)]"
            >
              {idx + 1}
            </span>
            <p className="pt-1.5 text-sm leading-relaxed text-[color:var(--text-33465f)] sm:text-base">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
