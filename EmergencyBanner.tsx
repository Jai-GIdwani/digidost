import { AlertTriangle, PhoneCall } from 'lucide-react';

export default function EmergencyBanner() {
  return (
    <section
      aria-label="Emergency first aid steps"
      className="bg-alert text-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 text-sm font-bold uppercase tracking-wider text-white/90">
              <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Clicked a bad link or shared an OTP?</span>
            </div>
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              Do these 3 calm steps right now
            </h2>
          </div>

          <a
            href="tel:1930"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-3 text-base font-bold text-alert transition-transform hover:scale-[1.01]"
          >
            <PhoneCall className="h-5 w-5" aria-hidden="true" />
            <span>Call 1930</span>
          </a>
        </div>

        <ol className="mt-5 grid gap-3 sm:grid-cols-3">
          <li className="rounded-xl bg-white/12 p-4">
            <p className="text-sm font-bold text-white/85 tabular-nums">Step 1</p>
            <p className="mt-1 text-base font-semibold leading-snug text-white">
              Disconnect Wi-Fi and mobile data on your phone right away.
            </p>
          </li>
          <li className="rounded-xl bg-white/12 p-4">
            <p className="text-sm font-bold text-white/85 tabular-nums">Step 2</p>
            <p className="mt-1 text-base font-semibold leading-snug text-white">
              Call your bank immediately to freeze your account and cards.
            </p>
          </li>
          <li className="rounded-xl bg-white/12 p-4">
            <p className="text-sm font-bold text-white/85 tabular-nums">Step 3</p>
            <p className="mt-1 text-base font-semibold leading-snug text-white">
              Call 1930 day or night (India’s National Cybercrime Helpline / cybercrime.gov.in).
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
