import React from 'react';
import type { SectionHeroCopy } from '../config/types';
import { CTAButton } from '../components/ui/CTAButton';
import { CTAGroup } from '../components/ui/CTAGroup';
import { HeroDashboardMock } from '../components/ui/mocks/HeroDashboardMock';
import { SplitGrid } from '../components/layouts/SplitGrid';
import { CenteredLayout } from '../components/layouts/CenteredLayout';
import { spacing, typography, maxTextWidth, globalBackground, ColorTheme } from '../config/design-system';

export type HeroAgencyLpProps = {
  copy: SectionHeroCopy;
  theme: ColorTheme;
  locale?: 'de' | 'en';
};

/**
 * Hero Section for Agency Landing Page
 * Layout: SplitGrid (text left, preview mock right)
 * Alignment: Text column LEFT aligned
 * Section spacing: Top section.y.2xl, Bottom section.y.2xl
 * Internal spacing: H1 → subtitle block.y.md, Subtitle → CTAGroup block.y.md
 * Visual: Premium landing page preview mock on the right
 */
export function HeroAgencyLp({ copy, theme, locale = 'de' }: HeroAgencyLpProps) {
  const isDark = theme === 'dark';

  return (
    <section id="hero" data-section-id="hero" className={`${spacing.section.y['2xl']} ${globalBackground.neutral.darkest}`}>
      <CenteredLayout>
        <SplitGrid>
          <div className="text-left">
            {copy.eyebrow && (
              <div className={`${typography.label} text-text-muted ${spacing.block.y.sm}`}>
                {copy.eyebrow}
              </div>
            )}
            <h1 className={`${typography.h1} text-text-primary ${spacing.block.y.md}`}>
              {copy.title}
            </h1>
            {copy.subtitle && (
              <p className={`${typography.body} text-text-secondary ${maxTextWidth} ${spacing.block.y.md}`}>
                {copy.subtitle}
              </p>
            )}
            <div className={spacing.block.y.md}>
              <CTAGroup align="left" stack="horizontal">
                <CTAButton variant="primary" theme={theme} label={copy.primaryCtaLabel} locale={locale} />
                {copy.secondaryCtaLabel && (
                  <CTAButton variant="ghost" theme={theme} label={copy.secondaryCtaLabel} />
                )}
              </CTAGroup>
            </div>
          </div>
          <div className="flex h-full items-stretch justify-center lg:justify-end">
            <div className="h-full w-full">
              <HeroDashboardMock dark={isDark} />
            </div>
          </div>
        </SplitGrid>
      </CenteredLayout>
    </section>
  );
}

