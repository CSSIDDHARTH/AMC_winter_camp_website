import {
  BookOpen,
  ClipboardList,
  LifeBuoy,
  MessageCircle,
  MonitorCog,
  SearchCheck,
} from 'lucide-react';
import { SectionCard } from './SectionCard';

const TROUBLESHOOTING_STEPS = [
  {
    number: '1',
    title: 'Read the Error Carefully',
    icon: SearchCheck,
    description:
      'Check the exact error message. Avoid repeating installation commands without understanding why the previous attempt failed.',
  },
  {
    number: '2',
    title: 'Review the GitHub Guide',
    icon: BookOpen,
    description:
      'Return to the relevant installation guide and check whether you missed a prerequisite, configuration step, or verification command.',
  },
  {
    number: '3',
    title: 'Check Your Operating System',
    icon: MonitorCog,
    description:
      'Make sure the instructions match your operating system, processor architecture, and software version.',
  },
  {
    number: '4',
    title: 'Document the Problem',
    icon: ClipboardList,
    description:
      'If the issue persists, record the command you ran, the error message, your operating system, and what you have already tried.',
  },
  {
    number: '5',
    title: 'Ask for Assistance',
    icon: MessageCircle,
    description:
      'Share the relevant details with the Winter Camp coordinators through the official communication channel.',
  },
];

export function TroubleshootingSection() {
  return (
    <SectionCard
      id="troubleshooting"
      accent="coral"
      icon={LifeBuoy}
      eyebrow="TROUBLESHOOTING & SUPPORT"
      title={
        <>
          Facing Installation <span className="text-[color:var(--text-b8354b)]">Problems?</span>
        </>
      }
      intro={
        <>
          <p>
            Software installation can sometimes be challenging, especially if this is your first
            time working with engineering tools or Linux.
          </p>
          <p>
            If you encounter a problem, don&apos;t worry. Follow these steps before trying again.
          </p>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TROUBLESHOOTING_STEPS.map(({ number, title, description, icon: Icon }) => (
          <div
            key={number}
            className="space-y-3 rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] p-5 sm:last:col-span-2"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[color:var(--bg-1e3a5f)] text-[#FFFCF7]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-base font-bold text-[color:var(--text-13243c)]">
              {number}. {title}
            </h3>
            <p className="text-sm leading-relaxed text-[color:var(--text-4b5e77)]">{description}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
