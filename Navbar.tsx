import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Shield, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard' },
  { to: '/home', label: 'Home' },
  { to: '/scams-decoder', label: 'Scams Decoder' },
  { to: '/roleplay', label: 'Call Roleplay' },
  { to: '/checklist', label: 'Safety Checklist' },
  { to: '/for-families', label: 'For Families' },
  { to: '/workshops', label: 'Workshops' },
  { to: '/poster', label: 'Poster' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return localStorage.getItem('digidost-text-xl') === 'true';
    } catch {
      return false;
    }
  });
  const location = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    if (largeText) {
      root.classList.add('text-xl-mode');
    } else {
      root.classList.remove('text-xl-mode');
    }
    try {
      localStorage.setItem('digidost-text-xl', String(largeText));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [largeText]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-navy transition-opacity hover:opacity-85"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-teal text-white">
            <Shield className="h-5 w-5" aria-hidden="true" />
            <Heart
              className="absolute h-2.5 w-2.5 fill-white text-white"
              aria-hidden="true"
            />
          </span>
          <span className="font-serif text-xl font-bold tracking-tight">DigiDost</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-5"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `inline-flex min-h-10 shrink-0 items-center whitespace-nowrap border-b-2 px-0.5 text-sm font-semibold transition-colors xl:text-[0.9375rem] ${
                  isActive
                    ? 'border-teal text-teal'
                    : 'border-transparent text-navy/80 hover:border-line hover:text-navy'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setLargeText((prev) => !prev)}
            aria-pressed={largeText}
            title={largeText ? 'Switch to standard text size' : 'Switch to larger A+ text size'}
            className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-sm font-bold transition-colors ${
              largeText
                ? 'border-teal bg-teal text-white hover:bg-teal-hover'
                : 'border-line bg-parchment text-navy hover:border-teal hover:bg-teal-light/60'
            }`}
          >
            <span>A+</span>
            <span className="hidden sm:inline">{largeText ? 'On' : 'Text'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line bg-surface text-navy transition-colors hover:bg-parchment lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-line bg-surface px-4 py-4 lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-12 items-center rounded-lg px-4 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-teal-light text-teal'
                        : 'text-navy hover:bg-parchment'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
