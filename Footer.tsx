import { Link } from 'react-router-dom';
import { Heart, PhoneCall, Shield } from 'lucide-react';

const FOOTER_LINKS = [
  { to: '/', label: 'Dashboard' },
  { to: '/home', label: 'Home' },
  { to: '/scams-decoder', label: 'Scams Decoder' },
  { to: '/roleplay', label: 'Call Roleplay' },
  { to: '/checklist', label: 'Safety Checklist' },
  { to: '/for-families', label: 'For Families' },
  { to: '/workshops', label: 'Workshops' },
  { to: '/poster', label: 'Poster' },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-parchment/70 print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5 text-navy">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-teal text-white">
                <Shield className="h-4 w-4" aria-hidden="true" />
                <Heart
                  className="absolute h-2 w-2 fill-white text-white"
                  aria-hidden="true"
                />
              </span>
              <span className="font-serif text-xl font-bold">DigiDost</span>
            </Link>
            <p className="text-base text-muted">
              Helping seniors and families stay safe, confident, and scam-free online in
              simple words, big letters, and zero jargon.
            </p>
          </div>

          <div className="rounded-xl border border-alert/25 bg-surface p-5 sm:max-w-sm">
            <p className="text-sm font-bold text-alert">Need urgent help?</p>
            <p className="mt-1 text-base font-semibold text-navy">
              Call 1930 (24/7 Cybercrime Helpline)
            </p>
            <p className="mt-1 text-sm text-muted">
              Free across India, day and night, or report online at cybercrime.gov.in.
            </p>
            <a
              href="tel:1930"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-alert px-4 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call 1930 now</span>
            </a>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-8"
        >
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-base font-medium text-navy/85 underline-offset-4 hover:text-teal hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="mt-6 text-sm leading-relaxed text-muted">
          Student Community Initiative – IGCSE Global Perspectives Team Project (Inara,
          Vihaan, Praneel, Jai, Kimayra), Gurugram.
        </p>
      </div>
    </footer>
  );
}
