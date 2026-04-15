import React from 'react';

/**
 * Driver Performance Icon — bar chart with axis
 * fill="#000000" replaced with currentColor for theme compatibility.
 */
export function DriverPerformanceIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <rect x="56"  y="317.484" width="80" height="146.516" fill="currentColor" />
      <rect x="176" y="237.484" width="80" height="226.516" fill="currentColor" />
      <rect x="296" y="141.484" width="80" height="322.516" fill="currentColor" />
      <rect x="416" y="45.484"  width="80" height="418.516" fill="currentColor" />
      <polygon points="16,496 16,0 0,0 0,496 0,512 16,512 512,512 512,496" fill="currentColor" />
    </svg>
  );
}
