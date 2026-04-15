import { getMockTokens } from './mock-shell';

// ─── Public types ─────────────────────────────────────────────────────────────

export type BadgeVariant = 'positive' | 'warning' | 'negative' | 'neutral';

export type Column = {
  key: string;
  header: string;
  type: 'text' | 'numeric' | 'badge';
};

export type Row = {
  [key: string]: string | { label: string; variant: BadgeVariant };
};

export interface MockTableProps {
  columns: Column[];
  rows: Row[];
  dark?: boolean;
}

// ─── Badge colour map ─────────────────────────────────────────────────────────

const BADGE: Record<BadgeVariant, string> = {
  positive: 'bg-green-100 text-green-800',
  warning:  'bg-amber-100 text-amber-800',
  negative: 'bg-red-100 text-red-700',
  neutral:  'bg-gray-100 text-gray-600',
};

// ─── Component ────────────────────────────────────────────────────────────────

export function MockTable({ columns, rows, dark = false }: MockTableProps) {
  const t = getMockTokens(dark);

  // ── Validation ──────────────────────────────────────────────────────────────
  if (columns.length > 3) {
    console.error(
      `MockTable: received ${columns.length} columns — max is 3. Only the first 3 will be rendered.`,
    );
  }
  if (rows.length < 3) {
    console.error(`MockTable: received ${rows.length} rows — min is 3.`);
  }

  const safeCols = columns.slice(0, 3);
  const safeRows = rows.slice(0, 5);

  // ── Row backgrounds ─────────────────────────────────────────────────────────
  // Odd/even layout colours — not theme tokens per spec.
  // Dark equivalents keep content readable against the shell background.
  const oddBg  = dark ? 'bg-transparent' : 'bg-white';
  const evenBg = dark ? 'bg-gray-800/20'  : 'bg-gray-50';

  // ── Cell base classes ────────────────────────────────────────────────────────
  // px-4 = default column gap; never below px-3 or above px-6
  const cell = 'px-4 py-2 whitespace-nowrap overflow-hidden text-ellipsis';

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="w-full overflow-x-auto">
    <table className="w-full border-collapse" style={{ tableLayout: 'auto' }}>
      {/*
        table-layout: auto + w-full — table fills container.
        Numeric and badge th/td get width: 1px + whiteSpace: nowrap — browser
        expands them just enough to fit content, no more.
        Text column fills all remaining space and truncates with ellipsis.
      */}

      <thead>
        <tr>
          {safeCols.map((col) => {
            const squeeze = col.type !== 'text'
              ? { width: '1px', whiteSpace: 'nowrap' as const }
              : undefined;
            return (
              <th
                key={col.key}
                className={`${cell} text-left text-xs font-medium border-b ${t.border} ${t.muted}`}
                style={squeeze}
              >
                {col.header}
              </th>
            );
          })}
        </tr>
      </thead>

      <tbody>
        {safeRows.map((row, i) => (
          <tr key={i} className={i % 2 === 0 ? oddBg : evenBg}>
            {safeCols.map((col) => {
              const value = row[col.key];
              const alignClass = col.type === 'numeric' ? 'text-right' : 'text-left';
              const squeeze = col.type !== 'text'
                ? { width: '1px', whiteSpace: 'nowrap' as const }
                : undefined;

              // Badge cell — object with variant, or plain string fallback → neutral
              if (col.type === 'badge') {
                const isBadgeObj = value != null && typeof value === 'object' && 'variant' in value;
                const badge = isBadgeObj
                  ? (value as { label: string; variant: BadgeVariant })
                  : { label: typeof value === 'string' ? value : '', variant: 'neutral' as BadgeVariant };
                return (
                  <td key={col.key} className={`${cell} text-left`} style={squeeze}>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${BADGE[badge.variant]}`}>
                      {badge.label}
                    </span>
                  </td>
                );
              }

              // Text / numeric cell
              return (
                <td key={col.key} className={`${cell} text-sm ${alignClass} ${t.text}`} style={squeeze}>
                  {typeof value === 'string' ? value : ''}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}
