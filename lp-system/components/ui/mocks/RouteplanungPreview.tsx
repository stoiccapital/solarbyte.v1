import { MockShell, getMockTokens } from './mock-shell';

type StopItem = {
  num: number;
  address: string;
  driver: string;
  assigned: boolean;
};

const stops: StopItem[] = [
  { num: 1, address: 'Berliner Str. 45', driver: 'Ahmed K.', assigned: true },
  { num: 2, address: 'Karl-Marx-Allee 77', driver: 'Mehmet D.', assigned: true },
  { num: 3, address: 'Frankfurter Allee 12', driver: 'Lukas R.', assigned: true },
  { num: 4, address: 'Schönhauser Allee 89', driver: 'Svenja P.', assigned: true },
  { num: 5, address: 'Kottbusser Damm 23', driver: '', assigned: false },
];

const pinPositions = [
  { x: 35, y: 28 },
  { x: 88, y: 50 },
  { x: 145, y: 22 },
  { x: 168, y: 72 },
  { x: 96, y: 84 },
];

const copy = {
  de: {
    tourLabel: 'Tour 14 — 23. Juli',
    stopsLabel: '127 Stopps',
    driversLabel: '6 Fahrer',
    badgeLabel: 'Berechnet',
    noDriver: '—',
    statAvg: 'Ø 21 Stopps/Fahrer',
    statDuration: 'Dauer: 7h 40min',
    statDistance: 'Strecke: 312 km',
  },
  en: {
    tourLabel: 'Tour 14 — Jul 23',
    stopsLabel: '127 Stops',
    driversLabel: '6 Drivers',
    badgeLabel: 'Calculated',
    noDriver: '—',
    statAvg: 'Avg 21 Stops/Driver',
    statDuration: 'Duration: 7h 40min',
    statDistance: 'Distance: 312 km',
  },
} as const;

interface Props {
  dark?: boolean;
  locale?: 'de' | 'en';
}

export function RouteplanungPreview({ dark = false, locale = 'de' }: Props) {
  const c = copy[locale];
  const t = {
    ...getMockTokens(dark),
    badgePositive: 'bg-green-100 text-green-800',
    dotAssigned: dark ? 'bg-green-400' : 'bg-green-500',
    dotOpen: dark ? 'bg-gray-600' : 'bg-gray-400',
    numBadge: dark ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-700',
    mapBg: dark ? '#111827' : '#f9fafb',
    mapGridLine: dark ? '#1f2937' : '#e5e7eb',
    mapRoute: dark ? '#4b5563' : '#d1d5db',
    mapPinAssigned: dark ? '#4ade80' : '#16a34a',
    mapPinOpen: dark ? '#4b5563' : '#9ca3af',
    mapPinText: '#ffffff',
  } as const;

  return (
    <MockShell dark={dark}>
      <div className="flex h-full flex-col text-left">
        {/* Header */}
        <div className={`flex shrink-0 items-center gap-1.5 border-b px-3 py-2 ${t.border}`}>
          <span className={`font-mono text-xs whitespace-nowrap overflow-hidden text-ellipsis ${t.muted}`}>{c.tourLabel}</span>
          <span className={`font-mono text-xs shrink-0 ${t.faint}`}>·</span>
          <span className={`font-mono text-xs whitespace-nowrap shrink-0 ${t.muted}`}>{c.stopsLabel}</span>
          <span className={`font-mono text-xs shrink-0 ${t.faint}`}>·</span>
          <span className={`font-mono text-xs whitespace-nowrap shrink-0 ${t.muted}`}>{c.driversLabel}</span>
          <span className={`ml-auto shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${t.badgePositive}`}>{c.badgeLabel}</span>
        </div>

        {/* Body: two columns */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-hidden md:grid-cols-2">
          {/* Left: stop list */}
          <div className={`min-w-0 overflow-hidden p-3 md:border-r ${t.border}`}>
            {stops.map((stop, i) => (
              <div
                key={stop.num}
                className={`flex min-w-0 items-center gap-2 py-1.5 ${i < stops.length - 1 ? `border-b ${t.border}` : ''}`}
              >
                <span className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${t.numBadge}`}>
                  {stop.num}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={`text-xs font-semibold whitespace-nowrap overflow-hidden text-ellipsis ${t.text}`}>{stop.address}</p>
                  <p className={`text-xs whitespace-nowrap overflow-hidden text-ellipsis ${t.faint}`}>{stop.driver || c.noDriver}</p>
                </div>
                <span className={`h-2 w-2 shrink-0 rounded-full ${stop.assigned ? t.dotAssigned : t.dotOpen}`} />
              </div>
            ))}
          </div>

          {/* Right: schematic map */}
          <div className="min-w-0 overflow-hidden p-2">
            <svg
              viewBox="0 0 200 112"
              className="h-full w-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <rect width="200" height="112" fill={t.mapBg} />
              {/* Street grid */}
              {[28, 56, 84].map((y) => (
                <line key={`h${y}`} x1="0" y1={y} x2="200" y2={y} stroke={t.mapGridLine} strokeWidth="0.8" />
              ))}
              {[50, 100, 150].map((x) => (
                <line key={`v${x}`} x1={x} y1="0" x2={x} y2="112" stroke={t.mapGridLine} strokeWidth="0.8" />
              ))}
              {/* Route line */}
              <polyline
                points={pinPositions.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke={t.mapRoute}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Pins */}
              {stops.map((stop, i) => {
                const pos = pinPositions[i];
                if (!pos) return null;
                return (
                  <g key={stop.num}>
                    <circle cx={pos.x} cy={pos.y} r="8" fill={stop.assigned ? t.mapPinAssigned : t.mapPinOpen} />
                    <text
                      x={pos.x}
                      y={pos.y + 0.5}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={t.mapPinText}
                      fontSize="6.5"
                      fontWeight="700"
                    >
                      {stop.num}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Footer stat row */}
        <div className={`grid shrink-0 grid-cols-3 border-t px-3 py-2 ${t.border}`}>
          <span className={`text-xs whitespace-nowrap overflow-hidden text-ellipsis ${t.faint}`}>{c.statAvg}</span>
          <span className={`text-xs whitespace-nowrap overflow-hidden text-ellipsis ${t.faint}`}>{c.statDuration}</span>
          <span className={`text-xs whitespace-nowrap overflow-hidden text-ellipsis ${t.faint}`}>{c.statDistance}</span>
        </div>
      </div>
    </MockShell>
  );
}

export default RouteplanungPreview;
