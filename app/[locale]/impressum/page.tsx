import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '../../../lp-system/config/preferences';
import { LegalPageTemplate } from '../../../lp-system/templates/LegalPageTemplate';

export const metadata: Metadata = {
  title: 'Impressum | Fahrly',
  description: 'Rechtliche Angaben gemaess § 5 TMG',
};

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function ImpressumPage({ params }: Props) {
  const { locale } = await params;

  if (!(LOCALES as readonly string[]).includes(locale)) {
    notFound();
  }

  void (locale as Locale);

  return (
    <LegalPageTemplate locale={locale as Locale} title="Impressum" lastUpdated="">
      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">Angaben gemaess § 5 TMG</h2>
          <p>Fahrly Solutions LLC</p>
          <p>1111b South Governors Avenue, STE 40935</p>
          <p>Dover, DE 19904</p>
          <p>United States</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">Kontakt</h2>
          <p>
            E-Mail:{' '}
            <a className="text-link hover:text-link-hover" href="mailto:support@fahrly.de">
              support@fahrly.de
            </a>
          </p>
          <p>WhatsApp: +49 171 841 1868</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">Vertretungsberechtigte Person</h2>
          <p>Adam Belamri (verantwortlich fuer den Inhalt nach § 55 Abs. 2 RStV)</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">EU-Streitschlichtung</h2>
          <p>Plattform der EU-Kommission zur Online-Streitbeilegung:</p>
          <p>
            <a
              className="text-link hover:text-link-hover"
              href="https://ec.europa.eu/consumers/odr/"
              target="_blank"
              rel="noreferrer"
            >
              https://ec.europa.eu/consumers/odr/
            </a>
          </p>
          <p>Unsere E-Mail-Adresse finden Sie oben.</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">Verbraucherstreitbeilegung</h2>
          <p>
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen.
          </p>
      </section>
    </LegalPageTemplate>
  );
}
