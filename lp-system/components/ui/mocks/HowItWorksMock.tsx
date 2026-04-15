import { MockShell, getMockTokens } from './mock-shell';

type StepState = 'completed' | 'active' | 'inactive';

type OnboardingStep = {
  id: '01' | '02' | '03';
  titleKey: 'step1Title' | 'step2Title' | 'step3Title';
  bodyKey: 'step1Body' | 'step2Body' | 'step3Body';
  state: StepState;
};

const steps: OnboardingStep[] = [
  { id: '01', titleKey: 'step1Title', bodyKey: 'step1Body', state: 'completed' },
  { id: '02', titleKey: 'step2Title', bodyKey: 'step2Body', state: 'active' },
  { id: '03', titleKey: 'step3Title', bodyKey: 'step3Body', state: 'inactive' },
];

const copy = {
  de: {
    step1Title: 'Flotte einrichten',
    step1Body: 'Fahrzeuge und Fahrer in Minuten anlegen.',
    step2Title: 'Stopps importieren',
    step2Body: 'Lieferliste hochladen — Routen werden automatisch berechnet.',
    step3Title: 'Routen senden',
    step3Body: 'Fahrer erhalten ihre Route direkt. Sie tracken live.',
    completed: 'Erledigt',
    active: 'Aktiv',
    inactive: 'Ausstehend',
  },
  en: {
    step1Title: 'Set Up Fleet',
    step1Body: 'Add vehicles and drivers in minutes.',
    step2Title: 'Import Stops',
    step2Body: 'Upload delivery list — routes are calculated automatically.',
    step3Title: 'Send Routes',
    step3Body: 'Drivers receive their route directly. You track live.',
    completed: 'Done',
    active: 'Active',
    inactive: 'Pending',
  },
} as const;

interface Props {
  dark?: boolean;
  locale?: 'de' | 'en';
}

export function HowItWorksMock({ dark = false, locale = 'de' }: Props) {
  const c = copy[locale];
  const t = {
    ...getMockTokens(dark),
    stateBadge: {
      completed: 'bg-green-100 text-green-800',
      active: 'bg-amber-100 text-amber-800',
      inactive: 'bg-gray-100 text-gray-600',
    },
  } as const;

  return (
    <MockShell dark={dark}>
      <div className="h-full w-full p-4 text-left">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          return (
            <div
              key={step.id}
              className={`flex min-w-0 items-start gap-3 py-3 ${!isLast ? `border-b ${t.border}` : ''}`}
            >
              <span className={`w-6 shrink-0 font-mono text-sm font-semibold ${t.faint}`}>{step.id}</span>
              <div className="min-w-0 flex-1">
                <p className={`text-sm font-semibold whitespace-nowrap overflow-hidden text-ellipsis ${t.text}`}>
                  {c[step.titleKey]}
                </p>
                <p className={`text-xs whitespace-nowrap overflow-hidden text-ellipsis ${t.muted}`}>
                  {c[step.bodyKey]}
                </p>
              </div>
              <span className={`shrink-0 inline-flex rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${t.stateBadge[step.state]}`}>
                {c[step.state]}
              </span>
            </div>
          );
        })}
      </div>
    </MockShell>
  );
}

export default HowItWorksMock;
