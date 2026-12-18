import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PhoneCall } from 'lucide-react';
import ScamRoleplaySimulator from '../components/ScamRoleplaySimulator';

export default function RoleplayPage() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    const historyIdx =
      typeof window !== 'undefined' &&
      window.history.state &&
      typeof window.history.state.idx === 'number'
        ? window.history.state.idx
        : 0;

    if (historyIdx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleGoBack}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-2.5 text-base font-bold text-navy transition-colors hover:border-teal hover:bg-teal-light/40"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>Go back</span>
        </button>

        <a
          href="tel:1930"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-alert/10 px-4 py-2 text-sm font-bold text-alert transition-colors hover:bg-alert hover:text-white"
        >
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>Real emergency? Call 1930</span>
        </a>
      </div>

      <section className="max-w-3xl space-y-3">
        <p className="text-sm font-bold tracking-wide text-teal">
          Interactive call practice · Safe & calm simulation
        </p>
        <h1 className="font-serif text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
          Practise talking to a scam caller
        </h1>
        <p className="text-lg leading-relaxed text-muted">
          Try a pretend phone call with a fake bank manager, KYC officer, or "Digital
          Arrest" caller. Pick how you would answer and get gentle, instant feedback on
          how well you protected your personal details.
        </p>
      </section>

      <ScamRoleplaySimulator />
    </div>
  );
}
