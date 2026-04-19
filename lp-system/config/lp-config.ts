export type LandingPageConfig = {
  id: string;                 // e.g. "example-lp"
  vertical: string;           // e.g. "saas"
  slug: string;               // e.g. "fleet"
  theme: 'light' | 'dark';
};

export const DEFAULT_LOCALE = 'de';
export const DEFAULT_LP_ID = 'fahrly-route';

/** German locale landing page (ZolarByte Karlsfeld). */
export const ZOLARBYTE_LP_ID = 'zolarbyte';

export const landingPages: LandingPageConfig[] = [
  { id: 'agency-lp', vertical: 'agency', slug: 'landing-pages', theme: 'light' },
  { id: 'fahrly-route', vertical: 'saas', slug: 'fleet', theme: 'dark' },
];

export function getDefaultLandingPage(locale: 'en' | 'de'): { vertical: string; slug: string } {
  // TODO: Support locale-specific landing pages in the future
  // For now, returns the first entry in landingPages regardless of locale
  void locale; // Reserved for future locale-specific page selection
  const firstLP = landingPages[0];
  if (!firstLP) {
    throw new Error('No landing pages configured');
  }
  return {
    vertical: firstLP.vertical,
    slug: firstLP.slug,
  };
}

export function getDefaultLandingPageRoute(): string {
  const defaultLP = getDefaultLandingPage(DEFAULT_LOCALE);
  return `/${DEFAULT_LOCALE}/${defaultLP.vertical}/${defaultLP.slug}`;
}

export function findLandingPageConfig(
  locale: 'en' | 'de',
  vertical: string,
  slug: string
): LandingPageConfig | null {
  const config = landingPages.find(
    (lp) => lp.vertical === vertical && lp.slug === slug
  );
  return config || null;
}

