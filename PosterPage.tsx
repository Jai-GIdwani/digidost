import { Heart, PhoneCall, Printer, Shield } from 'lucide-react';
import { POSTER_GOLDEN_RULES } from '../data/digidostData';

export default function PosterPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 print:max-w-none print:p-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-parchment p-5 print:hidden">
        <div className="space-y-1">
          <p className="text-sm font-bold text-teal">A4 Printable Home Poster</p>
          <p className="text-base text-navy">
            Click print and choose “Save as PDF” or print directly on A4 paper for your
            fridge or phone table.
          </p>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-teal px-5 py-3 text-base font-bold text-white transition-colors hover:bg-teal-hover"
        >
          <Printer className="h-5 w-5" aria-hidden="true" />
          <span>Print this poster</span>
        </button>
      </div>

      <article className="rounded-2xl border-2 border-navy bg-surface p-7 sm:p-10 print:rounded-none print:border-2 print:p-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-navy pb-5">
          <div className="space-y-1">
            <p className="text-sm font-bold uppercase tracking-wider text-teal">
              DigiDost · Home Safety Sheet
            </p>
            <h1 className="font-serif text-3xl font-bold leading-tight text-navy sm:text-4xl">
              5 Golden Rules for Staying Safe Online
            </h1>
          </div>

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal text-white">
            <span className="relative flex items-center justify-center">
              <Shield className="h-8 w-8" aria-hidden="true" />
              <Heart
                className="absolute h-3.5 w-3.5 fill-white text-white"
                aria-hidden="true"
              />
            </span>
          </div>
        </header>

        <ol className="mt-6 space-y-4">
          {POSTER_GOLDEN_RULES.map((rule) => (
            <li
              key={rule.number}
              className="flex items-start gap-4 rounded-xl border border-line bg-canvas p-4 sm:p-5 print:p-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy font-serif text-xl font-bold text-white tabular-nums">
                {rule.number}
              </span>
              <div className="space-y-1">
                <h2 className="font-serif text-xl font-bold text-navy sm:text-2xl">
                  {rule.title}
                </h2>
                <p className="text-base leading-relaxed text-navy/85">{rule.detail}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6 rounded-xl bg-alert p-5 text-white sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <PhoneCall className="h-7 w-7 shrink-0" aria-hidden="true" />
              <p className="font-serif text-2xl font-bold text-white sm:text-[1.65rem]">
                In trouble? Call 1930 — free, day and night.
              </p>
            </div>
            <p className="text-sm font-semibold text-white/95">
              Or report at cybercrime.gov.in
            </p>
          </div>
          <p className="mt-2 text-base text-white/95">
            First: disconnect Wi-Fi and mobile data, then call your bank to freeze your
            account, then call 1930.
          </p>
        </div>

        <footer className="mt-6 space-y-2 border-t border-line pt-5">
          <p className="text-base font-bold text-navy">
            The Family Pause Rule: Never rush any payment, KYC update, or OTP decision —
            pause 5 minutes and check with family first.
          </p>
          <p className="text-sm text-muted">
            Student Community Initiative – IGCSE Global Perspectives Team Project (Inara,
            Vihaan, Praneel, Jai, Kimayra), Gurugram.
          </p>
        </footer>
      </article>
    </div>
  );
}
