import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '../../../lp-system/config/preferences';
import { loadLegalPageCopy } from '../../../lp-system/locales';
import { LegalPageTemplate } from '../../../lp-system/templates/LegalPageTemplate';

export const metadata: Metadata = {
  title: 'Nutzungsbedingungen | Fahrly',
  description: 'Allgemeine Geschaeftsbedingungen von Fahrly',
};

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function NutzungsbedingungenPage({ params }: Props) {
  const { locale } = await params;

  if (!(LOCALES as readonly string[]).includes(locale)) {
    notFound();
  }

  const legalCopy = loadLegalPageCopy(locale as Locale, 'nutzungsbedingungen');
  if (!legalCopy) {
    throw new Error(`Legal copy not found for locale: ${locale}`);
  }

  return <LegalPageTemplate locale={locale as Locale} copy={legalCopy} />;
}
