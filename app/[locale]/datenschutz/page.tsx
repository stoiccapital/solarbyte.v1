import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '../../../lp-system/config/preferences';
import { LegalPageTemplate } from '../../../lp-system/templates/LegalPageTemplate';

export const metadata: Metadata = {
  title: 'Datenschutz | Fahrly',
  description: 'Datenschutzhinweise von Fahrly',
};

type Props = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function DatenschutzPage({ params }: Props) {
  const { locale } = await params;

  if (!(LOCALES as readonly string[]).includes(locale)) {
    notFound();
  }

  void (locale as Locale);

  return (
    <LegalPageTemplate locale={locale as Locale} title="Datenschutz" lastUpdated="Stand: November 2025">
      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">1. Verantwortlicher</h2>
          <p>Fahrly Solutions LLC</p>
          <p>1111b South Governors Avenue, STE 40935</p>
          <p>Dover, DE 19904, United States</p>
          <p>
            E-Mail:{' '}
            <a className="text-link hover:text-link-hover" href="mailto:support@fahrly.de">
              support@fahrly.de
            </a>
          </p>
          <p>WhatsApp: +49 171 841 1868</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">
            2. Verarbeitung personenbezogener Daten
          </h2>
          <p>Wir verarbeiten personenbezogene Daten ausschliesslich gemaess der DSGVO.</p>
          <p>
            Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 DSGVO zur Bereitstellung
            unserer Dienste, zur Kommunikation sowie zur Erfuellung gesetzlicher Pflichten.
          </p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">3. Hosting &amp; Speicherung</h2>
          <p>Unsere Systeme werden auf Servern innerhalb der EU betrieben.</p>
          <p>Alle Uebertragungen erfolgen SSL-verschluesselt.</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">4. Weitergabe an Dritte</h2>
          <p>Daten werden nur weitergegeben an:</p>
          <p>technische Dienstleister (z. B. Hosting)</p>
          <p>wenn gesetzlich vorgeschrieben</p>
          <p>oder mit Ihrer Einwilligung</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">5. Ihre Rechte</h2>
          <p>Sie haben folgende Rechte nach DSGVO:</p>
          <p>
            Auskunft, Berichtigung, Loeschung, Einschraenkung, Datenuebertragbarkeit, Widerspruch.
          </p>
          <p>
            Anfragen bitte an:{' '}
            <a className="text-link hover:text-link-hover" href="mailto:support@fahrly.de">
              support@fahrly.de
            </a>
          </p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">6. Cookies</h2>
          <p>Wir verwenden nur technisch notwendige Cookies fuer die Funktion der Website.</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">7. Speicherdauer</h2>
          <p>
            Wir speichern personenbezogene Daten nur so lange, wie es fuer die genannten Zwecke
            erforderlich ist oder gesetzliche Vorgaben bestehen.
          </p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">8. Kontakt Datenschutz</h2>
          <p>Fahrly Solutions LLC</p>
          <p>
            E-Mail:{' '}
            <a className="text-link hover:text-link-hover" href="mailto:support@fahrly.de">
              support@fahrly.de
            </a>
          </p>
      </section>
    </LegalPageTemplate>
  );
}
