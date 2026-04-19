import React from 'react';
import type { SectionHeroCopy } from '../config/types';
import { CTAButton } from '../components/ui/CTAButton';
import { CTAGroup } from '../components/ui/CTAGroup';
import { CenteredLayout } from '../components/layouts/CenteredLayout';
import { SplitGrid } from '../components/layouts/SplitGrid';
import { spacing, typography, maxTextWidth, globalBackground, ColorTheme, components } from '../config/design-system';

export type HeroProps = {
  copy: SectionHeroCopy;
  theme: ColorTheme;
  locale?: 'de' | 'en';
};

/**
 * Hero Section
 * Layout: SplitGrid
 * Alignment: Text column LEFT aligned
 * Section spacing: Top section.y.2xl, Bottom section.y.2xl
 * Internal spacing: H1 → subtitle block.y.md, Subtitle → CTAGroup block.y.md
 */
export function Hero({ copy, theme, locale = 'de' }: HeroProps) {
  return (
    <section id="hero" data-section-id="hero" className={`${spacing.section.y['2xl']} ${globalBackground.neutral.darkest}`}>
      <CenteredLayout>
        <SplitGrid>
          <div className="text-left">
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
                <a
                  href="#features"
                  className={`${components.button.secondary.base} bg-bg-default border border-border-subtle text-text-primary hover:bg-bg-neutral-hover hover:border-border-strong active:bg-bg-neutral-active active:border-border-strong cursor-pointer`}
                >
                  {copy.secondaryCtaLabel || 'Learn More'}
                </a>
              </CTAGroup>
            </div>
          </div>
          <div className="flex h-full min-h-0 w-full items-stretch justify-center lg:justify-end">
            <div className="relative h-full w-full min-h-[280px] max-w-xl overflow-hidden rounded-xl lg:min-h-[400px] lg:max-w-2xl">
              <img
                src="/images/hero-installation.jpg"
                alt="ZolarByte PV-Anlage Installation München"
                className="absolute inset-0 h-full w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </SplitGrid>
      </CenteredLayout>
    </section>
  );
}
