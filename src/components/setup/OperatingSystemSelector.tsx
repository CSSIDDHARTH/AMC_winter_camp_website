import { useState } from 'react';
import { AlertTriangle, Apple, Cpu, Laptop, ShieldAlert } from 'lucide-react';
import { INSTALLATION_GUIDES } from '../../config/setupGuides';
import { InstallationGuideLink } from './InstallationGuideLink';

type OsChoice = 'windows' | 'windowsArm' | 'macos';

const WARNING_POINTS = [
  'Back up your important data.',
  'Follow the instructions for your specific computer.',
  'Do not delete or format partitions unless you are certain of their purpose.',
  'Be especially careful with encryption, recovery settings, and bootloader changes.',
  'Ask for help if you are unsure about a step.',
];

export function OperatingSystemSelector() {
  const [selectedOs, setSelectedOs] = useState<OsChoice>('windows');

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-[color:var(--text-13243c)]">
            Operating System Selection
          </h3>

          <div
            role="tablist"
            aria-label="Choose your computer operating system"
            className="flex flex-wrap rounded-lg border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedOs === 'windows'}
              onClick={() => setSelectedOs('windows')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] ${
                selectedOs === 'windows'
                  ? 'bg-[color:var(--bg-1e3a5f)] text-[#FFFCF7]'
                  : 'text-[color:var(--text-4b5e77)] hover:text-[color:var(--text-13243c)]'
              }`}
            >
              Windows Laptop / PC
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedOs === 'windowsArm'}
              onClick={() => setSelectedOs('windowsArm')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] ${
                selectedOs === 'windowsArm'
                  ? 'bg-[color:var(--bg-1e3a5f)] text-[#FFFCF7]'
                  : 'text-[color:var(--text-4b5e77)] hover:text-[color:var(--text-13243c)]'
              }`}
            >
              Windows on ARM
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedOs === 'macos'}
              onClick={() => setSelectedOs('macos')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)] ${
                selectedOs === 'macos'
                  ? 'bg-[color:var(--bg-1e3a5f)] text-[#FFFCF7]'
                  : 'text-[color:var(--text-4b5e77)] hover:text-[color:var(--text-13243c)]'
              }`}
            >
              MacBook / macOS
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Windows Laptop / PC Card */}
          <div
            onClick={() => setSelectedOs('windows')}
            className={`flex flex-col justify-between rounded-xl border-2 p-5 transition-all cursor-pointer ${
              selectedOs === 'windows'
                ? 'border-[#DE546A] bg-[color:var(--bg-fdf1f3)]/60 shadow-md shadow-[#DE546A]/10'
                : 'border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)]/70 opacity-85 hover:opacity-100'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color:var(--bg-13243c)] text-[#F48B9B]">
                    <Laptop className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-base font-bold text-[color:var(--text-13243c)]">
                    Windows Laptop / PC
                  </h4>
                </div>
                {selectedOs === 'windows' && (
                  <span className="rounded-full bg-[#B8354B] px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFCF7]">
                    Selected
                  </span>
                )}
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[color:var(--text-33465f)]">
                <p>
                  If your laptop currently runs Windows on an Intel or AMD (x64) processor, follow
                  our Windows-to-Ubuntu installation guide.
                </p>
                <p>
                  The guide explains how to prepare your computer for Ubuntu 22.04, including
                  dual-boot considerations and the necessary precautions.
                </p>
                <p>
                  Dual booting allows you to keep Windows while installing Ubuntu separately, but
                  modifying disk partitions involves risk. Back up important files before
                  proceeding.
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[color:var(--border-e5dec9)]">
              <InstallationGuideLink
                label={INSTALLATION_GUIDES.ubuntuWindows.label}
                url={INSTALLATION_GUIDES.ubuntuWindows.url}
                variant={selectedOs === 'windows' ? 'primary' : 'secondary'}
              />
            </div>
          </div>

          {/* Windows on ARM Card */}
          <div
            onClick={() => setSelectedOs('windowsArm')}
            className={`flex flex-col justify-between rounded-xl border-2 p-5 transition-all cursor-pointer ${
              selectedOs === 'windowsArm'
                ? 'border-[#DE546A] bg-[color:var(--bg-fdf1f3)]/60 shadow-md shadow-[#DE546A]/10'
                : 'border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)]/70 opacity-85 hover:opacity-100'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color:var(--bg-13243c)] text-[#F48B9B]">
                    <Cpu className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-base font-bold text-[color:var(--text-13243c)]">
                    Windows on ARM
                  </h4>
                </div>
                {selectedOs === 'windowsArm' && (
                  <span className="rounded-full bg-[#B8354B] px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFCF7]">
                    Selected
                  </span>
                )}
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[color:var(--text-33465f)]">
                <p>
                  If your Windows laptop has an ARM-based processor (Qualcomm Snapdragon), follow
                  this guide.
                </p>
                <p>
                  It installs Ubuntu 22.04 inside Windows 11 using WSL2. Dual booting Ubuntu 22.04
                  does not work on Snapdragon laptops.
                </p>
              </div>

              <p className="rounded-lg border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] px-3.5 py-2.5 text-xs leading-relaxed text-[color:var(--text-4b5e77)]">
                To check your processor, open{' '}
                <span className="font-semibold text-[color:var(--text-13243c)]">
                  Settings → System → About
                </span>
                . Use this guide only if System type says ARM-based processor.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[color:var(--border-e5dec9)]">
              <InstallationGuideLink
                label={INSTALLATION_GUIDES.ubuntuWindowsArm.label}
                url={INSTALLATION_GUIDES.ubuntuWindowsArm.url}
                variant={selectedOs === 'windowsArm' ? 'primary' : 'secondary'}
              />
            </div>
          </div>

          {/* MacBook / macOS Card */}
          <div
            onClick={() => setSelectedOs('macos')}
            className={`flex flex-col justify-between lg:col-span-2 rounded-xl border-2 p-5 transition-all cursor-pointer ${
              selectedOs === 'macos'
                ? 'border-[#DE546A] bg-[color:var(--bg-fdf1f3)]/60 shadow-md shadow-[#DE546A]/10'
                : 'border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)]/70 opacity-85 hover:opacity-100'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color:var(--bg-13243c)] text-[#F48B9B]">
                    <Apple className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="font-display text-base font-bold text-[color:var(--text-13243c)]">
                    MacBook / macOS
                  </h4>
                </div>
                {selectedOs === 'macos' && (
                  <span className="rounded-full bg-[#B8354B] px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFCF7]">
                    Selected
                  </span>
                )}
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[color:var(--text-33465f)]">
                <p>If you use a MacBook, follow the dedicated macOS guide.</p>
                <p>
                  Ubuntu installation methods differ depending on whether your Mac uses an Intel
                  processor or Apple Silicon.
                </p>
                <p>
                  Identify your Mac&apos;s processor before proceeding, and follow only the method
                  supported by your hardware and the guide.
                </p>
              </div>

              <p className="rounded-lg border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-fffcf7)] px-3.5 py-2.5 text-xs leading-relaxed text-[color:var(--text-4b5e77)]">
                To check your Mac&apos;s processor, open{' '}
                <span className="font-semibold text-[color:var(--text-13243c)]">
                  Apple Menu → About This Mac
                </span>
                . Look for the Chip or Processor information.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[color:var(--border-e5dec9)]">
              <InstallationGuideLink
                label={INSTALLATION_GUIDES.ubuntuMac.label}
                url={INSTALLATION_GUIDES.ubuntuMac.url}
                variant={selectedOs === 'macos' ? 'primary' : 'secondary'}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Important Warning: Read Before Installing Ubuntu */}
      <div className="overflow-hidden rounded-xl border-2 border-[color:var(--border-e8c46a)] bg-[color:var(--bg-fff6df)]">
        <div className="flex items-center gap-3 bg-[#F7D58B] px-5 py-3.5">
          <AlertTriangle className="h-6 w-6 shrink-0 text-[#13243C]" aria-hidden="true" />
          <h4 className="font-display text-base font-bold text-[#13243C] sm:text-lg">
            Read Before Installing Ubuntu
          </h4>
        </div>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-[color:var(--text-5a4310)]">
            Installing or dual-booting an operating system may involve modifying disk partitions
            and boot settings.
          </p>
          <p className="text-sm font-semibold text-[color:var(--text-13243c)]">Before proceeding:</p>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {WARNING_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-lg border border-[color:var(--border-e8c46a)] bg-[color:var(--bg-fffcf7)] p-3 text-sm leading-relaxed text-[color:var(--text-33465f)]"
              >
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--text-9a6b00)]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="rounded-lg bg-[#B8354B] px-4 py-3 text-sm font-semibold leading-relaxed text-[#FFFCF7]">
            Never proceed with an unfamiliar disk operation simply to finish the installation
            quickly.
          </p>
        </div>
      </div>
    </div>
  );
}
