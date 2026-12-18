import { Link } from 'react-router-dom';
import {
  ExternalLink,
  FileText,
  Gamepad2,
  MessageCircleQuestion,
  Smartphone,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';

const SENIOR_SURVEY_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSesxTBCzKn79fOa10yyNcoPbgNw9m6gSYikPqU9xrCjdlbj6g/viewform?usp=header';

const FAMILY_SURVEY_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeBS7ItaxJugaPNz1X-7S-6PSCfIvVjzIlnLdHft-Wpa79dNg/viewform?usp=header';

const WORKSHOP_HIGHLIGHTS = [
  {
    title: 'Spot-the-Scam Games',
    description:
      'Small-group card games using real SMS, WhatsApp, and UPI screenshots so elders practise spotting red flags together without pressure.',
    icon: Gamepad2,
  },
  {
    title: 'Hands-On Phone Help',
    description:
      'Students sit one-on-one beside participants to turn on WhatsApp two-step verification, silence unknown callers, and set safe UPI limits.',
    icon: Smartphone,
  },
  {
    title: 'Friendly Q&A',
    description:
      'Open table conversations where every doubt is welcomed — from mysterious courier messages to checking whether a bank text is real.',
    icon: MessageCircleQuestion,
  },
];

export default function WorkshopsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Gurugram community outreach · Surveys & printables"
        title="Workshops, Surveys & Printable Posters"
        lead="We bring DigiDost directly to residential societies and old age homes across Gurugram — sitting beside elders with warm tea, clear sheets, and patient practice."
        image="https://images.pexels.com/photos/7983576/pexels-photo-7983576.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
        alt="Interactive community workshop helping seniors learn smartphone safety together"
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-14">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-bold tracking-wide text-teal">
            Where we have been
          </p>
          <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
            Residential societies & old age homes in Gurugram
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            Our IGCSE Global Perspectives student team — Inara, Vihaan, Praneel, Jai,
            and Kimayra — visits community halls and senior care homes to listen to
            real experiences and turn tricky phone settings into calm, friendly habits.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {WORKSHOP_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-line bg-surface p-7"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line bg-parchment/70 py-14">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
              Share your feedback or print our home poster
            </h2>
            <p className="text-base text-muted">
              Your survey responses help our student team understand which scams affect
              Gurugram families most so we can improve future workshops.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6">
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-navy">
                  For Seniors & Elders
                </h3>
                <p className="text-base text-muted">
                  Tell us what feels confusing on WhatsApp or payments and how our
                  guides helped you.
                </p>
              </div>
              <a
                href={SENIOR_SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-center text-base font-bold text-white transition-colors hover:bg-teal-hover"
              >
                <span>Take Our Senior Safety Survey</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6">
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-navy">
                  For Family Supporters
                </h3>
                <p className="text-base text-muted">
                  Share how you help your parents or grandparents stay safe online at
                  home.
                </p>
              </div>
              <a
                href={FAMILY_SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-center text-base font-bold text-white transition-opacity hover:opacity-90"
              >
                <span>Take the Family Supporter Survey</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6">
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-navy">
                  Large-Print A4 Poster
                </h3>
                <p className="text-base text-muted">
                  Print our 5 Golden Rules sheet to stick near your telephone, desk, or
                  refrigerator.
                </p>
              </div>
              <Link
                to="/poster"
                className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-teal bg-teal-light/50 px-5 py-3 text-center text-base font-bold text-teal transition-colors hover:bg-teal hover:text-white"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download Large-Print Home Poster (PDF)</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
