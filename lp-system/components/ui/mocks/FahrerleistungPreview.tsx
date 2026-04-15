import { MockShell, getMockTokens } from './mock-shell';
import { MockTable } from './mock-table';
import type { Column, Row } from './mock-table';

type DriverRow = {
  name: string;
  stopsPerHr: number;
  status: 'Aktiv' | 'Fertig';
};

const drivers: DriverRow[] = [
  { name: 'Markus W.', stopsPerHr: 14.2, status: 'Aktiv' },
  { name: 'Fatima A.', stopsPerHr: 12.8, status: 'Aktiv' },
  { name: 'Diego R.',  stopsPerHr: 11.9, status: 'Aktiv' },
  { name: 'Elena S.',  stopsPerHr: 10.5, status: 'Fertig' },
  { name: 'Karim B.',  stopsPerHr: 9.3,  status: 'Aktiv' },
];

const copy = {
  de: {
    statDate: 'Heute — 7 Fahrer aktiv',
    statAvg: 'Ø 11.4 Stopps/Std',
    statBest: 'Beste: Markus W.',
    colFahrer: 'Fahrer',
    colStopsPerHr: 'Stopps/Std',
    colStatus: 'Status',
    statusAktiv: 'Aktiv',
    statusFertig: 'Fertig',
  },
  en: {
    statDate: 'Today — 7 drivers active',
    statAvg: 'Avg 11.4 stops/hr',
    statBest: 'Best: Markus W.',
    colFahrer: 'Driver',
    colStopsPerHr: 'Stops/Hr',
    colStatus: 'Status',
    statusAktiv: 'Active',
    statusFertig: 'Done',
  },
} as const;

interface Props {
  dark?: boolean;
  locale?: 'de' | 'en';
}

export function FahrerleistungPreview({ dark = false, locale = 'de' }: Props) {
  const c = copy[locale];
  const t = getMockTokens(dark);

  const columns: Column[] = [
    { key: 'name',       header: c.colFahrer,    type: 'text'    },
    { key: 'stopsPerHr', header: c.colStopsPerHr, type: 'numeric' },
    { key: 'status',     header: c.colStatus,    type: 'badge'   },
  ];

  const rows: Row[] = drivers.map((row) => ({
    name:       row.name,
    stopsPerHr: String(row.stopsPerHr),
    status: {
      label:   row.status === 'Aktiv' ? c.statusAktiv : c.statusFertig,
      variant: row.status === 'Aktiv' ? 'positive'    : 'neutral',
    },
  }));

  return (
    <MockShell dark={dark}>
      <div className="flex h-full flex-col p-4 text-left">
        {/* Stat row */}
        <div className="mb-3 flex shrink-0 items-center gap-2 overflow-hidden font-mono text-xs">
          <span className={`whitespace-nowrap overflow-hidden text-ellipsis ${t.muted}`}>{c.statDate}</span>
          <span className={`shrink-0 ${t.faint}`}>·</span>
          <span className={`shrink-0 whitespace-nowrap ${t.muted}`}>{c.statAvg}</span>
          <span className={`shrink-0 ${t.faint}`}>·</span>
          <span className={`whitespace-nowrap overflow-hidden text-ellipsis ${t.muted}`}>{c.statBest}</span>
        </div>

        <MockTable columns={columns} rows={rows} dark={dark} />
      </div>
    </MockShell>
  );
}

export default FahrerleistungPreview;
