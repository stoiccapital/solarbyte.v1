type DashboardRow = {
  name: string;
  status: 'Aktiv' | 'Pause' | 'Fertig';
  stops: string;
  updated: string;
};

const rows: DashboardRow[] = [
  { name: 'Ahmed K.', status: 'Aktiv', stops: '18 / 24 Stops', updated: 'vor 2 Min' },
  { name: 'Mehmet D.', status: 'Aktiv', stops: '21 / 26 Stops', updated: 'vor 1 Min' },
  { name: 'Lukas R.', status: 'Pause', stops: '11 / 20 Stops', updated: 'vor 5 Min' },
  { name: 'Yusuf A.', status: 'Fertig', stops: '19 / 19 Stops', updated: 'vor 8 Min' },
];

interface Props {
  dark?: boolean;
}

export function HeroDashboardMock({ dark = true }: Props) {
  const t = {
    bg: dark ? 'bg-[#0A0A0A]' : 'bg-[#FFFFFF]',
    panel: dark ? 'bg-[#0F0F0F]' : 'bg-[#FFFFFF]',
    border: dark ? 'border-gray-800' : 'border-gray-200',
    text: dark ? 'text-white' : 'text-gray-900',
    muted: dark ? 'text-gray-400' : 'text-gray-600',
    faint: dark ? 'text-gray-600' : 'text-gray-400',
    row: dark ? 'border-gray-800' : 'border-gray-100',
  };
  const statusClassMap: Record<DashboardRow['status'], string> = dark
    ? {
        Aktiv: 'bg-emerald-900/40 text-emerald-300 border border-emerald-800/60',
        Pause: 'bg-amber-900/35 text-amber-300 border border-amber-800/60',
        Fertig: 'bg-gray-800 text-gray-300 border border-gray-700',
      }
    : {
        Aktiv: 'bg-green-100 text-green-800',
        Pause: 'bg-amber-100 text-amber-800',
        Fertig: 'bg-gray-100 text-gray-600',
      };

  return (
    <section
      className={`h-[320px] w-full border ${t.border} ${t.panel} ${
        dark
          ? 'shadow-[0_-20px_60px_rgba(59,130,246,0.08)]'
          : 'shadow-[0_-20px_60px_rgba(0,0,0,0.06)]'
      }`}
    >
      <header className={`flex items-center justify-between border-b px-4 py-3 font-mono text-sm ${t.border} ${t.muted}`}>
        <span>6 Fahrer</span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
          <span>4 Aktiv</span>
        </span>
        <span>112 Stops heute</span>
      </header>

      <div className="h-[calc(100%-5.5rem)] overflow-hidden px-4 py-3">
        <table className="w-full border-collapse">
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className={`border-b ${t.row} last:border-b-0`}>
                <td className={`py-3 text-sm ${t.text}`}>{row.name}</td>
                <td className="py-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium ${statusClassMap[row.status]}`}>
                    {row.status}
                  </span>
                </td>
                <td className={`py-3 font-mono text-xs ${t.muted}`}>{row.stops}</td>
                <td className={`py-3 text-right font-mono text-xs ${t.faint}`}>{row.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className={`grid grid-cols-3 border-t px-4 py-2 font-mono text-xs ${t.border} ${t.faint}`}>
        <span className="text-left">Optimiert in 2s</span>
        <span className="text-center">Routen aktiv</span>
        <span className="text-right">Keine manuellen Eingriffe</span>
      </footer>
    </section>
  );
}

export default HeroDashboardMock;
