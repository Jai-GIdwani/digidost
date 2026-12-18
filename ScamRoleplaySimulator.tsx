import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  PhoneOff,
  RotateCcw,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';
import {
  ROLEPLAY_SCENARIOS,
  RoleplayChoice,
  RoleplayScenario,
} from '../data/roleplayData';

interface TranscriptEntry {
  turnIndex: number;
  callerLine: string;
  chosen: RoleplayChoice;
}

export default function ScamRoleplaySimulator() {
  const [scenarioId, setScenarioId] = useState<string>(ROLEPLAY_SCENARIOS[0].id);
  const [currentTurnIndex, setCurrentTurnIndex] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<RoleplayChoice | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [completed, setCompleted] = useState<boolean>(false);

  const scenario: RoleplayScenario =
    ROLEPLAY_SCENARIOS.find((s) => s.id === scenarioId) ?? ROLEPLAY_SCENARIOS[0];
  const currentTurn = scenario.turns[currentTurnIndex];
  const maxPoints = scenario.turns.length * 2;
  const totalPoints = transcript.reduce((sum, item) => sum + item.chosen.points, 0);

  const resetScenario = (nextScenarioId?: string) => {
    if (nextScenarioId) {
      setScenarioId(nextScenarioId);
    }
    setCurrentTurnIndex(0);
    setSelectedChoice(null);
    setTranscript([]);
    setCompleted(false);
  };

  const handleChooseReply = (choice: RoleplayChoice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);
    setTranscript((prev) => [
      ...prev,
      {
        turnIndex: currentTurnIndex,
        callerLine: currentTurn.callerLine,
        chosen: choice,
      },
    ]);
  };

  const handleNextStep = () => {
    if (currentTurnIndex + 1 < scenario.turns.length) {
      setCurrentTurnIndex((prev) => prev + 1);
      setSelectedChoice(null);
    } else {
      setCompleted(true);
    }
  };

  const getScoreSummary = () => {
    if (totalPoints >= 5) {
      return {
        heading: 'Strong Digital Protector!',
        message:
          'You stayed calm, refused fake urgency, and kept your private banking information completely safe.',
        tone: 'safe' as const,
      };
    }
    if (totalPoints >= 3) {
      return {
        heading: 'Good Instincts — Stay Even Firmer',
        message:
          'You questioned the caller, which is great. Remember: hanging up right away is always the safest choice when someone asks for OTPs, links, or money.',
        tone: 'caution' as const,
      };
    }
    return {
      heading: 'Good Practice — Let’s Review Together',
      message:
        'Scammers sound very polite and urgent on purpose. Practise this call again and try choosing the firm "I will hang up and ask my family" replies.',
      tone: 'risky' as const,
    };
  };

  const scoreSummary = getScoreSummary();

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-bold text-teal">Choose a practice call</p>
        <div
          role="tablist"
          aria-label="Scam call practice scenarios"
          className="flex flex-wrap gap-2 rounded-2xl border border-line bg-parchment p-2"
        >
          {ROLEPLAY_SCENARIOS.map((item) => {
            const isActive = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => resetScenario(item.id)}
                className={`min-h-11 flex-1 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-bold transition-colors sm:flex-initial sm:text-base ${
                  isActive
                    ? 'bg-surface text-navy shadow-sm'
                    : 'text-muted hover:text-navy'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-alert/10 text-alert">
              <PhoneCall className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-bold text-alert">{scenario.callerName}</p>
              <p className="text-base font-medium text-muted">{scenario.callerRole}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-navy tabular-nums">
              {completed
                ? 'Call ended'
                : `Part ${currentTurnIndex + 1} of ${scenario.turns.length}`}
            </span>
            <button
              type="button"
              onClick={() => resetScenario()}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line bg-parchment px-3.5 py-2 text-sm font-bold text-navy transition-colors hover:border-teal hover:bg-teal-light/40"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Restart</span>
            </button>
          </div>
        </div>

        <p className="mt-4 text-base text-muted">{scenario.context}</p>

        {transcript.length > 0 && (
          <div className="mt-6 space-y-4 border-b border-line pb-6">
            {transcript.map((entry, idx) => {
              const isCurrentReview =
                !completed && idx === transcript.length - 1 && selectedChoice !== null;
              if (isCurrentReview) return null;
              return (
                <div key={entry.turnIndex} className="space-y-2">
                  <div className="rounded-xl bg-parchment p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      Caller said
                    </p>
                    <p className="mt-1 text-base text-navy">“{entry.callerLine}”</p>
                  </div>
                  <div className="ml-auto max-w-2xl rounded-xl border border-teal/25 bg-teal-light/35 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-teal">
                        You replied
                      </p>
                      <span
                        className={`text-xs font-bold ${
                          entry.chosen.rating === 'safe'
                            ? 'text-teal'
                            : entry.chosen.rating === 'caution'
                              ? 'text-navy'
                              : 'text-alert'
                        }`}
                      >
                        {entry.chosen.protectsInfo}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-medium text-navy">
                      {entry.chosen.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!completed ? (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-line bg-parchment p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-alert">
                Caller on the phone now
              </p>
              <p className="mt-2 font-serif text-xl font-semibold leading-relaxed text-navy sm:text-2xl">
                “{currentTurn.callerLine}”
              </p>
            </div>

            {!selectedChoice ? (
              <div className="space-y-3">
                <p className="text-base font-bold text-navy">
                  How will you reply? Tap the choice that feels best:
                </p>
                <div className="space-y-3">
                  {currentTurn.choices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleChooseReply(choice)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 rounded-xl border border-line bg-surface p-4 text-left text-base font-medium leading-relaxed text-navy transition-colors hover:border-teal hover:bg-teal-light/30 sm:p-5"
                    >
                      <span>{choice.text}</span>
                      <ArrowRight
                        className="h-5 w-5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="ml-auto max-w-2xl rounded-xl border border-teal/30 bg-teal-light/40 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal">
                    Your reply
                  </p>
                  <p className="mt-1 text-base font-semibold text-navy">
                    {selectedChoice.text}
                  </p>
                </div>

                <div
                  role="status"
                  className={`rounded-2xl border p-6 ${
                    selectedChoice.rating === 'safe'
                      ? 'border-teal/40 bg-teal-light/45'
                      : selectedChoice.rating === 'caution'
                        ? 'border-navy/25 bg-parchment'
                        : 'border-alert/35 bg-alert/10'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    {selectedChoice.rating === 'safe' ? (
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                    ) : selectedChoice.rating === 'caution' ? (
                      <ShieldCheck
                        className="mt-0.5 h-6 w-6 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertTriangle
                        className="mt-0.5 h-6 w-6 shrink-0 text-alert"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-2">
                      <p
                        className={`font-serif text-xl font-bold ${
                          selectedChoice.rating === 'safe'
                            ? 'text-teal'
                            : selectedChoice.rating === 'caution'
                              ? 'text-navy'
                              : 'text-alert'
                        }`}
                      >
                        {selectedChoice.feedbackTitle}
                      </p>
                      <p className="text-base leading-relaxed text-navy">
                        {selectedChoice.feedbackBody}
                      </p>
                      <p className="text-sm font-bold text-navy/80">
                        Information check: {selectedChoice.protectsInfo}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-teal px-6 py-3 text-base font-bold text-white transition-colors hover:bg-teal-hover"
                  >
                    <span>
                      {currentTurnIndex + 1 < scenario.turns.length
                        ? 'Hear what the caller says next'
                        : 'See my call feedback report'}
                    </span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            role="region"
            aria-label="Conversation feedback summary"
            className="mt-6 space-y-6"
          >
            <div
              className={`rounded-2xl border p-6 sm:p-8 ${
                scoreSummary.tone === 'safe'
                  ? 'border-teal bg-teal-light/40'
                  : scoreSummary.tone === 'caution'
                    ? 'border-navy/30 bg-parchment'
                    : 'border-alert/35 bg-alert/10'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-teal">
                    {scoreSummary.tone === 'risky' ? (
                      <ShieldAlert className="h-5 w-5 text-alert" aria-hidden="true" />
                    ) : (
                      <PhoneOff className="h-5 w-5 text-teal" aria-hidden="true" />
                    )}
                    <span>Call Practice Complete</span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy sm:text-3xl">
                    {scoreSummary.heading}
                  </h3>
                </div>

                <p className="rounded-xl border border-line bg-surface px-4 py-2 font-serif text-xl font-bold text-navy tabular-nums">
                  Safety Score: {totalPoints} / {maxPoints}
                </p>
              </div>

              <p className="mt-4 text-lg leading-relaxed text-navy">
                {scoreSummary.message}
              </p>

              <div className="mt-5 rounded-xl border border-line bg-surface p-4">
                <p className="text-sm font-bold text-teal">Golden takeaway for this call</p>
                <p className="mt-1 text-base font-medium text-navy">
                  {scenario.summaryTip}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-serif text-xl font-bold text-navy">
                Step-by-step protection check
              </h4>
              <ul className="space-y-2.5">
                {transcript.map((item, idx) => (
                  <li
                    key={item.turnIndex}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-canvas p-4"
                  >
                    <span className="text-base font-semibold text-navy">
                      Part {idx + 1}: {item.chosen.feedbackTitle}
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        item.chosen.rating === 'safe'
                          ? 'text-teal'
                          : item.chosen.rating === 'caution'
                            ? 'text-navy'
                            : 'text-alert'
                      }`}
                    >
                      {item.chosen.protectsInfo}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => resetScenario()}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-teal px-5 py-3 text-base font-bold text-white transition-colors hover:bg-teal-hover"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Practise this call again</span>
              </button>

              {ROLEPLAY_SCENARIOS.filter((s) => s.id !== scenario.id).map((other) => (
                <button
                  key={other.id}
                  type="button"
                  onClick={() => resetScenario(other.id)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-base font-bold text-navy transition-colors hover:border-teal hover:bg-teal-light/40"
                >
                  <span>Try: {other.tabLabel}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
