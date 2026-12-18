import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  Eye,
  PhoneCall,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { QUIZ_QUESTIONS, SCAM_CARDS } from '../data/digidostData';

export default function ScamsDecoderPage() {
  const [answers, setAnswers] = useState<Record<number, 'safe' | 'scam'>>({});

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = QUIZ_QUESTIONS.length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => answers[q.id] === q.answer
  ).length;
  const quizComplete = answeredCount === totalQuestions;

  const handleSelectAnswer = (questionId: number, choice: 'safe' | 'scam') => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: choice,
    }));
  };

  const handleRestartQuiz = () => {
    setAnswers({});
  };

  return (
    <div>
      <PageHeader
        eyebrow="Scam awareness · Real Indian examples"
        title="Common Scams Decoder"
        lead="Learn the exact words and tricks scammers use on SMS, UPI, and WhatsApp — and the simple Golden Rule that stops each one cold."
        image="https://images.pexels.com/photos/7698817/pexels-photo-7698817.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
        alt="Senior reading messages carefully on a smartphone in soft daylight"
      />

      <section className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-6 sm:py-14">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
            Four common scams to know by heart
          </h2>
          <p className="text-base text-muted">
            Compare what a trick looks like on your screen against the rule that keeps
            your money safe.
          </p>
        </div>

        <div className="space-y-6">
          {SCAM_CARDS.map((scam) => (
            <article
              key={scam.id}
              className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
                <h3 className="font-serif text-2xl font-bold text-navy sm:text-[1.7rem]">
                  {scam.number}. {scam.title}
                </h3>
                <span className="text-sm font-semibold text-muted">{scam.channel}</span>
              </div>

              <div className="mt-5 rounded-xl bg-parchment p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">
                  Example of what lands on your phone
                </p>
                <p className="mt-1.5 font-serif text-lg italic text-navy">
                  “{scam.exampleMessage}”
                </p>
              </div>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-alert/25 bg-alert/[0.03] p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-alert">
                    <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>How it looks</span>
                  </div>
                  <p className="mt-2.5 text-base leading-relaxed text-navy">
                    {scam.howItLooks}
                  </p>
                </div>

                <div className="rounded-xl border border-teal/30 bg-teal-light/35 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-teal">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>The Golden Rule</span>
                  </div>
                  <p className="mt-2.5 text-base leading-relaxed text-navy">
                    {scam.goldenRule}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-teal/30 bg-teal-light/40 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-teal">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Interactive Call Practice</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-navy">
              Want to practise talking back to a fake bank manager?
            </h3>
            <p className="text-base text-muted">
              Try our safe phone-call roleplay simulator and get instant feedback on
              protecting your personal details.
            </p>
          </div>
          <Link
            to="/roleplay"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-teal px-5 py-3 text-base font-bold text-white transition-colors hover:bg-teal-hover"
          >
            <span>Try Call Roleplay</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        id="spot-the-scam"
        className="border-t border-line bg-parchment/70 py-14"
      >
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-sm font-bold tracking-wide text-teal">
                Interactive practice · 3 quick questions
              </p>
              <h2 className="font-serif text-3xl font-bold text-navy sm:text-4xl">
                Spot the scam
              </h2>
              <p className="text-base text-muted">
                Read each message below and tap whether it is Safe or a Scam. Instant
                feedback appears right underneath.
              </p>
            </div>

            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2 text-sm font-bold text-navy transition-colors hover:border-teal hover:bg-teal-light/40"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Restart game</span>
              </button>
            )}
          </div>

          <div className="space-y-6">
            {QUIZ_QUESTIONS.map((q, index) => {
              const userChoice = answers[q.id];
              const isAnswered = Boolean(userChoice);
              const isCorrect = userChoice === q.answer;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-line bg-surface p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-teal tabular-nums">
                      Question {index + 1} of {totalQuestions} · {q.senderLabel}
                    </p>
                  </div>

                  <p className="mt-3 rounded-xl bg-parchment p-4 text-lg font-medium leading-relaxed text-navy">
                    “{q.message}”
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectAnswer(q.id, 'safe')}
                      aria-pressed={userChoice === 'safe'}
                      className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-base font-bold transition-colors sm:flex-initial sm:min-w-[170px] ${
                        userChoice === 'safe'
                          ? 'border-teal bg-teal text-white'
                          : 'border-line bg-surface text-navy hover:border-teal hover:bg-teal-light/40'
                      }`}
                    >
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      <span>This is Safe</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectAnswer(q.id, 'scam')}
                      aria-pressed={userChoice === 'scam'}
                      className={`inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border px-5 py-3 text-base font-bold transition-colors sm:flex-initial sm:min-w-[170px] ${
                        userChoice === 'scam'
                          ? 'border-alert bg-alert text-white'
                          : 'border-line bg-surface text-navy hover:border-alert hover:bg-alert/10'
                      }`}
                    >
                      <AlertOctagon className="h-5 w-5" aria-hidden="true" />
                      <span>This is a Scam</span>
                    </button>
                  </div>

                  {isAnswered && (
                    <div
                      role="status"
                      className={`mt-5 rounded-xl border p-4 ${
                        isCorrect
                          ? 'border-teal/35 bg-teal-light/45 text-navy'
                          : 'border-alert/35 bg-alert/10 text-navy'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold">
                        {isCorrect ? (
                          <>
                            <CheckCircle2
                              className="h-5 w-5 shrink-0 text-teal"
                              aria-hidden="true"
                            />
                            <span className="text-teal">Well spotted! Correct answer.</span>
                          </>
                        ) : (
                          <>
                            <XCircle
                              className="h-5 w-5 shrink-0 text-alert"
                              aria-hidden="true"
                            />
                            <span className="text-alert">
                              Careful — this one is actually{' '}
                              {q.answer === 'scam' ? 'a Scam' : 'Safe'}.
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-2 text-base leading-relaxed text-navy">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {quizComplete && (
            <div
              role="region"
              aria-label="Quiz score summary"
              className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-teal bg-surface p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="space-y-1.5">
                <p className="text-sm font-bold text-teal">Quiz complete</p>
                <h3 className="font-serif text-2xl font-bold text-navy tabular-nums">
                  You scored {correctCount} out of {totalQuestions}
                </h3>
                <p className="text-base text-muted">
                  {correctCount === totalQuestions
                    ? 'Wonderful! You spotted every trick and stayed calm on the safe bank alert.'
                    : 'Great practice! Remember: real bank alerts have no urgent KYC link, and receiving money never needs a UPI PIN.'}
                </p>
              </div>

              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-teal px-5 py-3 text-base font-bold text-white transition-colors hover:bg-teal-hover"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Play again</span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
