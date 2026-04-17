'use client';

import dynamic from 'next/dynamic';

const RouteplanungPreview = dynamic(
  () => import('./RouteplanungPreview').then((m) => m.RouteplanungPreview),
  { ssr: false }
);
const FahrerleistungPreview = dynamic(
  () => import('./FahrerleistungPreview').then((m) => m.FahrerleistungPreview),
  { ssr: false }
);
const UmsatzPreview = dynamic(
  () => import('./UmsatzPreview').then((m) => m.UmsatzPreview),
  { ssr: false }
);

type PreviewType = 'routeplanung' | 'fahrerleistung' | 'umsatz';

interface Props {
  type: PreviewType;
  dark?: boolean;
  locale?: 'de' | 'en';
}

export function MockPreviewClient({ type, dark = false, locale = 'de' }: Props) {
  if (type === 'routeplanung') return <RouteplanungPreview dark={dark} locale={locale} />;
  if (type === 'fahrerleistung') return <FahrerleistungPreview dark={dark} locale={locale} />;
  if (type === 'umsatz') return <UmsatzPreview dark={dark} locale={locale} />;
  return null;
}
