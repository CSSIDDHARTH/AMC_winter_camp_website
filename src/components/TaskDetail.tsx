import {
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  FileDown,
  Info,
  Lightbulb,
  Star,
  Wrench,
} from 'lucide-react';
import { TaskPageContent } from '../content/types';
import { InlineMarkdown } from './MarkdownRenderer';

/** Alternating accents so neighbouring sub-tasks are easy to tell apart. */
const SUBTASK_ACCENTS = [
  {
    card: 'border-[#1E3A5F]/25',
    header: 'bg-[#EAF0F8]',
    badge: 'bg-[#1E3A5F]',
    marker: 'text-[#1E3A5F]',
  },
  {
    card: 'border-[#DE546A]/35',
    header: 'bg-[#FDF1F3]',
    badge: 'bg-[#B8354B]',
    marker: 'text-[#DE546A]',
  },
];

export function TaskDetail({ task }: { task: TaskPageContent }) {
  return (
    <article className="space-y-6">
      <header className="overflow-hidden rounded-xl border border-[#E5DEC9] bg-[#FFFCF7] shadow-xs">
        <div className="bg-[#13243C] p-6 sm:p-8">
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
            <p className="mt-4 inline-flex items-start gap-2 rounded-lg border border-[#F48B9B] bg-[#FDF1F3] px-4 py-2.5 text-sm font-semibold text-[#8E2236]">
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
                  className="rounded-md border border-[#3A567D] bg-[#1E3A5F] px-2.5 py-1 text-xs font-medium text-[#F8F5EE]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="space-y-4 p-6 sm:p-8">
          {task.notice && (
            <p className="flex items-start gap-3 rounded-lg border border-[#E8C46A] bg-[#FFF6DF] p-4 text-sm text-[#5A4310]">
              <Star className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <InlineMarkdown text={task.notice} />
              </span>
            </p>
          )}
          <p className="text-base leading-relaxed text-[#33465F] sm:text-lg">
            <InlineMarkdown text={task.summary} />
          </p>
        </div>
      </header>

      {task.subtasks.map((subtask, idx) => {
        const accent = SUBTASK_ACCENTS[idx % SUBTASK_ACCENTS.length];
        const headingId = `subtask-${subtask.code}`;
        return (
          <section
            key={subtask.code}
            aria-labelledby={headingId}
            className={`overflow-hidden rounded-xl border-2 bg-[#FFFCF7] shadow-xs ${accent.card}`}
          >
            <div className={`flex items-center gap-4 px-5 py-4 sm:px-8 ${accent.header}`}>
              <span
                aria-hidden="true"
                className={`font-display flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg leading-none text-[#FFFCF7] ${accent.badge}`}
              >
                <span className="text-xs font-semibold uppercase tracking-wider">Task</span>
                <span className="mt-1 text-xl font-extrabold">{subtask.code}</span>
              </span>
              <h3 id={headingId} className="font-display text-lg font-bold text-[#13243C] sm:text-xl">
                <span className="sr-only">Task {subtask.code}: </span>
                {subtask.title}
              </h3>
            </div>
            <ul className="divide-y divide-[#EFE9DC] px-5 sm:px-8">
              {subtask.steps.map((step) => (
                <li key={step} className="flex items-start gap-3 py-3.5 leading-relaxed text-[#33465F]">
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <aside className="rounded-xl border border-[#E5DEC9] bg-[#FFFCF7] p-5">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#1E3A5F]">
            <Info className="h-4 w-4" aria-hidden="true" />
            Note
          </h3>
          <div className="space-y-2 text-sm leading-relaxed text-[#33465F]">
            {task.designNotes.map((note) => (
              <p key={note}>
                <InlineMarkdown text={note} />
              </p>
            ))}
          </div>
        </aside>
        <aside className="rounded-xl border border-[#E8C46A] bg-[#FFF6DF] p-5">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#7A5A12]">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            Hints
          </h3>
          <p className="text-sm leading-relaxed text-[#5A4310]">
            <InlineMarkdown text={task.hints} />
          </p>
        </aside>
      </div>

      <section className="rounded-xl border border-[#A9CDB5] bg-[#F0F8F2] p-5 sm:p-8">
        <h3 className="font-display mb-4 flex items-center gap-2 text-lg font-bold text-[#1F5133]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          Self-check
        </h3>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {task.selfCheck.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-lg border border-[#CFE3D5] bg-[#FFFCF7] p-3 text-sm leading-relaxed text-[#33465F]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2F7D4F]" aria-hidden="true" />
              <span>
                <InlineMarkdown text={item} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      {task.deliverables && (
        <section className="rounded-xl border-2 border-[#1E3A5F]/25 bg-[#EAF0F8] p-5 sm:p-8">
          <h3 className="font-display mb-4 flex items-center gap-2 text-lg font-bold text-[#13243C]">
            <FileDown className="h-5 w-5" aria-hidden="true" />
            What to submit
          </h3>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {task.deliverables.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-[#CBD8EA] bg-[#FFFCF7] p-4 text-sm leading-relaxed text-[#33465F]"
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
