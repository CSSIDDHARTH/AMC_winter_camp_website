import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpFromLine,
  BookOpen,
  Box,
  CheckCircle2,
  ChevronDown,
  CircleDashed,
  Code,
  Combine,
  Compass,
  Download,
  Dumbbell,
  ExternalLink,
  Eye,
  LifeBuoy,
  ListChecks,
  LucideIcon,
  PenTool,
  PlayCircle,
  Rotate3d,
  Route,
  Scissors,
  SlidersHorizontal,
  Spline,
  SquareDashed,
  SquareTerminal,
  Type,
  Wrench,
} from 'lucide-react';
import { GuideIcon, InstructionsGuide } from '../content/types';
import { InlineMarkdown } from './MarkdownRenderer';

const ICONS: Record<GuideIcon, LucideIcon> = {
  setup: Download,
  learn: PlayCircle,
  practise: Dumbbell,
  build: Box,
  check: CheckCircle2,
  sketch: PenTool,
  extrude: ArrowUpFromLine,
  cut: Scissors,
  fillet: Spline,
  revolve: Rotate3d,
  shell: SquareDashed,
  sweep: Route,
  pattern: CircleDashed,
  text: Type,
  assembly: Combine,
  terminal: SquareTerminal,
  vision: Eye,
  tune: SlidersHorizontal,
  code: Code,
};

interface SectionProps {
  id: string;
  icon: LucideIcon;
  title: string;
  accent?: 'navy' | 'coral';
  children: ReactNode;
}

