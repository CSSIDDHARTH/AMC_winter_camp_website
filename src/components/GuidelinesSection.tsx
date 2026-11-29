const GUIDELINES = [
  'Participants should follow the weekly instructions carefully.',
  'Tasks will be released progressively.',
  'Submissions will be collected using Google Forms.',
  'Deadlines and evaluation criteria will be announced with the respective tasks.',
  'Participants are encouraged to understand and independently implement their solutions.',
];

export function GuidelinesSection() {
  return (
    <section className="bg-[color:var(--bg-f8f5ee)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wide text-[color:var(--text-b8354b)]">
              <span>Participation</span>
              <span aria-hidden="true" className="text-[color:var(--text-c8bfa8)]">·</span>
              <span className="text-[color:var(--text-5a6c84)]">05 Essentials</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] leading-[1.08] text-[color:var(--text-13243c)] sm:text-4xl text-balance">
              General <span className="text-[color:var(--text-b8354b)]">Guidelines</span>
            </h2>
            <div
              aria-hidden="true"
              className="h-[3px] w-12 rounded-full bg-gradient-to-r from-[#DE546A] to-[color:var(--to-1e3a5f)]"
            />
            <p className="pt-1 text-sm leading-relaxed text-[color:var(--text-4b5e77)] sm:text-base">
              Please review the core participation guidelines before beginning each weekly module.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-[color:var(--divide-efe9dc)] rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] shadow-xs">
              {GUIDELINES.map((guideline, index) => (
                <li
                  key={guideline}
                  className="flex items-start gap-4 px-6 py-4 sm:py-5"
                >
                  <span className="mt-0.5 font-mono text-xs font-semibold text-[color:var(--text-b8354b)] tabular-nums shrink-0">
                    0{index + 1}.
                  </span>
                  <span className="text-sm leading-relaxed text-[color:var(--text-33465f)] sm:text-base">
                    {guideline}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
