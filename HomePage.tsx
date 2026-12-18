import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckSquare,
  HeartHandshake,
  Lock,
  PauseCircle,
  SearchCheck,
  Users,
} from 'lucide-react';
import EmergencyBanner from '../components/EmergencyBanner';
import SafeImage from '../components/SafeImage';

const MANTRAS = [
  'Never share your 6-digit OTP',
  'No real bank asks for your PIN on a call',
  'A lottery you never entered is 100% fake',
  'Helpline 1930 is free, day and night',
  'When in doubt — pause, and ask your family',
];

const GOLDEN_RULES = [
  {
    number: '01',
    title: 'Pause & breathe',
    description:
      'Scammers rush you with scary deadlines like "blocked by 5 PM". Whenever a call or message makes your heart race, stop for five minutes.',
    icon: PauseCircle,
  },
  {
    number: '02',
    title: 'Never share your OTP',
    description:
      'Your 6-digit OTP and 4-digit UPI PIN are private keys. No bank officer, electricity clerk, or courier ever needs them.',
    icon: Lock,
  },
  {
    number: '03',
    title: 'Ask a loved one',
    description:
      'Before tapping an unfamiliar link or sending money, call your child, grandchild, or trusted neighbour. Two pairs of eyes beat every trick.',
    icon: HeartHandshake,
  },
];

const DESTINATIONS = [
  {
    to: '/scams-decoder',
    title: 'Spot Common Scams',
    description: 'Fake KYC alerts, QR scams, and "digital arrest" video calls explained simply.',
    icon: SearchCheck,
  },
  {
    to: '/checklist',
    title: 'Phone Safety Checklist',
    description: 'Check off 12 easy steps to lock WhatsApp, UPI limits, and spam calls.',
    icon: CheckSquare,
  },
  {
    to: '/for-families',
    title: 'For Family Members',
    description: 'Patient ways to support elders at home and print the Family Pause Rule.',
    icon: Users,
  },
  {
    to: '/workshops',
    title: 'Workshops & Surveys',
    description: 'Read about our Gurugram society visits, take a survey, or download our poster.',
    icon: Calendar,
  },
];

export default function HomePage() {
  return (
    <div>
      <EmergencyBanner />

      <section className="border-b border-line bg-canvas">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
          <div className="flex flex-col justify-center space-y-6 lg:col-span-7">
            <p className="text-sm font-bold tracking-wide text-teal">
              A student-led initiative · Gurugram, India
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-[3.25rem]">
              Technology should bring joy, not fear.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              Your smartphone connects you to grandchildren, family photos, and music.
              DigiDost gives you simple rules to enjoy it safely without worrying about
              tricksters.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/scams-decoder"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-teal-hover"
              >
                <span>Learn to spot scams</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/checklist"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-navy/20 bg-surface px-6 py-3.5 text-base font-bold text-navy transition-colors hover:border-teal hover:bg-teal-light/40"
              >
                <span>Make my phone safer</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-72 overflow-hidden rounded-2xl border border-line bg-parchment lg:h-full lg:min-h-[360px]">
              <SafeImage
                src="https://images.pexels.com/photos/32218639/pexels-photo-32218639.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                alt="Happy senior smiling comfortably while using a smartphone"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Safety reminders"
        className="overflow-hidden bg-navy py-4 text-white"
      >
        <div className="animate-mantra flex items-center gap-8 whitespace-nowrap px-4">
          {[...MANTRAS, ...MANTRAS].map((mantra, idx) => (
            <div key={idx} className="flex items-center gap-8 text-base font-semibold tracking-wide">
              <span>{mantra}</span>
              <span aria-hidden="true" className="text-teal-light/70">
                ·
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-sm font-bold tracking-wide text-teal">Simple habits</p>
          <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
            Three golden rules stop almost every scam
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {GOLDEN_RULES.map((rule) => {
            const Icon = rule.icon;
            return (
              <article
                key={rule.number}
                className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-2xl font-bold text-navy/35 tabular-nums">
                      {rule.number}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy">
                    {rule.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">
                    {rule.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line bg-parchment/70">
        <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="h-72 overflow-hidden rounded-2xl border border-line bg-surface lg:h-full lg:min-h-[320px]">
              <SafeImage
                src="https://images.unsplash.com/photo-1749234771295-ab5d2a2c63f0?crop=entropy&cs=srgb&fm=jpg&q=85"
                alt="Students guiding seniors warmly during a Gurugram community digital safety session"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
            <p className="text-sm font-bold tracking-wide text-teal">Who we are</p>
            <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
              Five Gurugram students listening and learning with our elders
            </h2>
            <p className="text-lg leading-relaxed text-muted">
              We are Inara, Vihaan, Praneel, Jai, and Kimayra — an IGCSE Global
              Perspectives student team from Gurugram, India. After seeing grandparents
              and neighbours targeted by fake KYC links and WhatsApp scams, we began
              visiting residential societies and senior care homes to run hands-on
              workshops.
            </p>
            <p className="text-lg leading-relaxed text-muted">
              DigiDost collects everything we teach at those tables in one calm place:
              clear examples, a 12-step phone safety checklist, and resources families
              can print and keep beside the phone.
            </p>
            <div className="pt-1">
              <Link
                to="/workshops"
                className="inline-flex min-h-11 items-center gap-2 font-bold text-teal underline-offset-4 hover:text-teal-hover hover:underline"
              >
                <span>See our workshops & surveys</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-14 sm:px-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
            Where would you like to go?
          </h2>
          <p className="text-base text-muted">
            Pick any section below to read at your own pace.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-teal"
              >
                <div className="space-y-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-light text-teal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy group-hover:text-teal">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-base font-bold text-teal">
                  <span>Open</span>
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