function Section({ id, icon: Icon, title, accent = 'navy', children }: SectionProps) {
  const isCoral = accent === 'coral';
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 overflow-hidden rounded-xl border-2 bg-[color:var(--bg-fffcf7)] shadow-xs ${
        isCoral ? 'border-[#DE546A]/35' : 'border-[color:var(--border-1e3a5f)]/25'
      }`}
    >
      <div
        className={`flex items-center gap-4 px-5 py-4 sm:px-8 ${
          isCoral ? 'bg-[color:var(--bg-fdf1f3)]' : 'bg-[color:var(--bg-eaf0f8)]'
        }`}
      >
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#FFFCF7] ${
            isCoral ? 'bg-[#B8354B]' : 'bg-[color:var(--bg-1e3a5f)]'
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2
          id={`${id}-heading`}
          className="font-display text-lg font-bold text-[color:var(--text-13243c)] sm:text-xl"
        >
          {title}
        </h2>
      </div>
      <div className="space-y-5 p-5 sm:p-8">{children}</div>
    </section>
  );
}

function Text({ children }: { children: string }) {
  return (
    <p className="leading-relaxed text-[color:var(--text-33465f)]">
      <InlineMarkdown text={children} />
    </p>
  );
}

export function VisualInstructions({ guide }: { guide: InstructionsGuide }) {
  const { weekId } = useParams<{ weekId: string }>();
  const tasksPath = `/week/${weekId}/tasks`;
  const { installation, prerequisites, tutorials, practice, tools, explore, workflow } = guide;
  const renderTutorialCard = (item: (typeof tutorials.items)[number]) => {
    const Icon = item.icon ? ICONS[item.icon] : PlayCircle;
    const cardClass =
      'group flex flex-col overflow-hidden rounded-lg border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)]';
    const body = (
      <>
        <span className="flex items-center justify-center bg-[color:var(--bg-13243c)] py-8">
          <Icon
            className={`h-14 w-14 text-[#F48B9B] ${item.url ? 'transition-transform group-hover:scale-110' : ''}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>
        <span className="flex flex-1 flex-col gap-2 p-4">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[color:var(--text-13243c)]">{item.software}</span>
            <span className="rounded-full bg-[color:var(--bg-fdf1f3)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--text-b8354b)]">
              {item.tag}
            </span>
          </span>
          <span className="flex items-start justify-between gap-3 text-sm text-[color:var(--text-4b5e77)]">
            <span>{item.title}</span>
            {item.url && <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />}
          </span>
        </span>
      </>
    );
    return item.url ? (
      <a
        key={item.software}
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${cardClass} transition-colors hover:border-[#DE546A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]`}
      >
        {body}
      </a>
    ) : (
      <div key={item.software} className={`${cardClass} border-dashed`}>
        {body}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <header className="overflow-hidden rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] shadow-xs">
        <div className="bg-[color:var(--bg-13243c)] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[#FFFCF7] sm:text-3xl">
            Your week at a glance
          </h2>
          <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {guide.journey.map((step, idx) => {
              const Icon = ICONS[step.icon];
              const className =
                'flex h-full gap-4 rounded-lg border border-[#3A567D] bg-[color:var(--bg-1e3a5f)] p-4 transition-colors hover:border-[#F48B9B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F48B9B] lg:flex-col lg:gap-3';
              const body = (
                <>
                  <span className="flex shrink-0 items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B8354B] text-[#FFFCF7]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="hidden font-mono text-xl font-bold text-[#8FA4BE] lg:block"
                    >
                      0{idx + 1}
                    </span>
                  </span>
                  <span className="text-sm leading-relaxed text-[#C5D3E6]">
                    <span className="block text-base font-semibold text-[#FFFCF7]">
                      {step.title}
                    </span>
                    {/* Bold markers are dropped so text stays legible on navy. */}
                    {step.text.replaceAll('**', '')}
                  </span>
                </>
              );
              return (
                <li key={step.title}>
                  {step.anchor ? (
                    <a href={`#${step.anchor}`} className={className}>
                      {body}
                    </a>
                  ) : (
                    <Link to={tasksPath} className={className}>
                      {body}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <p className="p-6 text-base leading-relaxed text-[color:var(--text-33465f)] sm:p-8 sm:text-lg">
          <InlineMarkdown text={guide.intro} />
        </p>
      </header>

      {installation && (
        <Section id="installation" icon={Download} title="Software Installation">
          <Text>{installation.text}</Text>
          <a
            href={installation.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[color:var(--bg-1e3a5f)] px-5 py-3 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[#B8354B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
          >
            <span>{installation.linkLabel}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <p className="text-sm text-[color:var(--text-4b5e77)]">
            <InlineMarkdown text={installation.footnote} />
          </p>
        </Section>
      )}

      {prerequisites && (
        <section
          id="prerequisites"
          aria-labelledby="prerequisites-heading"
          className="scroll-mt-24 rounded-xl border border-[color:var(--border-a9cdb5)] bg-[color:var(--bg-f0f8f2)] p-5 sm:p-8"
        >
          <h2
            id="prerequisites-heading"
            className="font-display flex items-center gap-2 text-lg font-bold text-[color:var(--text-1f5133)] sm:text-xl"
          >
            <ListChecks className="h-5 w-5" aria-hidden="true" />
            Prerequisites
          </h2>
          <p className="mt-3 leading-relaxed text-[color:var(--text-33465f)]">{prerequisites.intro}</p>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {prerequisites.items.map((item) => (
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
      )}

      <Section id="tutorials" icon={PlayCircle} title="Learning Resources" accent="coral">
        <h3 className="font-semibold text-[color:var(--text-13243c)]">
          {tutorials.heading ?? 'Watch the tutorial for your software'}
        </h3>
        <Text>{tutorials.intro}</Text>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{tutorials.items.map(renderTutorialCard)}</div>
        {tutorials.sessionMaterials && (
          <>
            <h3 className="mt-8 font-semibold text-[color:var(--text-13243c)]">{tutorials.sessionMaterials.heading}</h3>
            <Text>{tutorials.sessionMaterials.intro}</Text>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {tutorials.sessionMaterials.items.map(renderTutorialCard)}
            </div>
          </>
        )}
      </Section>

      <Section id="practise" icon={Dumbbell} title="Practise in this order">
        <ol className="space-y-3">
          {practice.items.map((item, idx) => (
            <li
              key={item.when}
              className="flex flex-col gap-3 rounded-lg border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3 sm:w-56 sm:shrink-0">
                <span
                  aria-hidden="true"
                  className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[color:var(--bg-1e3a5f)] text-sm font-bold text-[#FFFCF7]"
                >
                  {idx + 1}
                </span>
                <p className="text-sm font-semibold text-[color:var(--text-13243c)]">
                  {item.when}
                  {item.detail && (
                    <span className="block text-xs font-normal text-[color:var(--text-4b5e77)]">{item.detail}</span>
                  )}
                </p>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-[color:var(--text-33465f)]">
                <InlineMarkdown text={item.text} />
              </p>
              {item.taskSlug && (
                <Link
                  to={`${tasksPath}/${item.taskSlug}`}
                  aria-label={`View the brief: ${item.detail}`}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start text-xs font-semibold text-[color:var(--text-b8354b)] hover:text-[color:var(--text-1e3a5f)] sm:self-center"
                >
                  View brief
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ol>
        <p className="rounded-lg border border-[color:var(--border-e8c46a)] bg-[color:var(--bg-fff6df)] p-4 text-sm text-[color:var(--text-5a4310)]">
          <InlineMarkdown text={practice.reminder} />
        </p>
      </Section>

      <Section id="tools" icon={Wrench} title="Quick tool reference" accent="coral">
        <Text>{tools.intro}</Text>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {tools.items.map((tool) => {
            const Icon = ICONS[tool.icon];
            return (
              <li key={tool.name} className="flex gap-3 rounded-lg border border-[color:var(--border-e5dec9)] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[color:var(--bg-eaf0f8)] text-[color:var(--text-1e3a5f)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[color:var(--text-13243c)]">{tool.name}</h3>
                  {tool.alias && (
                    <p className="text-xs text-[color:var(--text-5a6c84)]">
                      <InlineMarkdown text={tool.alias} />
                    </p>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-[color:var(--text-33465f)]">
                    <InlineMarkdown text={tool.use} />
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        {explore && (
          <div className="rounded-lg border border-dashed border-[color:var(--border-c8bfa8)] p-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[color:var(--text-13243c)]">
              <Compass className="h-4 w-4 text-[color:var(--text-b8354b)]" aria-hidden="true" />
              Optional: explore further
            </h3>
            <p className="mt-1 text-sm text-[color:var(--text-4b5e77)]">{explore.intro}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {explore.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] px-3 py-2 text-sm font-medium text-[color:var(--text-1e3a5f)] transition-colors hover:border-[#DE546A]"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      <Section id="workflow" icon={BookOpen} title="How to Complete Each Task">
        <Text>{workflow.intro}</Text>
        <ol>
          {workflow.steps.map((step, idx) => (
            <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
              {idx < workflow.steps.length - 1 && (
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
              <p className="pt-1.5 leading-relaxed text-[color:var(--text-33465f)]">
                <strong className="font-semibold text-[color:var(--text-13243c)]">{step.title}</strong>{' '}
                <InlineMarkdown text={step.text} />
              </p>
            </li>
          ))}
        </ol>
        <div className="rounded-lg border border-[color:var(--border-a9cdb5)] bg-[color:var(--bg-f0f8f2)] p-4 sm:p-5">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[color:var(--text-1f5133)]">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Check before moving on
          </h3>
          <ul className="space-y-2">
            {workflow.checks.map((check) => (
              <li key={check} className="flex items-start gap-3 text-sm leading-relaxed text-[color:var(--text-33465f)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--text-2f7d4f)]" aria-hidden="true" />
                <span>
                  <InlineMarkdown text={check} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {guide.troubleshooting && (
        <Section id="troubleshooting" icon={LifeBuoy} title="Troubleshooting" accent="coral">
          <p className="text-sm text-[color:var(--text-4b5e77)]">Select a problem to see what to try.</p>
          <div className="space-y-2">
            {guide.troubleshooting.items.map((item) => (
              <details
                key={item.problem}
                className="group rounded-lg border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] open:border-[#DE546A]/50 open:bg-[color:var(--bg-fffcf7)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-[color:var(--text-13243c)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] [&::-webkit-details-marker]:hidden">
                  {item.problem}
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[color:var(--text-b8354b)] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-4 pb-4 text-sm leading-relaxed text-[color:var(--text-33465f)]">
                  <InlineMarkdown text={item.fix} />
                </p>
              </details>
            ))}
          </div>
          <p className="text-sm leading-relaxed text-[color:var(--text-33465f)]">
            <InlineMarkdown text={guide.troubleshooting.help} />
          </p>
        </Section>
      )}

      <div className="flex justify-end">
        <Link
          to={tasksPath}
          className="inline-flex items-center gap-2 rounded-md bg-[#B8354B] px-6 py-3 text-sm font-semibold text-[#FFFCF7] transition-colors hover:bg-[color:var(--bg-1e3a5f)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
        >
          Go to the tasks
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
