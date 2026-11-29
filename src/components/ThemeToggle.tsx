import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'amc-theme';

/** Switches between the light and dark themes. `index.html` sets the initial one. */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next ? '#0B1220' : '#F8F5EE');
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // The choice lasts for this visit when storage is unavailable.
    }
  };

  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  const Icon = isDark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[color:var(--border-e5dec9)] bg-[color:var(--bg-f8f5ee)] text-[color:var(--text-13243c)] transition-colors hover:border-[#DE546A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring-1e3a5f)]"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
