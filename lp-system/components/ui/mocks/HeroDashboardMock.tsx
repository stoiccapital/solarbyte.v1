import { MockShell, getMockTokens } from './mock-shell';

type StopRow = {
  address: string;
  city: string;
  status: 'active' | 'pending' | 'completed';
  tag: { de: string; en: string };
};

const stops: StopRow[] = [
  { address: 'Karl-Marx-Allee 78', city: 'Friedrichshain, Berlin', status: 'pending', tag: { de: 'Abholung', en: 'Pickup' } },
  { address: 'Leipziger Str. 45', city: 'Mitte, Berlin', status: 'active', tag: { de: 'ETA 9:26', en: 'ETA 9:26' } },
  { address: 'Schönhauser Allee 120', city: 'Prenzlauer Berg, Berlin', status: 'active', tag: { de: 'ETA 1:04', en: 'ETA 1:04' } },
  { address: 'Kottbusser Damm 33', city: 'Kreuzberg, Berlin', status: 'pending', tag: { de: 'Sep 19', en: 'Sep 19' } },
  { address: 'Kurfürstendamm 191', city: 'Charlottenburg, Berlin', status: 'completed', tag: { de: 'Sep 17', en: 'Sep 17' } },
];

const copy = {
  de: { title: 'Stopps heute', tabAll: 'Alle', tabOpen: 'Offen', tabDone: 'Erledigt' },
  en: { title: 'Stops Today', tabAll: 'All', tabOpen: 'Open', tabDone: 'Done' },
} as const;

interface Props {
  dark?: boolean;
  locale?: 'de' | 'en';
}

export function StopListMock({ dark = false, locale = 'de' }: Props) {
  const c = copy[locale];
  const t = {
    ...getMockTokens(dark),
    rowActive: dark ? 'bg-blue-950/40 border-l-2 border-blue-500' : 'bg-blue-50 border-l-2 border-blue-500',
    rowInactive: 'border-l-2 border-transparent',
    tabActive: dark ? 'bg-blue-900/40 text-blue-200' : 'bg-blue-50 text-blue-700',
    tabIdle: dark ? 'text-gray-400' : 'text-gray-500',
    icon: {
      pending: dark ? 'border-2 border-gray-500 bg-transparent' : 'border-2 border-gray-400 bg-transparent',
      active: dark ? 'bg-blue-400' : 'bg-blue-500',
      completed: dark ? 'bg-green-400' : 'bg-green-500',
    },
    tag: {
      active: dark ? 'bg-blue-900/40 text-blue-200' : 'bg-blue-50 text-blue-700',
      pending: dark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600',
      completed: dark ? 'bg-green-900/40 text-green-200' : 'bg-green-50 text-green-700',
    },
  } as const;

  return (
    <MockShell dark={dark}>
      <div className="flex h-full w-full min-w-0 flex-col text-left">
        <header className={`flex shrink-0 items-center justify-between gap-2 border-b px-3 py-2 ${t.border}`}>
          <p className={`text-sm font-semibold whitespace-nowrap overflow-hidden text-ellipsis ${t.text}`}>
            {c.title}
          </p>
          <div className="flex items-center gap-1">
            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${t.tabActive}`}>{c.tabAll}</span>
            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${t.tabIdle}`}>{c.tabOpen}</span>
            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${t.tabIdle}`}>{c.tabDone}</span>
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-hidden px-3 py-1">
          {stops.slice(0, 5).map((stop, index) => {
            const isLast = index === stops.length - 1;
            return (
              <div
                key={stop.address}
                className={`flex min-w-0 items-center justify-between gap-2 px-2 py-2 ${stop.status === 'active' ? t.rowActive : t.rowInactive} ${!isLast ? `border-b ${t.border}` : ''}`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span className={`h-5 w-5 shrink-0 rounded-full ${t.icon[stop.status]}`} />
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold whitespace-nowrap overflow-hidden text-ellipsis ${t.text}`}>{stop.address}</p>
                    <p className={`text-xs whitespace-nowrap overflow-hidden text-ellipsis ${t.muted}`}>{stop.city}</p>
                  </div>
                </div>
                <span className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${t.tag[stop.status]}`}>
                  {stop.tag[locale]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </MockShell>
  );
}

export function HeroDashboardMock({ dark = false, locale = 'de' }: Props) {
  return <StopListMock dark={dark} locale={locale} />;
}

export default HeroDashboardMock;
