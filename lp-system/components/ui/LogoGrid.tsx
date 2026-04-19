import React from 'react';
import { LogoCell } from './LogoCell';
import { spacing, layout, ColorTheme } from '../../config/design-system';

export type LogoGridProps = {
  logos: { src?: string; alt: string }[];
  theme: ColorTheme;
  className?: string;
};

/**
 * LogoGrid Component
 * Centered logo row: 2×2 on small screens, single row of 4 from md breakpoint.
 */
export function LogoGrid({ logos, theme, className = '' }: LogoGridProps) {
  return (
    <div className={`mx-auto w-full ${layout.container.maxWidth} ${className}`}>
      <div
        className={`
          grid
          grid-cols-2
          md:grid-cols-4
          ${spacing.grid.x.md}
          ${spacing.grid.y.md}
          items-center
          justify-items-center
        `}
      >
        {logos.map((logo, index) => (
          <LogoCell
            key={index}
            src={logo.src}
            alt={logo.alt}
            theme={theme}
            wrapperClassName="w-full max-w-[220px] md:max-w-none"
          />
        ))}
      </div>
    </div>
  );
}
