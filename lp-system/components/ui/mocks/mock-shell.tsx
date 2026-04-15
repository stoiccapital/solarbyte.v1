import React from 'react';

export function getMockTokens(dark: boolean) {
  if (dark) {
    return {
      bg: 'bg-[#0A0A0A]',
      panel: 'bg-[#0A0A0A]',
      border: 'border-gray-800',
      text: 'text-white',
      muted: 'text-gray-400',
      faint: 'text-gray-600',
      row: 'border-gray-800',
    };
  }

  return {
    bg: 'bg-white',
    panel: 'bg-white',
    border: 'border-gray-200',
    text: 'text-gray-900',
    muted: 'text-gray-500',
    faint: 'text-gray-400',
    row: 'border-gray-200',
  };
}

export function MockShell({ dark = false, children }: { dark?: boolean; children: React.ReactNode }) {
  const t = getMockTokens(dark);

  return (
    <div
      className={`w-full h-full min-h-[300px] overflow-x-hidden overflow-y-hidden py-6 md:py-8 text-left ${t.bg}`}
    >
      <div className={`h-full w-full min-w-0 border rounded-lg shadow-sm ${t.border}`}>
        {children}
      </div>
    </div>
  );
}
