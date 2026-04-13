type ManagerRow = {
  name: string;
  status: 'Aktiv' | 'Pause' | 'Fertig';
  progress: string;
};

const managerRows: ManagerRow[] = [
  { name: 'Ahmed K.', status: 'Aktiv', progress: '18 / 24 Stops' },
  { name: 'Mehmet D.', status: 'Aktiv', progress: '21 / 26 Stops' },
  { name: 'Lukas R.', status: 'Pause', progress: '11 / 20 Stops' },
  { name: 'Yusuf A.', status: 'Fertig', progress: '19 / 19 Stops' },
];

interface Props {
  dark?: boolean;
}

export function CrossDeviceMock({ dark = true }: Props) {
  const t = {
    bg: dark ? 'bg-[#0A0A0A]' : 'bg-[#FFFFFF]',
    panel: dark ? 'bg-[#0F0F0F]' : 'bg-[#FFFFFF]',
    border: dark ? 'border-gray-800' : 'border-gray-200',
    text: dark ? 'text-white' : 'text-gray-900',
    muted: dark ? 'text-gray-400' : 'text-gray-600',
    faint: dark ? 'text-gray-600' : 'text-gray-400',
    row: dark ? 'border-gray-800' : 'border-gray-100',
  };
  const frameBorder = dark ? 'border-white' : 'border-gray-200';
  const statusClassMap: Record<ManagerRow['status'], string> = dark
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
      <div className="grid h-full grid-cols-2 items-start gap-6 p-4">
        <div className="flex w-full flex-col items-center">
          <p className={`mb-2 font-mono text-xs ${t.faint}`}>Fahrer App</p>
          <div
            className={`mx-auto h-[420px] w-full max-w-[360px] rotate-0 rounded-none border p-4 shadow-[0_0_40px_rgba(255,255,255,0.04)] ${frameBorder}`}
          >
            <div className={`relative h-full w-full overflow-hidden p-3 ${dark ? 'bg-black/20' : t.panel}`}>
              <div className="relative z-10 mx-auto w-full max-w-[300px]">
                <div className={`mb-3 border-b pb-2 ${t.row}`}>
                  <p className={`font-mono text-xs ${t.muted}`}>Fahrer: Mehmet D.</p>
                  <p className="font-mono text-xs text-emerald-300">Status: Aktiv</p>
                </div>

                <div className={`mb-3 border p-3 ${t.row} ${t.bg}`}>
                  <p className={`mb-1 font-mono text-[11px] uppercase tracking-wide ${t.faint}`}>Nächster Stop</p>
                  <p className={`font-mono text-sm ${t.text}`}>Berliner Str. 14</p>
                  <p className={`mt-2 font-mono text-xs ${t.muted}`}>Stop 7 von 24</p>
                </div>

                <div className={`mb-4 border p-3 ${t.row} ${t.bg}`}>
                  <p className={`font-mono text-xs ${t.muted}`}>Route: Zone B / Block 3</p>
                  <p className={`mt-1 font-mono text-xs ${t.muted}`}>ETA: 13:40</p>
                </div>

                <button
                  type="button"
                  className="mt-auto w-full border border-gray-700 bg-gray-100 px-3 py-2 font-mono text-sm text-black"
                >
                  Stopp bestätigen
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-center">
          <p className={`mb-2 font-mono text-xs ${t.faint}`}>Manager App</p>
          <div
            className={`mx-auto h-[420px] w-full max-w-[360px] rotate-0 rounded-none border p-4 shadow-[0_0_40px_rgba(255,255,255,0.04)] ${frameBorder}`}
          >
            <div className={`relative h-full w-full overflow-hidden p-3 ${dark ? 'bg-black/20' : t.panel}`}>
              <div className="relative z-10 mx-auto w-full max-w-[300px]">
                <div className="flex items-center justify-between px-3 py-2">
                  <div />
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                    <span className={`font-mono text-xs ${t.muted}`}>Live</span>
                  </div>
                </div>

                <div className="px-3 py-2">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className={`text-left text-[11px] uppercase tracking-wide ${t.faint}`}>
                        <th className="px-2 py-2 font-medium">Name</th>
                        <th className="px-2 py-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {managerRows.map((row) => (
                        <tr key={row.name} className="[&:last-child_td]:border-b-0">
                          <td className={`border-b px-2 py-2 ${t.row}`}>
                            <p className={`text-sm ${t.text}`}>{row.name}</p>
                            <p className="text-xs font-mono text-gray-400">{row.progress}</p>
                          </td>
                          <td className={`border-b px-2 py-2 ${t.row}`}>
                            <span className={`inline-flex px-2 py-1 text-xs font-medium ${statusClassMap[row.status]}`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CrossDeviceMock;
