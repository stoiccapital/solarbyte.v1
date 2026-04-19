import React from 'react';
import type { SectionFeaturesCopy } from '../config/types';
import { SplitGrid } from '../components/layouts/SplitGrid';
import { SingleColumn } from '../components/layouts/SingleColumn';
import { MediaPlaceholder } from '../components/ui/MediaPlaceholder';
import { spacing, typography, maxTextWidth, globalBackground, ColorTheme } from '../config/design-system';

const FEATURE_MEDIA: { src: string; alt: string }[] = [
  { src: '/images/pv-anlage.jpg', alt: 'PV-Anlage Installation München' },
  { src: '/images/e-check.jpg', alt: 'E-Check Elektroinstallation' },
  { src: '/images/wallbox.jpg', alt: 'Wallbox E-Mobilität Installation' },
];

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
export function Features({ copy, ..._rest }: FeaturesProps) {
  void _rest;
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
        {copy.items.map((item, index) => (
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
              <div className="flex h-full min-h-0 w-full items-center justify-center lg:justify-end">
                {FEATURE_MEDIA[index] ? (
                  <div className="relative aspect-16/10 w-full max-w-xl overflow-hidden rounded-xl border border-border-subtle lg:max-w-2xl">
                    <img
                      src={FEATURE_MEDIA[index].src}
                      alt={FEATURE_MEDIA[index].alt}
                      className="absolute inset-0 h-full w-full rounded-xl object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <MediaPlaceholder />
                )}
              </div>
            </SplitGrid>
          </div>
        ))}
      </SingleColumn>
    </section>
  );
}
