import React from 'react';
import type { SectionProblemCopy } from '../config/types';
import { CenteredLayout } from '../components/layouts/CenteredLayout';
import { FeatureCard } from '../components/ui/FeatureCard';
import { spacing, typography, globalBackground, ColorTheme } from '../config/design-system';

export type ProblemProps = {
  copy: SectionProblemCopy;
  theme: ColorTheme;
};

/**
 * Problem Section
 * Layout: CenteredLayout
 * Alignment: LEFT
 * Section spacing: section.y.xl top/bottom
 * Internal: H2 → subtitle block.y.md, Subtitle → FeatureCard grid block.y.md
 * Grid: 3 columns on desktop, 1 on mobile, gaps via grid tokens
 */
export function Problem({ copy, theme }: ProblemProps) {
  const problemCards = copy.items.map((item, index) => (
    <FeatureCard
      key={index}
      icon={<div className={`${typography.textXs}`}>⚡</div>}
      title={item.title}
      body={item.body}
      theme={theme}
    />
  ));

  return (
    <section id="problem" data-section-id="problem" className={`${spacing.section.y.xl} ${globalBackground.neutral.darkest}`}>
      <CenteredLayout>
        <h2 className={`${typography.h2} text-text-primary ${spacing.block.y.md}`}>
          {copy.heading}
        </h2>
        <p className={`${typography.body} text-text-secondary ${spacing.block.y.md}`}>
          {copy.subtitle}
        </p>
        <div className={`grid grid-cols-1 md:grid-cols-3 ${spacing.grid.x.md} ${spacing.grid.y.md}`}>
          {problemCards}
        </div>
      </CenteredLayout>
    </section>
  );
}
