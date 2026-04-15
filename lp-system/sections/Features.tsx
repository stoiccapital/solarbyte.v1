import React from 'react';
import type { SectionFeaturesCopy } from '../config/types';
import { SplitGrid } from '../components/layouts/SplitGrid';
import { SingleColumn } from '../components/layouts/SingleColumn';
import { RouteplanungPreview } from '../components/ui/mocks/RouteplanungPreview';
import { FahrerleistungPreview } from '../components/ui/mocks/FahrerleistungPreview';
import { UmsatzPreview } from '../components/ui/mocks/UmsatzPreview';
import { spacing, typography, maxTextWidth, globalBackground, ColorTheme } from '../config/design-system';

export type FeaturesProps = {
  copy: SectionFeaturesCopy;
  theme: ColorTheme;
  locale?: 'de' | 'en';
};

/**
 * Features Section
 * Layout: SingleColumn or repeated SplitGrid rows
 * Section spacing: section.y.xl
 * Internal: H2 → subtitle block.y.md, Subtitle → first feature block.y.md
 * Between features: block.y.xl
 * Text blocks LEFT aligned
 */
export function Features({ copy, theme, locale = 'de' }: FeaturesProps) {
  const isDark = theme === 'dark';

  return (
    <section id="features" data-section-id="features" className={`${spacing.section.y.xl} ${globalBackground.neutral.darkest}`}>
      <SingleColumn>
        <div className={spacing.block.y.md}>
          <h2 className={`${typography.h2} text-text-primary`}>
            {copy.heading}
          </h2>
        </div>
        <div className={spacing.block.y.md}>
          <p className={`${typography.body} text-text-secondary`}>
            {copy.subtitle}
          </p>
        </div>
        {copy.items.map((item, index) => {
          const isRoutePlanning =
            item.title.toLowerCase().includes('routenplanung') ||
            item.title.toLowerCase().includes('route planning');
          const isDriverPerformance =
            item.title.toLowerCase().includes('fahrerleistung') ||
            item.title.toLowerCase().includes('driver performance');
          const isRevenue =
            item.title.toLowerCase().includes('umsatz') ||
            item.title.toLowerCase().includes('revenue');
          return (
            <div key={index} className={index < copy.items.length - 1 ? spacing.block.y.xl : ''}>
              <SplitGrid>
                <div className="text-left">
                  <div className={spacing.block.y.md}>
                    <h3 className={`${typography.h3} text-text-primary`}>
                      {item.title}
                    </h3>
                  </div>
                  <p className={`${typography.body} text-text-secondary ${maxTextWidth}`}>
                    {item.body}
                  </p>
                </div>
                <div className="flex h-full items-stretch justify-center lg:justify-end">
                  {isRoutePlanning ? (
                    <div className="h-full w-full">
                      <RouteplanungPreview dark={isDark} locale={locale} />
                    </div>
                  ) : isDriverPerformance ? (
                    <div className="h-full w-full">
                      <FahrerleistungPreview dark={isDark} locale={locale} />
                    </div>
                  ) : isRevenue ? (
                    <div className="h-full w-full">
                      <UmsatzPreview dark={isDark} locale={locale} />
                    </div>
                  ) : (
                    <div className="w-full max-w-xl lg:max-w-2xl aspect-video rounded-xl border border-border-subtle bg-bg-neutral flex items-center justify-center">
                      <div className="text-text-muted text-sm">Preview</div>
                    </div>
                  )}
                </div>
              </SplitGrid>
            </div>
          );
        })}
      </SingleColumn>
    </section>
  );
}
