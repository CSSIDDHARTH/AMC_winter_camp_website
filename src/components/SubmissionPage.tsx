import { CalendarClock, ExternalLink } from 'lucide-react';
import { TaskSubmissionForm, WeekSubmissionContent } from '../content/types';
import { MarkdownRenderer } from './MarkdownRenderer';

interface SubmissionPageProps {
  content: WeekSubmissionContent | null;
}

function TaskForms({ forms }: { forms: TaskSubmissionForm[] }) {
  return (
    <section className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-6 shadow-xs sm:p-8">
      <h2 className="font-display mb-4 border-b border-[color:var(--border-e5dec9)] pb-3 text-xl font-semibold text-[color:var(--text-13243c)]">
        Submission Forms
      </h2>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {forms.map((form) => (
          <li
            key={form.label}
            className="flex flex-col gap-3 rounded-xl border-2 border-[color:var(--border-1e3a5f)]/20 bg-[color:var(--bg-f8f5ee)] p-5"
          >
            <div>
              <h3 className="font-display text-lg font-bold text-[color:var(--text-13243c)]">{form.label}</h3>
              <p className="text-sm text-[color:var(--text-4b5e77)]">{form.title}</p>
            </div>
            <p className="flex items-start gap-2 text-xs font-semibold text-[color:var(--text-b8354b)]">
              <CalendarClock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Deadline: {form.deadline ?? 'to be announced'}</span>
            </p>
            {form.folderName && (
              <p className="text-xs text-[color:var(--text-4b5e77)]">
                Folder name:
                <code className="mt-1 block font-mono break-all text-[color:var(--text-1e3a5f)]">
                  {form.folderName}
                </code>
              </p>
            )}
            {form.url ? (
              <a
                href={form.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-md bg-[color:var(--bg-1e3a5f)] px-4 py-3 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#B8354B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] focus-visible:ring-offset-2"
              >
                <span>Open {form.label} Form</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-auto rounded-md border border-dashed border-[color:var(--border-c8bfa8)] px-4 py-3 text-center text-sm font-semibold text-[color:var(--text-4b5e77)]">
                Form coming soon
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SubmissionPage({ content }: SubmissionPageProps) {
  if (!content) {
    return (
      <div className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-8 text-center">
        <p className="text-sm text-[color:var(--text-4b5e77)]">
          Submission details have not been published yet.
        </p>
      </div>
    );
  }

  const formUrl = content.formUrl.trim();

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-6 shadow-xs sm:p-8">
        <h2 className="font-display mb-4 border-b border-[color:var(--border-e5dec9)] pb-3 text-xl font-semibold text-[color:var(--text-13243c)]">
          Submission Guidelines
        </h2>
        <MarkdownRenderer content={content.guidelinesMarkdown} />
      </section>

      <section className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-6 shadow-xs sm:p-8">
        <h2 className="font-display mb-4 border-b border-[color:var(--border-e5dec9)] pb-3 text-xl font-semibold text-[color:var(--text-13243c)]">
          Required Deliverables
        </h2>
        <ul className="space-y-3">
          {content.requiredDeliverables.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-[color:var(--text-33465f)] sm:text-base">
              <span className="mt-0.5 font-mono text-xs font-semibold text-[color:var(--text-b8354b)] tabular-nums">
                0{idx + 1}.
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {content.taskForms ? (
        <TaskForms forms={content.taskForms} />
      ) : (
        <section className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-6 shadow-xs sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[color:var(--text-b8354b)]">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                <span>SUBMISSION DEADLINE</span>
              </div>
              <p className="text-base font-medium text-[color:var(--text-13243c)]">{content.deadlineText}</p>
            </div>

            {formUrl ? (
              <a
                href={formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[color:var(--bg-1e3a5f)] px-6 py-3 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#B8354B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
              >
                <span>Open Submission Form</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <p className="inline-flex items-center justify-center rounded-md border border-dashed border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] px-6 py-3 text-sm font-semibold text-[color:var(--text-4b5e77)] shrink-0">
                Submission form coming soon
              </p>
            )}
          </div>

          {content.notesMarkdown && (
            <div className="mt-6 border-t border-[color:var(--border-e5dec9)] pt-5">
              <MarkdownRenderer content={content.notesMarkdown} />
            </div>
          )}
        </section>
      )}
    </div>
  );
}
