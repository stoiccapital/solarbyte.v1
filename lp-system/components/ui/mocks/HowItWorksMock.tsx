type OnboardingStep = {
  id: '01' | '02' | '03';
  title: string;
  body: string;
  state: 'completed' | 'active' | 'inactive';
};

const steps: OnboardingStep[] = [
  {
    id: '01',
    title: 'Flotte einrichten',
    body: 'Fahrzeuge und Fahrer in Minuten anlegen.',
    state: 'completed',
  },
  {
    id: '02',
    title: 'Stopps importieren',
    body: 'Lieferliste hochladen. Routen werden automatisch berechnet.',
    state: 'active',
  },
  {
    id: '03',
    title: 'Routen senden',
    body: 'Fahrer erhalten ihre Route direkt. Sie tracken live.',
    state: 'inactive',
  },
];

interface Props {
  dark?: boolean;
}

export function HowItWorksMock({ dark = true }: Props) {
  const t = {
    bg: dark ? 'bg-[#0A0A0A]' : 'bg-[#FFFFFF]',
    panel: dark ? 'bg-[#0F0F0F]' : 'bg-[#FFFFFF]',
    border: dark ? 'border-gray-800' : 'border-gray-200',
    text: dark ? 'text-white' : 'text-gray-900',
    muted: dark ? 'text-gray-400' : 'text-gray-600',
    faint: dark ? 'text-gray-600' : 'text-gray-400',
    row: dark ? 'border-gray-800' : 'border-gray-100',
  };

  return (
    <section className={`h-[280px] w-full border px-8 py-8 ${t.border} ${t.bg}`}>
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col justify-center">
        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {steps.map((step) => (
            <article key={step.id} className="relative z-10 flex flex-col items-start text-left">
              <p className={`mb-2 font-mono text-4xl ${t.faint}`}>{step.id}</p>
              <h3 className={`mb-2 min-h-14 font-mono text-base ${t.text}`}>{step.title}</h3>
              <p className={`max-w-[260px] text-sm ${t.muted}`}>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksMock;
