import React from 'react';
import type { SectionDeepDiveCopy } from '../config/types';
import { SplitGrid } from '../components/layouts/SplitGrid';
import { SingleColumn } from '../components/layouts/SingleColumn';
import { spacing, typography, maxTextWidth, globalBackground, ColorTheme } from '../config/design-system';

export type DeepDiveProps = {
  copy: SectionDeepDiveCopy;
  theme: ColorTheme;
  locale?: 'de' | 'en';
};

/**
 * Deep Dive Section
 * Layout: SplitGrid — copy left, vertical stepper right (stacked on mobile).
 */
export function DeepDive({ copy, theme: _theme, locale: _locale = 'de' }: DeepDiveProps) {
  const steps = copy.steps;
  const isLast = (index: number) => index === steps.length - 1;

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
          <div className="flex h-full w-full items-start justify-center lg:justify-end">
            <ol className="flex w-full max-w-xl flex-col gap-8 lg:max-w-none">
              {steps.map((step, index) => (
                <li key={index} className="flex min-h-0 gap-4">
                  <div className="flex w-10 shrink-0 flex-col items-center self-stretch">
                    <span className="relative z-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-strong bg-bg-default text-sm font-semibold text-text-primary">
                      {index + 1}
                    </span>
                    {!isLast(index) ? (
                      <div className="mt-2 min-h-2 w-px flex-1 bg-border-subtle" aria-hidden />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className={`${typography.h3} text-text-primary ${spacing.element.y.xs}`}>
                      {step.title}
                    </h3>
                    <p className={`${typography.body} text-text-secondary`}>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </SplitGrid>
      </SingleColumn>
    </section>
  );
}
