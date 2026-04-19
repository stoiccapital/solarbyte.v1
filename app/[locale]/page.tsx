import type { Metadata } from 'next';
import { loadPageCopy } from '../../lp-system/locales';
import { LandingPageTemplate } from '../../lp-system/templates/LandingPage';
import { DEFAULT_THEME, LOCALES } from '../../lp-system/config/preferences';
import { ZOLARBYTE_LP_ID } from '../../lp-system/config/lp-config';

const LP_ID = ZOLARBYTE_LP_ID;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({
    locale,
  }));
}

type Props = {
  params: Promise<{ locale: 'en' | 'de' }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = loadPageCopy(locale, LP_ID);
  const meta = copy?.meta;
  return {
    title: meta?.title ?? 'ZolarByte',
    description: meta?.description ?? '',
  };
}

export default async function LocalePage({ params }: Props) {
  const { locale } = await params;
  const copy = loadPageCopy(locale, LP_ID);

  if (!copy) {
    throw new Error(`Copy not found for LP ID: ${LP_ID} and locale: ${locale}`);
  }

  // For static export, use default theme (theme switching will be handled client-side)
  const theme = DEFAULT_THEME;

  return (
    <LandingPageTemplate 
      theme={theme} 
      copy={copy} 
      locale={locale}
      lpId={LP_ID}
    />
  );
}

