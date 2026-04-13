import React from 'react';
import type { SectionFeaturesCopy } from '../config/types';
import { SplitGrid } from '../components/layouts/SplitGrid';
import { SingleColumn } from '../components/layouts/SingleColumn';
import { ValuePropMock, type ValuePropMockKind } from '../components/ui/mocks';
import { RouteOptimizationMock } from '../components/ui/mocks/RouteOptimizationMock';
import { FleetOverviewMock } from '../components/ui/mocks/FleetOverviewMock';
import { CrossDeviceMock } from '../components/ui/mocks/CrossDeviceMock';
import { spacing, typography, maxTextWidth, globalBackground, ColorTheme } from '../config/design-system';

export type FeaturesProps = {
  copy: SectionFeaturesCopy;
  theme: ColorTheme;
};

/**
 * Features Section
 * Layout: SingleColumn or repeated SplitGrid rows
 * Section spacing: section.y.xl
 * Internal: H2 → subtitle block.y.md, Subtitle → first feature block.y.md
 * Between features: block.y.xl
 * Text blocks LEFT aligned
 */
export function Features({ copy, theme }: FeaturesProps) {
  const isDark = theme === 'dark';
  // Map feature titles to mock kinds
  const getMockKind = (title: string): ValuePropMockKind | null => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes('bilingual') || titleLower.includes('zweisprachig')) {
      return 'bilingual';
    }
    if (titleLower.includes('performance') || titleLower.includes('performance-optimierung')) {
      return 'performance';
    }
    if (titleLower.includes('deployment') || titleLower.includes('deployment-ready')) {
      return 'deployment';
    }
    if (titleLower.includes('how it works') || titleLower.includes('wie es funktioniert') || titleLower.includes('timeline')) {
      return 'timeline';
    }
    return null;
  };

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
          const mockKind = getMockKind(item.title);
          const isMultiStopPlanning =
            item.title.toLowerCase().includes('mehrfach-stopp-planung') ||
            item.title.toLowerCase().includes('multi-stop route planning');
          const isFleetVisibility =
            item.title.toLowerCase().includes('flottenweite übersicht') ||
            item.title.toLowerCase().includes('fleet-wide visibility');
          const isWorksOnAnyDevice =
            item.title.toLowerCase().includes('funktioniert auf jedem gerät') ||
            item.title.toLowerCase().includes('works on any device');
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
                <div className="flex justify-center lg:justify-end">
                  {mockKind ? (
                    <div className="w-full max-w-xl lg:max-w-2xl">
                      <ValuePropMock kind={mockKind} />
                    </div>
                  ) : isMultiStopPlanning ? (
                    <div className="w-full max-w-xl lg:max-w-2xl">
                      <RouteOptimizationMock dark={isDark} />
                    </div>
                  ) : isFleetVisibility ? (
                    <div className="w-full max-w-xl lg:max-w-2xl">
                      <FleetOverviewMock dark={isDark} />
                    </div>
                  ) : isWorksOnAnyDevice ? (
                    <div className="w-full max-w-xl lg:max-w-2xl">
                      <CrossDeviceMock dark={isDark} />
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
