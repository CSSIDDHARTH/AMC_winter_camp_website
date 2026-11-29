import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Snowflake } from 'lucide-react';
import { WinterSnowfall } from './WinterSnowfall';
import { HeroFlightAnimation } from './HeroFlightAnimation';
import { HeroCloudLayer } from './HeroCloudLayer';
import { campSchedule } from '../config/campConfig';

export function HeroSection() {
  const [backdropError, setBackdropError] = useState(false);
  const parallaxRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1..1
    parallaxRef.current = { x: nx, y: ny };
  };

  const handleMouseLeave = () => {
    parallaxRef.current = { x: 0, y: 0 };
  };

  const handleScrollToRoadmap = () => {
    const roadmap = document.getElementById('roadmap');
    roadmap?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-[color:var(--border-e5dec9)] bg-gradient-to-b from-[color:var(--from-bfd8f0)] via-[color:var(--via-dfecf7)] to-[color:var(--to-fffcf7)]"
    >
      {/* Expansive Sky & Sunlit Clouds Backdrop Image */}
      {!backdropError && (
        <img
          src="/src/assets/images/hero_sky_clouds_backdrop_1794915378609.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBackdropError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full theme-sky object-cover object-right-top opacity-95 saturate-[1.08]"
        />
      )}

      {/* Atmospheric Left Readability Scrim (keeps right sky luminous & crisp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'var(--hero-scrim)',
        }}
      />

      {/* Soft Horizon Cloud Blend into Page Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[color:var(--from-fffcf7)] via-[color:var(--via-fffcf7)]/75 to-transparent"
      />

      {/* Volumetric Drifting Clouds & Sunlight Glow */}
      <HeroCloudLayer />

      {/* Subtle High-Altitude Trajectory Arcs */}
      <svg
        viewBox="0 0 1200 540"
        className="pointer-events-none absolute inset-0 h-full w-full text-[color:var(--text-1e3a5f)]/12"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M -40 365 C 260 310, 560 135, 1020 142"
          stroke="currentColor"
          strokeDasharray="5 7"
          strokeWidth="1.4"
        />
        <path
          d="M 180 455 C 480 395, 790 275, 1210 175"
          stroke="#DE546A"
          strokeOpacity="0.22"
          strokeDasharray="4 7"
          strokeWidth="1.2"
        />
      </svg>

      {/* Realistic 3D-Perspective Flying Drones & Autonomous UAV */}
      <HeroFlightAnimation parallaxRef={parallaxRef} />

      {/* Multi-Depth Winter Snow Particles */}
      <WinterSnowfall />

      <div className="relative z-20 mx-auto max-w-6xl px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-24 lg:px-8 lg:pt-36 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[color:var(--text-33465f)] sm:text-sm">
              <span className="font-semibold text-[color:var(--text-b8354b)]">Aeromodelling Club</span>
              <span aria-hidden="true" className="text-[#9DB0C7]">·</span>
              <span>Indian Institute of Technology (BHU), Varanasi</span>
            </div>

            <div className="space-y-3.5">
              <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[color:var(--text-13243c)] sm:text-5xl lg:text-[4rem] lg:leading-[1.02] text-balance">
                AMC{' '}
                <span className="bg-gradient-to-r from-[color:var(--from-13243c)] via-[color:var(--via-1e3a5f)] to-[color:var(--to-b8354b)] bg-clip-text text-transparent">
                  WINTER CAMP
                </span>{' '}
                <span className="text-[color:var(--text-b8354b)]">2026</span>
              </h1>
              <p className="font-display text-lg font-bold tracking-tight text-[color:var(--text-1e3a5f)] sm:text-xl">
                {campSchedule.campTagline}
              </p>
              <div className="space-y-1.5 pt-0.5">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-[3px] w-12 rounded-full bg-gradient-to-r from-[#DE546A] to-[color:var(--to-1e3a5f)]"
                  />
                  <p className="font-mono text-base font-semibold tracking-wide text-[color:var(--text-b8354b)] sm:text-lg">
                    {campSchedule.campDateRange}
                  </p>
                </div>
                <p className="font-mono text-xs font-medium text-[color:var(--text-4b5e77)]">
                  {campSchedule.preCampHeroNote}
                </p>
              </div>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[color:var(--text-253852)] sm:text-lg">
              An immersive three-week learning experience organized by the Aeromodelling Club, IIT (BHU),
              designed to introduce aspiring engineers to Computer-Aided Design, Robot Operating System (ROS 2),
              and engineering component selection through structured learning and hands-on challenges.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleScrollToRoadmap}
                className="group inline-flex items-center gap-2.5 rounded-md bg-[color:var(--bg-1e3a5f)] px-6 py-3.5 text-sm font-semibold text-[#FFFCF7] shadow-[0_8px_20px_-6px_rgba(30,58,95,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#B8354B] hover:shadow-[0_10px_24px_-6px_rgba(184,53,75,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--ring-offset-f8f5ee)]"
              >
                <span>Explore the Roadmap</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="mt-12 border-t border-[color:var(--border-1e3a5f)]/15 pt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-[color:var(--text-33465f)]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[color:var(--text-b8354b)]">
              <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Winter Edition</span>
            </span>
            <span aria-hidden="true" className="text-[#9DB0C7]">/</span>
            <span>{campSchedule.campDateRange}</span>
            <span aria-hidden="true" className="text-[#9DB0C7]">/</span>
            <span>23 Days · 03 Structured Weeks</span>
            <span aria-hidden="true" className="text-[#9DB0C7]">/</span>
            <span>CAD · ROS 2 · UAV Systems</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
