type DriverRoute = {
  id: string;
  name: string;
  stops: string;
  eta: string;
  color: string;
  path: string;
  markers: Array<{ x: number; y: number }>;
};

const routes: DriverRoute[] = [
  {
    id: 'd1',
    name: 'Fahrer 01',
    stops: '24 Stops',
    eta: '3h 20min',
    color: '#3B82F6',
    path: 'M30 220 L120 160 L190 175 L280 110 L360 128 L430 82 L520 96',
    markers: [
      { x: 30, y: 220 },
      { x: 120, y: 160 },
      { x: 280, y: 110 },
      { x: 430, y: 82 },
      { x: 520, y: 96 },
    ],
  },
  {
    id: 'd2',
    name: 'Fahrer 02',
    stops: '15 Stops',
    eta: '2h 05min',
    color: '#F59E0B',
    path: 'M50 70 L140 120 L210 92 L300 170 L390 150 L470 210 L540 236',
    markers: [
      { x: 50, y: 70 },
      { x: 140, y: 120 },
      { x: 300, y: 170 },
      { x: 470, y: 210 },
      { x: 540, y: 236 },
    ],
  },
  {
    id: 'd3',
    name: 'Fahrer 03',
    stops: '8 Stops',
    eta: '1h 10min',
    color: '#10B981',
    path: 'M40 260 L130 252 L220 232 L300 260 L380 236 L460 262 L530 280',
    markers: [
      { x: 40, y: 260 },
      { x: 220, y: 232 },
      { x: 380, y: 236 },
      { x: 530, y: 280 },
    ],
  },
];

interface Props {
  dark?: boolean;
}

export function RouteOptimizationMock({ dark = true }: Props) {
  const t = {
    bg: dark ? 'bg-[#0A0A0A]' : 'bg-[#FFFFFF]',
    panel: dark ? 'bg-[#0F0F0F]' : 'bg-[#FFFFFF]',
    border: dark ? 'border-gray-800' : 'border-gray-200',
    text: dark ? 'text-white' : 'text-gray-900',
    muted: dark ? 'text-gray-400' : 'text-gray-600',
    faint: dark ? 'text-gray-600' : 'text-gray-400',
    row: dark ? 'border-gray-800' : 'border-gray-100',
    mapGrid: dark ? '#1F2937' : '#E5E7EB',
    mapBg: dark ? '#0A0A0A' : '#FFFFFF',
    mapStrokeBg: dark ? '#0A0A0A' : '#FFFFFF',
  };

  return (
    <section className={`h-[480px] w-full overflow-hidden border ${t.border} ${t.bg}`}>
      <header className={`flex h-12 items-center border-b px-4 ${t.border}`}>
        <p className={`font-mono text-sm tracking-tight ${t.muted}`}>
          47 Stops · 3 Fahrer · Optimiert in 2s
        </p>
      </header>

      <div className="flex h-[calc(100%-3rem)] flex-col md:flex-row">
        <aside className={`border-b border-r-0 p-3 md:w-72 md:border-b-0 md:border-r ${t.border}`}>
          <div className="grid gap-2">
            {routes.map((route) => (
              <article key={route.id} className={`border p-3 ${t.border} ${dark ? 'bg-black/20' : t.panel}`}>
                <div className="mb-2 flex items-center justify-between">
                  <p className={`text-sm ${t.text}`}>{route.name}</p>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: route.color }} />
                </div>
                <p className={`font-mono text-xs ${t.muted}`}>{route.stops}</p>
                <p className={`font-mono text-xs ${t.faint}`}>{route.eta}</p>
              </article>
            ))}
          </div>
        </aside>

        <div className="relative flex-1">
          <svg
            className="h-full w-full"
            viewBox="0 0 560 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Route optimization map mock"
            role="img"
          >
            <rect x="0" y="0" width="560" height="320" fill={t.mapBg} />

            <g stroke={t.mapGrid} strokeWidth="1">
              <path d="M0 40 H560" />
              <path d="M0 80 H560" />
              <path d="M0 120 H560" />
              <path d="M0 160 H560" />
              <path d="M0 200 H560" />
              <path d="M0 240 H560" />
              <path d="M0 280 H560" />
              <path d="M80 0 V320" />
              <path d="M160 0 V320" />
              <path d="M240 0 V320" />
              <path d="M320 0 V320" />
              <path d="M400 0 V320" />
              <path d="M480 0 V320" />
            </g>

            {routes.map((route) => (
              <g key={route.id}>
                <path d={route.path} stroke={route.color} strokeWidth="3" />
                {route.markers.map((marker, idx) => (
                  <circle
                    key={`${route.id}-${idx}`}
                    cx={marker.x}
                    cy={marker.y}
                    r="4"
                    fill={route.color}
                    stroke={t.mapStrokeBg}
                    strokeWidth="1.5"
                  />
                ))}
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

export default RouteOptimizationMock;
