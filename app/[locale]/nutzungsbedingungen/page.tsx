import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, type Locale } from '../../../lp-system/config/preferences';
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

  void (locale as Locale);

  return (
    <LegalPageTemplate
      locale={locale as Locale}
      title="Nutzungsbedingungen"
      lastUpdated="Stand: Januar 2025"
    >
      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">§ 1 Geltungsbereich</h2>
          <p>
            Diese Allgemeinen Geschaeftsbedingungen (AGB) gelten fuer alle Vertraege ueber die
            Nutzung der Fahrly-Software und damit verbundenen Dienstleistungen innerhalb des
            Fahrly-Konzerns.
          </p>
          <p>
            Anbieter im Sinne dieser AGB sind je nach Vertragsbeziehung entweder Fahrly Solutions
            LLC, Dover, Delaware, USA, oder Fahrly OUE, Estland (nachfolgend gemeinsam
            &quot;Fahrly&quot;).
          </p>
          <p>
            Diese AGB finden unabhaengig davon Anwendung, mit welcher der vorgenannten
            Gesellschaften der Kunde den Vertrag abgeschlossen hat.
          </p>
          <p>Fahrly richtet sich ausschliesslich an Unternehmen (B2B).</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">§ 2 Vertragsschluss</h2>
          <p>Der Vertrag kommt zustande durch:</p>
          <p>Ihre Registrierung auf unserer Plattform (Angebot)</p>
          <p>Unsere Bestaetigung per E-Mail oder in der App (Annahme)</p>
          <p>Die Aktivierung des Kundenkontos</p>
          <p>
            Mit der Registrierung bestaetigen Sie, dass Sie im Namen Ihres Unternehmens handeln
            duerfen.
          </p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">§ 3 Leistungsumfang</h2>
          <p>Fahrly bietet u. a. folgende Dienste:</p>
          <p>
            Fahrly GO: Nachrichtenvermittlung, Push-Routen, digitale Stundenzettel,
            Ausgabenerfassung, Community-Bewertung
          </p>
          <p>
            Fahrly Fleet: Digitales Onboarding, E-Signaturen, KI-gestuetzte Dokumentverarbeitung,
            Behoerdenkommunikation, Wartungserinnerungen
          </p>
          <p>
            Der genaue Leistungsumfang ergibt sich aus der jeweils gebuchten Produktversion.
          </p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">
            § 4 Preise und Zahlungsbedingungen
          </h2>
          <p>Self Driver (Einzelfahrer): 30 EUR/Monat</p>
          <p>Fleets (Unternehmen): 50 EUR/Monat</p>
          <p>Alle Preise sind Nettopreise.</p>
          <p>Fuer EU-Kunden mit gueltiger USt-ID gilt Reverse Charge (0 % VAT).</p>
          <p>Abrechnung monatlich im Voraus.</p>
          <p>Zulaessige Zahlungsarten: SEPA-Lastschrift, Kreditkarte, Ueberweisung.</p>
          <p>Bei Zahlungsverzug kann der Zugang gesperrt werden.</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">§ 5 Kostenlose Testphase</h2>
          <p>2 Tage kostenloser, vollumfaenglicher Test</p>
          <p>Keine Zahlungsdaten erforderlich</p>
          <p>Automatisches Ende nach 2 Tagen</p>
          <p>Optionaler Uebergang in ein kostenpflichtiges Abo</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">
            § 6 Vertragslaufzeit und Kuendigung
          </h2>
          <p>Keine Mindestvertragslaufzeit</p>
          <p>Monatlich kuendbar mit 30 Tagen Frist zum Monatsende</p>
          <p>
            Die Kuendigung bedarf der Schriftform per E-Mail an{' '}
            <a className="text-link hover:text-link-hover" href="mailto:info@fahrly.de">
              info@fahrly.de
            </a>
          </p>
          <p>Auf Wunsch stellen wir vor Vertragsende einen Datenexport bereit</p>
          <p>
            Wichtiger Hinweis: Die blosse Nichtnutzung der Software stellt keine Kuendigung dar.
            Der Vertrag bleibt bestehen und die monatlichen Gebuehren werden weiterhin in Rechnung
            gestellt, bis eine ordnungsgemaesse schriftliche Kuendigung per E-Mail an info@fahrly.de
            erfolgt ist.
          </p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">
            § 7 Datenschutz und Datensicherheit
          </h2>
          <p>Fahrly verarbeitet Daten ausschliesslich nach den Vorgaben der DSGVO.</p>
          <p>Hauptmassnahmen:</p>
          <p>Hosting auf EU-Servern</p>
          <p>SSL-Verschluesselung</p>
          <p>Zugriff nur fuer berechtigte Mitarbeiter</p>
          <p>Regelmaessige Sicherheitsupdates</p>
          <p>Details in unserer Datenschutzerklaerung.</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">
            § 8 Verfuegbarkeit und Support
          </h2>
          <p>Zielverfuegbarkeit: 99,9 % im Jahresmittel</p>
          <p>Support: Mo-Fr, 9-18 Uhr per WhatsApp</p>
          <p>Priority-Support fuer Fleet-Kunden</p>
          <p>Wartungsarbeiten erfolgen mit Vorankuendigung</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">§ 9 Haftung</h2>
          <p>Fahrly haftet unbeschraenkt bei:</p>
          <p>Vorsatz und grober Fahrlaessigkeit</p>
          <p>Verletzung von Leben, Koerper oder Gesundheit</p>
          <p>Verletzung wesentlicher Vertragspflichten</p>
          <p>
            Im Uebrigen ist die Haftung auf den vorhersehbaren, vertragstypischen Schaden
            begrenzt.
          </p>
          <p>Eine Haftung fuer entgangenen Gewinn besteht nicht.</p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">§ 10 Aenderungen der AGB</h2>
          <p>Fahrly kann diese AGB anpassen.</p>
          <p>Aenderungen werden mindestens 4 Wochen vor Inkrafttreten mitgeteilt.</p>
          <p>
            Widersprechen Sie nicht innerhalb dieser Frist, gelten die neuen AGB als angenommen.
          </p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">
            § 11 Anwendbares Recht &amp; Gerichtsstand
          </h2>
          <p>Es gilt das Recht des Bundesstaates Delaware, USA.</p>
          <p>Fuer B2B-Kunden ist ausschliesslicher Gerichtsstand Delaware, USA.</p>
          <p>
            Zwingende EU-Verbraucherschutzvorschriften finden keine Anwendung, da Fahrly
            ausschliesslich B2B anbietet.
          </p>
      </section>

      <section className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
          <h2 className="text-base font-semibold text-text-primary">§ 12 Kontakt</h2>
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
          <p>Web: www.fahrly.de</p>
      </section>
    </LegalPageTemplate>
  );
}
