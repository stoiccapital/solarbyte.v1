import React from 'react';
import type { SectionIntegrationsCopy } from '../config/types';
import { CenteredLayout } from '../components/layouts/CenteredLayout';
import { LogoCell } from '../components/ui/LogoCell';
import { spacing, typography, components, globalBackground, ColorTheme } from '../config/design-system';

export type IntegrationsProps = {
  copy: SectionIntegrationsCopy;
  theme: ColorTheme;
};

/**
 * Integrations Section
 * Heading/subtitle, grid of partner logos (image when `src` is set; legacy text cell otherwise).
 */
export function Integrations({ copy, theme }: IntegrationsProps) {
  const logoBg = 'bg-bg-neutral';

  return (
    <section id="integrations" className={`${spacing.section.y.xl} ${globalBackground.neutral.darkest}`}>
      <CenteredLayout>
        {copy.heading && (
          <h2 className={`${typography.h2} text-text-primary ${spacing.block.y.md}`}>
            {copy.heading}
          </h2>
        )}
        {copy.subtitle && (
          <p className={`${typography.body} text-text-secondary ${spacing.block.y.md}`}>
            {copy.subtitle}
          </p>
        )}
        <div className={`grid grid-cols-2 md:grid-cols-4 ${spacing.grid.x.md} ${spacing.grid.y.md}`}>
          {copy.integrations.map((integration, index) =>
            integration.src ? (
              <LogoCell
                key={index}
                src={integration.src}
                alt={integration.alt ?? integration.name}
                theme={theme}
                wrapperClassName={`${logoBg} ${components.surface.radius} !h-16 min-h-16 md:!h-16`}
              />
            ) : (
              <div
                key={index}
                className={`${logoBg} ${components.surface.radius} flex h-16 min-h-16 items-center justify-center px-3`}
              >
                <span className={`${typography.textXs} text-text-secondary text-center`}>{integration.name}</span>
              </div>
            )
          )}
        </div>
      </CenteredLayout>
    </section>
  );
}
