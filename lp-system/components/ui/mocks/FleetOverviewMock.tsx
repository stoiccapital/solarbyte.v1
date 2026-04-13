type FleetRow = {
  driver: string;
  status: 'Aktiv' | 'Pause' | 'Fertig';
  stops: string;
  location: string;
  updated: string;
};

const fleetRows: FleetRow[] = [
  {
    driver: 'Ahmed K.',
    status: 'Aktiv',
    stops: '18 / 24 Stops',
    location: 'Berliner Str. 14',
    updated: 'vor 2 Min',
  },
  {
    driver: 'Mehmet D.',
    status: 'Aktiv',
    stops: '21 / 26 Stops',
    location: 'Karl-Marx-Allee 82',
    updated: 'vor 1 Min',
  },
  {
    driver: 'Lukas R.',
    status: 'Pause',
    stops: '11 / 20 Stops',
    location: 'Mullerstr. 47',
    updated: 'vor 5 Min',
  },
  {
    driver: 'Svenja P.',
    status: 'Aktiv',
    stops: '16 / 22 Stops',
    location: 'Leipziger Str. 102',
    updated: 'vor 3 Min',
  },
  {
    driver: 'Yusuf A.',
    status: 'Fertig',
    stops: '19 / 19 Stops',
    location: 'Frankfurter Allee 9',
    updated: 'vor 8 Min',
  },
  {
    driver: 'Nina T.',
    status: 'Aktiv',
    stops: '27 / 31 Stops',
    location: 'Warschauer Str. 63',
    updated: 'vor 2 Min',
  },
];

interface Props {
  dark?: boolean;
}

export function FleetOverviewMock({ dark = true }: Props) {
  const t = {
    bg: dark ? 'bg-[#0A0A0A]' : 'bg-[#FFFFFF]',
    panel: dark ? 'bg-[#0F0F0F]' : 'bg-[#FFFFFF]',
    border: dark ? 'border-gray-800' : 'border-gray-200',
    text: dark ? 'text-white' : 'text-gray-900',
    muted: dark ? 'text-gray-400' : 'text-gray-600',
    faint: dark ? 'text-gray-600' : 'text-gray-400',
    row: dark ? 'border-gray-800' : 'border-gray-100',
  };
  const statusClassMap: Record<FleetRow['status'], string> = dark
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
    <section className={`h-[480px] w-full overflow-hidden border ${t.border} ${t.bg}`}>
      <header className={`flex h-12 items-center border-b px-4 ${t.border}`}>
        <p className={`font-mono text-sm tracking-tight ${t.muted}`}>
          6 Fahrer · 4 Aktiv · 112 Stops heute
        </p>
      </header>

      <div className="h-[calc(100%-3rem)] overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className={`border-b text-left text-xs uppercase tracking-wide ${t.row} ${t.muted}`}>
              <th className="px-4 py-3 font-medium">Fahrer</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Stops</th>
              <th className="px-4 py-3 font-medium">Position</th>
              <th className="px-4 py-3 font-medium">Letztes Update</th>
            </tr>
          </thead>
          <tbody>
            {fleetRows.map((row) => (
              <tr key={row.driver} className={`border-b ${t.row} last:border-b-0`}>
                <td className={`px-4 py-3 text-sm ${t.text}`}>{row.driver}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium ${statusClassMap[row.status]}`}>
                    {row.status}
                  </span>
                </td>
                <td className={`px-4 py-3 font-mono text-xs ${t.muted}`}>{row.stops}</td>
                <td className={`px-4 py-3 text-sm ${t.muted}`}>{row.location}</td>
                <td className={`px-4 py-3 font-mono text-xs ${t.faint}`}>{row.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default FleetOverviewMock;
