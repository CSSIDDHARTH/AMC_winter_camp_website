import {
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  FileDown,
  Info,
  Lightbulb,
  Star,
  Target,
  Wrench,
} from 'lucide-react';
import { TaskPageContent } from '../content/types';
import { InlineMarkdown, MarkdownRenderer } from './MarkdownRenderer';

/** Alternating accents so neighbouring sub-tasks are easy to tell apart. */
const SUBTASK_ACCENTS = [
  {
    card: 'border-[color:var(--border-1e3a5f)]/25',
    header: 'bg-[color:var(--bg-eaf0f8)]',
    badge: 'bg-[color:var(--bg-1e3a5f)]',
    marker: 'text-[color:var(--text-1e3a5f)]',
  },
  {
    card: 'border-[#DE546A]/35',
    header: 'bg-[color:var(--bg-fdf1f3)]',
    badge: 'bg-[#B8354B]',
    marker: 'text-[#DE546A]',
  },
];

export function TaskDetail({ task }: { task: TaskPageContent }) {
  return (
    <article className="space-y-6">
      <header className="overflow-hidden rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] shadow-xs">
        <div className="bg-[color:var(--bg-13243c)] p-6 sm:p-8">
          <p
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
              task.isOptional ? 'bg-[#F7D58B] text-[#13243C]' : 'bg-[#B8354B] text-[#FFFCF7]'
            }`}
          >
            {task.isOptional && <Star className="h-3.5 w-3.5" aria-hidden="true" />}
            {task.isOptional ? 'Optional' : 'Core task'}
          </p>
          <h2 className="font-display mt-3 text-2xl font-extrabold tracking-[-0.02em] text-[#FFFCF7] sm:text-3xl">
            {task.label}: {task.title}
          </h2>
          {task.deadline && (
            <p className="mt-4 inline-flex items-start gap-2 rounded-lg border border-[#F48B9B] bg-[color:var(--bg-fdf1f3)] px-4 py-2.5 text-sm font-semibold text-[color:var(--text-8e2236)]">
              <CalendarClock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Deadline: {task.deadline.full}</span>
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5D3E6]">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              Skills
            </span>
            <ul className="contents">
              {task.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-[#3A567D] bg-[color:var(--bg-1e3a5f)] px-2.5 py-1 text-xs font-medium text-[#F8F5EE]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-4 p-6 sm:p-8">
          {task.notice && (
            <p className="flex items-start gap-3 rounded-lg border border-[color:var(--border-e8c46a)] bg-[color:var(--bg-fff6df)] p-4 text-sm text-[color:var(--text-5a4310)]">
              <Star className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <InlineMarkdown text={task.notice} />
              </span>
            </p>
          )}
          <p className="text-base leading-relaxed text-[color:var(--text-33465f)] sm:text-lg">
            <InlineMarkdown text={task.summary} />
          </p>
          {task.images && (
            <div className={`grid grid-cols-1 gap-4 ${task.images.length > 1 ? 'sm:grid-cols-2' : ''}`}>
              {task.images.map((image) => (
                <figure key={image.src} className="mx-auto w-full max-w-lg">
                  <a href={image.src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="w-full rounded-lg border border-[color:var(--border-e5dec9)]"
                    />
                  </a>
                  <figcaption className="mt-2 text-center text-xs text-[color:var(--text-4b5e77)]">
                    {image.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          {task.resources && (
            <ul className="flex flex-wrap gap-3">
              {task.resources.map((resource) => (
                <li key={resource.url}>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[color:var(--bg-1e3a5f)] px-4 py-2.5 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#B8354B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
                  >
                    <span>{resource.label}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </header>

      {task.subtasks.map((subtask, idx) => {
        const accent = SUBTASK_ACCENTS[idx % SUBTASK_ACCENTS.length];
        const headingId = `subtask-${subtask.code}`;
        return (
          <section
            key={subtask.code}
            aria-labelledby={headingId}
            className={`overflow-hidden rounded-xl border-2 bg-[color:var(--bg-fffcf7)] shadow-xs ${accent.card}`}
          >
            <div className={`flex items-center gap-4 px-5 py-4 sm:px-8 ${accent.header}`}>
              <span
                aria-hidden="true"
                className={`font-display flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg leading-none text-[#FFFCF7] ${accent.badge}`}
              >
                <span className="text-xs font-semibold uppercase tracking-wider">{subtask.prefix ?? 'Task'}</span>
                <span className="mt-1 text-xl font-extrabold">{subtask.code}</span>
              </span>
              <h3 id={headingId} className="font-display text-lg font-bold text-[color:var(--text-13243c)] sm:text-xl">
                <span className="sr-only">
                  {subtask.prefix ?? 'Task'} {subtask.code}:{' '}
                </span>
                {subtask.title}
              </h3>
            </div>
            <ul className="divide-y divide-[color:var(--divide-efe9dc)] px-5 sm:px-8">
              {subtask.steps.map((step) => (
                <li key={step} className="flex items-start gap-3 py-3.5 leading-relaxed text-[color:var(--text-33465f)]">
                  <ChevronRight
                    className={`mt-1 h-4 w-4 shrink-0 ${accent.marker}`}
                    aria-hidden="true"
                  />
                  <span>
                    <InlineMarkdown text={step} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {task.targets && (
        <section className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-5 sm:p-8">
          <h3 className="font-display flex items-center gap-2 text-lg font-bold text-[color:var(--text-13243c)]">
            <Target className="h-5 w-5 text-[color:var(--text-b8354b)]" aria-hidden="true" />
            {task.targets.title}
          </h3>
          <div className="text-sm">
            <MarkdownRenderer content={task.targets.markdown} />
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <aside className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-5">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[color:var(--text-1e3a5f)]">
            <Info className="h-4 w-4" aria-hidden="true" />
            Note
          </h3>
          <div className="space-y-2 text-sm leading-relaxed text-[color:var(--text-33465f)]">
            {task.designNotes.map((note) => (
              <p key={note}>
                <InlineMarkdown text={note} />
              </p>
            ))}
          </div>
        </aside>
        <aside className="rounded-xl border border-[color:var(--border-e8c46a)] bg-[color:var(--bg-fff6df)] p-5">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[color:var(--text-7a5a12)]">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            Hints
          </h3>
          <p className="text-sm leading-relaxed text-[color:var(--text-5a4310)]">
            <InlineMarkdown text={task.hints} />
          </p>
        </aside>
      </div>

      <section className="rounded-xl border border-[color:var(--border-a9cdb5)] bg-[color:var(--bg-f0f8f2)] p-5 sm:p-8">
        <h3 className="font-display mb-4 flex items-center gap-2 text-lg font-bold text-[color:var(--text-1f5133)]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          Self-check
        </h3>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {task.selfCheck.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-lg border border-[color:var(--border-cfe3d5)] bg-[color:var(--bg-fffcf7)] p-3 text-sm leading-relaxed text-[color:var(--text-33465f)]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--text-2f7d4f)]" aria-hidden="true" />
              <span>
                <InlineMarkdown text={item} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      {task.deliverables && (
        <section className="rounded-xl border-2 border-[color:var(--border-1e3a5f)]/25 bg-[color:var(--bg-eaf0f8)] p-5 sm:p-8">
          <h3 className="font-display mb-4 flex items-center gap-2 text-lg font-bold text-[color:var(--text-13243c)]">
            <FileDown className="h-5 w-5" aria-hidden="true" />
            What to submit
          </h3>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {task.deliverables.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-[color:var(--border-cbd8ea)] bg-[color:var(--bg-fffcf7)] p-4 text-sm leading-relaxed text-[color:var(--text-33465f)]"
              >
                <InlineMarkdown text={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
