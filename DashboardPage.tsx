import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  MessageSquareMore,
  PhoneCall,
  SearchCheck,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { DAILY_TIPS } from '../data/digidostData';

const NAV_CARDS = [
  {
    to: '/scams-decoder',
    title: 'Common Scams Decoder',
    description: 'See fake KYC, UPI PIN, and digital arrest tricks side by side with our 3-question quiz.',
    action: 'Open decoder',
    icon: SearchCheck,
  },
  {
    to: '/checklist',
    title: 'Phone Safety Checklist',
    description: '12 gentle steps to lock WhatsApp, limit daily UPI payments, and block spam numbers.',
    action: 'Start checklist',
    icon: CheckSquare,
  },
  {
    to: '/for-families',
    title: 'For Family Members',
    description: 'Six patient ways to help elders without taking over, plus a printable Family Pause Rule.',
    action: 'Read guide',
    icon: Users,
  },
  {
    to: '/workshops',
    title: 'Workshops & Surveys',
    description: 'Explore our Gurugram community sessions, share feedback, or print our A4 home poster.',
    action: 'View workshops',
    icon: Calendar,
  },
];

export default function DashboardPage() {
  const [tipIndex, setTipIndex] = useState<number>(() => new Date().getDay());
  const currentTip = DAILY_TIPS[tipIndex];

  const handlePrevTip = () => {
    setTipIndex((prev) => (prev - 1 + DAILY_TIPS.length) % DAILY_TIPS.length);
  };

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % DAILY_TIPS.length);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
      <section className="max-w-3xl space-y-4">
        <p className="text-sm font-bold tracking-wide text-teal">
          Your digital safety dashboard
        </p>
        <h1 className="font-serif text-4xl font-bold leading-tight text-navy sm:text-5xl">
          Namaste! Stay safe online.
        </h1>
        <p className="text-lg leading-relaxed text-muted sm:text-xl">
          Welcome to <strong className="font-semibold text-navy">DigiDost</strong> — your
          digital dost. Built by five school students from Gurugram to help seniors and
          families stay safe, confident, and scam-free online in simple words, big
          letters, and zero jargon.
        </p>
      </section>

      <section
        aria-label="Urgent help and daily safety tip"
        className="grid gap-6 lg:grid-cols-12"
      >
        <div className="flex flex-col justify-between rounded-2xl bg-alert p-6 text-white sm:p-8 lg:col-span-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-white/90">
              <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Emergency Help</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              In trouble right now?
            </h2>
            <p className="text-base leading-relaxed text-white/90">
              If you shared an OTP, scanned an unknown QR code, or lost money, pause and
              call India’s free 24/7 cybercrime helpline right away.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="tel:1930"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-3 text-base font-bold text-alert transition-transform hover:scale-[1.01]"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
              <span>Call 1930</span>
            </a>
            <Link
              to="/home"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-white/20"
            >
              <span>See 3 first-aid steps</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-teal">
                <Lightbulb className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Today’s safety tip</span>
              </div>
              <p className="text-sm font-medium text-muted tabular-nums">
                Tip {tipIndex + 1} of {DAILY_TIPS.length} · {currentTip.day}
              </p>
            </div>

            <blockquote className="font-serif text-2xl font-semibold leading-snug text-navy sm:text-3xl">
              “{currentTip.tip}”
            </blockquote>
            <p className="text-base leading-relaxed text-muted">{currentTip.reason}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevTip}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-parchment px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-teal hover:bg-teal-light/50"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous tip</span>
              </button>
              <button
                type="button"
                onClick={handleNextTip}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-line bg-parchment px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-teal hover:bg-teal-light/50"
              >
                <span>Next tip</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/roleplay"
                className="inline-flex items-center gap-1.5 text-base font-bold text-teal underline-offset-4 hover:text-teal-hover hover:underline"
              >
                <MessageSquareMore className="h-4 w-4" aria-hidden="true" />
                <span>Practise a scam call</span>
              </Link>
              <Link
                to="/poster"
                className="text-base font-semibold text-navy/80 underline-offset-4 hover:text-teal hover:underline"
              >
                Print 5 Golden Rules Poster
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="dashboard-explore-heading" className="space-y-6">
        <div className="space-y-1">
          <h2
            id="dashboard-explore-heading"
            className="font-serif text-2xl font-bold text-navy sm:text-3xl"
          >
            Where would you like to start?
          </h2>
          <p className="text-base text-muted">
            Choose a calm, step-by-step guide below. Everything is written in plain
            language.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NAV_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.to}
                to={card.to}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-teal"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy group-hover:text-teal">
                    {card.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">
                    {card.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-base font-bold text-teal group-hover:text-teal-hover">
                  <span>{card.action}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
