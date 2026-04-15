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
 * Renders logos in a centered 4×2 grid (desktop) or 2×4 grid (mobile)
 * Owns: Grid layout, column count, gap tokens, centering via mx-auto + max-width
 * Does NOT own: Section-level spacing, logo styling
 */
export function LogoGrid({ logos, theme, className = '' }: LogoGridProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Phone: horizontal swipe carousel */}
      <div className="-mx-6 overflow-x-auto px-6 md:hidden">
        <div className={`flex w-max snap-x snap-mandatory ${spacing.grid.x.md}`}>
          {logos.map((logo, index) => (
            <LogoCell
              key={index}
              src={logo.src}
              alt={logo.alt}
              theme={theme}
              wrapperClassName="w-[46vw] min-w-[140px] max-w-[170px] shrink-0 snap-start"
            />
          ))}
        </div>
      </div>

      {/* Tablet/Desktop: grid */}
      <div className={`
        hidden
        md:grid
        md:grid-cols-4
        ${spacing.grid.x.md}
        ${spacing.grid.y.md}
        items-center
        justify-items-center
        ${layout.container.maxWidth}
        w-full
        mx-auto
      `}>
        {logos.map((logo, index) => (
          <LogoCell
            key={index}
            src={logo.src}
            alt={logo.alt}
            theme={theme}
            wrapperClassName="w-full"
          />
        ))}
      </div>
    </div>
  );
}
