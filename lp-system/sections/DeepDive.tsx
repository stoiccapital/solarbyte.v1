import React from 'react';
import type { SectionDeepDiveCopy } from '../config/types';
import { SplitGrid } from '../components/layouts/SplitGrid';
import { SingleColumn } from '../components/layouts/SingleColumn';
import { HowItWorksMock } from '../components/ui/mocks/HowItWorksMock';
import { spacing, typography, maxTextWidth, globalBackground, ColorTheme } from '../config/design-system';

export type DeepDiveProps = {
  copy: SectionDeepDiveCopy;
  theme: ColorTheme;
  locale?: 'de' | 'en';
};

/**
 * Deep Dive Section
 * Layout: SingleColumn or SplitGrid (text + media)
 * Section spacing: section.y.xl
 * Internal: H2 → body block.y.md, Body → media block.y.lg
 */
export function DeepDive({ copy, theme, locale = 'de' }: DeepDiveProps) {
  const isDark = theme === 'dark';
  return (
    <section id="deep-dive" data-section-id="deep-dive" className={`${spacing.section.y.xl} ${globalBackground.neutral.darkest}`}>
      <SingleColumn>
        <SplitGrid>
          <div className="text-left">
            <h2 className={`${typography.h2} text-text-primary ${spacing.block.y.md}`}>
              {copy.heading}
            </h2>
            <p className={`${typography.body} text-text-secondary ${maxTextWidth} ${spacing.block.y.lg}`}>
              {copy.subtitle}
            </p>
          </div>
          <div className="flex h-full items-stretch justify-center lg:justify-end">
            <div className="h-full w-full">
              <HowItWorksMock dark={isDark} locale={locale} />
            </div>
          </div>
        </SplitGrid>
      </SingleColumn>
    </section>
  );
}
