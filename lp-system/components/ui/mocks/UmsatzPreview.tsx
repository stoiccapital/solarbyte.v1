import { MockShell, getMockTokens } from './mock-shell';
import { MockTable } from './mock-table';
import type { Column, Row } from './mock-table';

const copy = {
  de: {
    statRevenue: 'Umsatz heute: €4.820',
    statPerHour: 'Ø €68/Std',
    statDrivers: '7 Fahrer aktiv',
    colFahrer: 'Fahrer',
    colRevenue: 'Umsatz',
    colPerHour: '€/Std',
    rowTotal: 'Gesamt',
    totalRevenue: '€4.820',
    totalPerHour: '€68',
  },
  en: {
    statRevenue: 'Revenue today: €4,820',
    statPerHour: 'Avg €68/hr',
    statDrivers: '7 drivers active',
    colFahrer: 'Driver',
    colRevenue: 'Revenue',
    colPerHour: '€/Hr',
    rowTotal: 'Total',
    totalRevenue: '€4,820',
    totalPerHour: '€68',
  },
} as const;

interface Props {
  dark?: boolean;
  locale?: 'de' | 'en';
}

export function UmsatzPreview({ dark = false, locale = 'de' }: Props) {
  const c = copy[locale];
  const t = getMockTokens(dark);

  const columns: Column[] = [
    { key: 'name',    header: c.colFahrer,  type: 'text'    },
    { key: 'revenue', header: c.colRevenue, type: 'numeric' },
    { key: 'perHour', header: c.colPerHour, type: 'numeric' },
  ];

  // 4 data rows + 1 totals row = 5 rows (MockTable max)
  const rows: Row[] = [
    { name: 'Markus W.', revenue: '€892', perHour: '€78' },
    { name: 'Fatima A.', revenue: '€756', perHour: '€74' },
    { name: 'Diego R.',  revenue: '€680', perHour: '€68' },
    { name: 'Elena S.',  revenue: '€492', perHour: '€62' },
    { name: c.rowTotal,  revenue: c.totalRevenue, perHour: c.totalPerHour },
  ];

  return (
    <MockShell dark={dark}>
      <div className="flex h-full flex-col p-4 text-left">
        {/* Stat row */}
        <div className="mb-3 flex shrink-0 items-center gap-2 overflow-hidden font-mono text-xs">
          <span className={`whitespace-nowrap overflow-hidden text-ellipsis ${t.muted}`}>{c.statRevenue}</span>
          <span className={`shrink-0 ${t.faint}`}>·</span>
          <span className={`shrink-0 whitespace-nowrap ${t.muted}`}>{c.statPerHour}</span>
          <span className={`shrink-0 ${t.faint}`}>·</span>
          <span className={`shrink-0 whitespace-nowrap ${t.muted}`}>{c.statDrivers}</span>
        </div>

        <MockTable columns={columns} rows={rows} dark={dark} />
      </div>
    </MockShell>
  );
}

export default UmsatzPreview;
