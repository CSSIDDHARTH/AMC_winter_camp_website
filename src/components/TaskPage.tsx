import { ArrowLeft, ArrowRight, Download } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { WeekTasksContent } from '../content/types';
import { MarkdownRenderer } from './MarkdownRenderer';
import { TaskDetail } from './TaskDetail';

interface TaskPageProps {
  content: WeekTasksContent | null;
}

export function TaskPage({ content }: TaskPageProps) {
  const { weekId, taskSlug } = useParams<{ weekId: string; taskSlug?: string }>();

  if (!content) {
    return (
      <div className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-8 text-center">
        <p className="text-sm text-[color:var(--text-4b5e77)]">
          Tasks content module has not been published yet.
        </p>
      </div>
    );
  }

  const tasksPath = `/week/${weekId}/tasks`;
  const taskPages = content.taskPages ?? [];
  const activeIndex = taskSlug ? taskPages.findIndex((task) => task.slug === taskSlug) : 0;

  if (taskSlug && activeIndex === -1) {
    return <Navigate to={tasksPath} replace />;
  }

  const activeTask = taskPages[activeIndex];
  const previousTask = taskPages[activeIndex - 1];
  const nextTask = taskPages[activeIndex + 1];

  const sections = [
    { id: 'objectives', title: 'Task Objectives', body: content.objectivesMarkdown },
    { id: 'problem-statements', title: 'Problem Statements', body: content.problemStatementsMarkdown },
    { id: 'requirements', title: 'Requirements', body: content.requirementsMarkdown },
    { id: 'expected-outputs', title: 'Expected Outputs', body: content.expectedOutputsMarkdown },
    { id: 'evaluation', title: 'Evaluation Criteria', body: content.evaluationCriteriaMarkdown },
  ];

  return (
    <div className="space-y-10">
      {activeTask && (
        <div className="space-y-6">
          <nav aria-label="Choose a task" className="grid grid-cols-3 gap-2 sm:gap-3">
            {taskPages.map((task, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={task.slug}
                  to={`${tasksPath}/${task.slug}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg border px-3 py-3 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] sm:px-4 ${
                    isActive
                      ? 'border-[color:var(--border-1e3a5f)] bg-[color:var(--bg-1e3a5f)] text-[#FFFCF7]'
                      : 'border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] text-[color:var(--text-13243c)] hover:border-[#DE546A]/60'
                  }`}
                >
                  <span className="block text-sm font-semibold">{task.label}</span>
                  <span
                    className={`mt-1 hidden text-xs sm:block ${isActive ? 'text-[#E5DEC9]' : 'text-[color:var(--text-4b5e77)]'}`}
                  >
                    {task.title}
                  </span>
                  {task.deadline && (
                    <span
                      className={`mt-1 block text-xs font-semibold ${isActive ? 'text-[#FFC2CC]' : 'text-[color:var(--text-b8354b)]'}`}
                    >
                      Due {task.deadline.short}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <TaskDetail task={activeTask} />

            <div className="flex flex-wrap justify-between gap-3">
              {previousTask && (
                <Link
                  to={`${tasksPath}/${previousTask.slug}`}
                  className="inline-flex items-center gap-2 rounded-md border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] px-4 py-2 text-sm font-semibold text-[color:var(--text-1e3a5f)] transition-colors hover:border-[#DE546A]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{previousTask.label}</span>
                </Link>
              )}
              {nextTask && (
                <Link
                  to={`${tasksPath}/${nextTask.slug}`}
                  className="ml-auto inline-flex items-center gap-2 rounded-md bg-[color:var(--bg-1e3a5f)] px-4 py-2 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#B8354B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
                >
                  <span>{nextTask.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
        </div>
      )}

      {sections.map(
        (sec) =>
          sec.body.trim() !== '' && (
            <section
              key={sec.id}
              id={sec.id}
              className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-6 shadow-xs sm:p-8"
            >
              <h2 className="font-display mb-4 border-b border-[color:var(--border-e5dec9)] pb-3 text-xl font-semibold text-[color:var(--text-13243c)]">
                {sec.title}
              </h2>
              <MarkdownRenderer content={sec.body} />
            </section>
          )
      )}

      {content.downloads && content.downloads.length > 0 && (
        <section className="rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] p-6 shadow-xs sm:p-8">
          <h2 className="font-display mb-4 border-b border-[color:var(--border-e5dec9)] pb-3 text-xl font-semibold text-[color:var(--text-13243c)]">
            Task Reference Files
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {content.downloads.map((res) => (
              <a
                key={res.href}
                href={res.href}
                download
                className="flex items-start justify-between gap-4 rounded-lg border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] p-4 transition-colors hover:border-[#DE546A]"
              >
                <div>
                  <p className="text-sm font-medium text-[color:var(--text-13243c)]">{res.label}</p>
                  {res.description && (
                    <p className="mt-1 text-xs text-[color:var(--text-4b5e77)]">{res.description}</p>
                  )}
                </div>
                <Download className="h-4 w-4 text-[color:var(--text-1e3a5f)] shrink-0 mt-0.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
