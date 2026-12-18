import { Printer, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { FAMILY_PAUSE_PROMISES, FAMILY_SUPPORT_WAYS } from '../data/digidostData';

export default function ForFamiliesPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <div className="print:hidden">
        <PageHeader
          eyebrow="For children, grandchildren & caregivers"
          title="For Family Members"
          lead="Your patience builds confidence faster than any phone setting. Here is how to teach elders gently at home and sign a shared Family Pause Rule."
          image="https://images.unsplash.com/photo-1621176313593-89976c1f1bed?crop=entropy&cs=srgb&fm=jpg&q=85"
          alt="Multi-generational family sitting together warmly while sharing a phone"
        />

        <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-14">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
              Six ways to support without hovering
            </h2>
            <p className="text-base text-muted">
              Small changes in how we sit beside our parents and grandparents make them
              far more likely to speak up early when something feels strange.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FAMILY_SUPPORT_WAYS.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-line bg-surface p-7"
              >
                <p className="font-serif text-3xl font-bold text-teal tabular-nums">
                  {item.number}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="border-t border-line bg-parchment/70 py-14 print:border-none print:bg-white print:py-0">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 print:max-w-none print:px-0">
          <div className="rounded-2xl border-2 border-navy/20 bg-surface p-7 sm:p-10 print:border-navy print:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-center">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-teal">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <span>DigiDost Home Agreement</span>
                </div>
                <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
                  The Family Pause Rule
                </h2>
              </div>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-teal px-5 py-3 text-base font-bold text-white transition-colors hover:bg-teal-hover print:hidden"
              >
                <Printer className="h-5 w-5" aria-hidden="true" />
                <span>Print this agreement</span>
              </button>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-muted">
              Keep this signed promise beside the charging table or on the fridge. No
              question is too small, and we always protect each other calmly.
            </p>

            <ol className="mt-6 space-y-4">
              {FAMILY_PAUSE_PROMISES.map((promise, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-4 rounded-xl bg-parchment p-4 print:border print:border-line print:bg-canvas"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-sm font-bold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <p className="text-base font-medium leading-relaxed text-navy">
                    {promise}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              <div className="space-y-6">
                <div className="h-10 border-b-2 border-navy/40" />
                <p className="font-serif text-lg font-bold text-navy">
                  Signed — Elder
                </p>
              </div>
              <div className="space-y-6">
                <div className="h-10 border-b-2 border-navy/40" />
                <p className="font-serif text-lg font-bold text-navy">
                  Signed — Family member
                </p>
              </div>
            </div>

            <p className="mt-8 text-sm text-muted">
              Emergency Cybercrime Helpline: <strong className="text-alert">1930</strong>{' '}
              (Free, 24/7 across India) · DigiDost — IGCSE Global Perspectives Team,
              Gurugram.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
