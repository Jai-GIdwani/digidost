import { useEffect, useState } from 'react';
import { Award, Check, RotateCcw } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { CHECKLIST_GROUPS } from '../data/digidostData';

const STORAGE_KEY = 'digidost-checklist-done';

export default function ChecklistPage() {
  const totalSteps = CHECKLIST_GROUPS.reduce(
    (sum, group) => sum + group.steps.length,
    0
  );

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds]);

  const toggleStep = (stepId: string) => {
    setCheckedIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const resetAll = () => {
    setCheckedIds([]);
  };

  const completedCount = checkedIds.length;
  const percent = Math.round((completedCount / totalSteps) * 100);
  const allDone = completedCount === totalSteps;

  return (
    <div>
      <PageHeader
        eyebrow="Step-by-step setup · 12 easy checks"
        title="Phone Safety Checklist"
        lead="Follow these 12 gentle steps on your own phone or sit with a family member. Your progress saves automatically as you tap each box."
        image="https://images.pexels.com/photos/39743491/pexels-photo-39743491.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
        alt="Senior holding a smartphone comfortably at home"
      />

      <section className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 sm:py-14">
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-bold text-teal">Your safety progress</p>
              <h2 className="font-serif text-2xl font-bold text-navy tabular-nums sm:text-3xl">
                {completedCount} of {totalSteps} steps done ({percent}%)
              </h2>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line bg-parchment px-4 py-2 text-sm font-bold text-navy transition-colors hover:border-teal hover:bg-teal-light/40"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Reset checklist</span>
              </button>
            )}
          </div>

          <div
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Phone safety checklist progress"
            className="mt-5 h-4 w-full overflow-hidden rounded-full bg-parchment"
          >
            <div
              className="h-full rounded-full bg-teal transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>

          {allDone && (
            <div
              role="status"
              className="mt-6 flex items-start gap-4 rounded-xl border border-teal/35 bg-teal-light/55 p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal text-white">
                <Award className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-xl font-bold text-navy">
                  Shabash! All 12 phone safety steps are complete!
                </p>
                <p className="text-base text-navy/85">
                  Your WhatsApp, daily UPI limit, and spam protection are now much
                  stronger. Remember to still pause before tapping unfamiliar links.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-10">
          {CHECKLIST_GROUPS.map((group) => {
            const groupDone = group.steps.filter((s) =>
              checkedIds.includes(s.id)
            ).length;

            return (
              <section key={group.id} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
                      {group.letter}) {group.title}
                    </h2>
                    <p className="mt-1 text-base text-muted">{group.subtitle}</p>
                  </div>
                  <p className="text-sm font-bold text-teal tabular-nums">
                    {groupDone} of {group.steps.length} done
                  </p>
                </div>

                <ul className="space-y-3">
                  {group.steps.map((step) => {
                    const isChecked = checkedIds.includes(step.id);

                    return (
                      <li key={step.id}>
                        <button
                          type="button"
                          onClick={() => toggleStep(step.id)}
                          aria-pressed={isChecked}
                          className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-colors ${
                            isChecked
                              ? 'border-teal bg-teal-light/35'
                              : 'border-line bg-surface hover:border-teal/60'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                              isChecked
                                ? 'border-teal bg-teal text-white'
                                : 'border-navy/35 bg-surface text-transparent'
                            }`}
                          >
                            <Check className="h-4 w-4 stroke-[3]" />
                          </span>

                          <div className="space-y-1">
                            <p className="font-serif text-xl font-bold text-navy">
                              {step.title}
                            </p>
                            <p className="text-base leading-relaxed text-muted">
                              {step.hint}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </section>
    </div>
  );
}
