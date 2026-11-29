import { motion, useReducedMotion } from 'motion/react';
import { Compass, SlidersHorizontal, Trophy, Wrench } from 'lucide-react';
import { campSchedule } from '../config/campConfig';

const PILLARS = [
  {
    index: '01.',
    title: 'Hands-On Practice',
    description:
      'Pair concise technical guides with practical weekly builds so every concept sticks through direct execution.',
    icon: Wrench,
  },
  {
    index: '02.',
    title: 'Real Engineering',
    description:
      'Tackle challenges shaped by genuine UAV constraints—mechanical tolerances, software flow, and payload trade-offs.',
    icon: SlidersHorizontal,
  },
  {
    index: '03.',
    title: 'Self-Paced Inquiry',
    description:
      'Explore documentation, test your own designs, and build problem-solving confidence beyond step-by-step recipes.',
    icon: Compass,
  },
  {
    index: '04.',
    title: 'Compete & Rank',
    description:
      'Submit weekly deliverables, earn evaluation scores, and climb the camp leaderboard against fellow builders.',
    icon: Trophy,
  },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="border-b border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {/* Balanced Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-6 border-b border-[color:var(--border-efe9dc)] pb-10 lg:grid-cols-12 lg:items-end lg:gap-12"
        >
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wide text-[color:var(--text-b8354b)]">
              <span>{campSchedule.campDateRange}</span>
              <span aria-hidden="true" className="text-[color:var(--text-c8bfa8)]">·</span>
              <span className="text-[color:var(--text-5a6c84)]">Camp Overview</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] leading-[1.08] text-[color:var(--text-13243c)] sm:text-4xl text-balance">
              About the <span className="text-[color:var(--text-b8354b)]">Winter Camp</span>
            </h2>
            <div
              aria-hidden="true"
              className="h-[3px] w-12 rounded-full bg-gradient-to-r from-[#DE546A] to-[color:var(--to-1e3a5f)]"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-[color:var(--text-33465f)] max-w-2xl lg:ml-auto">
              Built to turn curiosity into practical aeromodelling skill, the AMC Winter Camp replaces
              passive lectures with focused weekly projects across 3D CAD design, ROS 2 robotics, and
              UAV component selection.
            </p>
          </div>
        </motion.div>

        {/* Four Sequential Objective Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.index}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: -3,
                        transition: { duration: 0.15, delay: 0, ease: [0.16, 1, 0.3, 1] },
                      }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex h-full flex-col rounded-xl border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] p-6 transition-colors duration-150 hover:border-[#DE546A] hover:bg-[color:var(--bg-fffcf7)] will-change-transform"
              >
                <div className="mb-4 flex items-center justify-between border-b border-[color:var(--border-e5dec9)] pb-3">
                  <span className="font-mono text-xs font-semibold text-[color:var(--text-b8354b)] tabular-nums">
                    {pillar.index}
                  </span>
                  <Icon
                    className="h-4 w-4 text-[color:var(--text-1e3a5f)]/75 transition-colors duration-150 group-hover:text-[color:var(--text-b8354b)]"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-display text-lg font-bold tracking-tight text-[color:var(--text-13243c)] transition-colors duration-150 group-hover:text-[color:var(--text-b8354b)]">
                  {pillar.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[color:var(--text-4b5e77)]">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
