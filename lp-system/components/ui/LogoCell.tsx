import React from 'react';
import { spacing, colors, components, ColorTheme } from '../../config/design-system';

export type LogoCellProps = {
  src?: string;
  alt: string;
  theme: ColorTheme;
  className?: string;
  wrapperClassName?: string;
};

/**
 * LogoCell Component
 * Single logo cell with normalized styling
 * Owns: Internal padding, logo height, border styling
 * Does NOT own: Section-level spacing
 */
export function LogoCell({ src, alt, theme, className = '', wrapperClassName = '' }: LogoCellProps) {
  const themeColors = colors[theme];
  const isDark = theme === 'dark';
  
  const borderClass = isDark ? colors.dark.divider.subtle : themeColors.divider.subtle;
  const opacityClass = isDark ? 'opacity-70 hover:opacity-100' : 'opacity-80 hover:opacity-100';

  return (
    <div
      className={`
        ${spacing.logo.pad.md}
        ${borderClass}
        border
        w-full
        h-12
        md:h-14
        min-h-[44px]
        flex
        items-center
        justify-center
        overflow-hidden
        ${components.transition.default}
        ${wrapperClassName}
      `}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`
            ${spacing.logo.height.md}
            w-auto
            object-contain
            ${opacityClass}
            ${components.transition.default}
            ${className}
          `}
        />
      ) : (
        <div className={`
          w-full
          text-text-muted
          text-xs
          text-center
          wrap-break-word
          leading-tight
          px-1
          ${opacityClass}
          ${className}
        `}>
          {alt}
        </div>
      )}
    </div>
  );
}
