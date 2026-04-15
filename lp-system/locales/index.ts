import type { LegalDocumentCopy, LegalPagesCopy, PageCopyConfig } from '../config/types';
import enData from './en.json';
import deData from './de.json';
import enDatenschutz from './legal/datenschutz/en.json';
import deDatenschutz from './legal/datenschutz/de.json';
import enImpressum from './legal/impressum/en.json';
import deImpressum from './legal/impressum/de.json';
import enNutzungsbedingungen from './legal/nutzungsbedingungen/en.json';
import deNutzungsbedingungen from './legal/nutzungsbedingungen/de.json';

type LocaleDictionary = Record<string, unknown> & {
  __legal?: LegalPagesCopy;
};

const localeData: Record<'en' | 'de', LocaleDictionary> = {
  en: enData as LocaleDictionary,
  de: deData as LocaleDictionary,
};

export function loadPageCopy(
  locale: 'en' | 'de',
  lpId: string
): PageCopyConfig | null {
  const data = localeData[locale];
  const copy = data[lpId];
  if (!copy || typeof copy !== 'object') {
    return null;
  }
  return copy as PageCopyConfig;
}

export type LegalPageId = keyof LegalPagesCopy;

const legalPageData: Record<LegalPageId, Record<'en' | 'de', LegalDocumentCopy>> = {
  datenschutz: {
    en: enDatenschutz as LegalDocumentCopy,
    de: deDatenschutz as LegalDocumentCopy,
  },
  impressum: {
    en: enImpressum as LegalDocumentCopy,
    de: deImpressum as LegalDocumentCopy,
  },
  nutzungsbedingungen: {
    en: enNutzungsbedingungen as LegalDocumentCopy,
    de: deNutzungsbedingungen as LegalDocumentCopy,
  },
};

export function loadLegalPageCopy(
  locale: 'en' | 'de',
  pageId: LegalPageId
): LegalDocumentCopy | null {
  return legalPageData[pageId]?.[locale] ?? null;
}

export type ShellMessages = {
  navbar: {
    brand: string;
    links: {
      features: string;
      pricing: string;
      useCases: string;
      faq: string;
    };
    cta: string;
    ariaLabels: {
      goToHomepage: string;
      switchToEnglish: string;
      switchToGerman: string;
      openMenu: string;
      closeMenu: string;
    };
  };
  footer: {
    copyright: string;
    links: {
      privacy: string;
      terms: string;
      contact: string;
    };
  };
};

const shellMessages: Record<'en' | 'de', ShellMessages> = {
  en: {
    navbar: {
      brand: 'Fahrly',
      links: {
        features: 'Features',
        pricing: 'Pricing',
        useCases: 'Use Cases',
        faq: 'FAQ',
      },
      cta: 'Get Started',
      ariaLabels: {
        goToHomepage: 'Go to homepage',
        switchToEnglish: 'Switch to English',
        switchToGerman: 'Switch to German',
        openMenu: 'Open main menu',
        closeMenu: 'Close main menu',
      },
    },
    footer: {
      copyright: '© 2024 Company Name. All rights reserved.',
      links: {
        privacy: 'Privacy',
        terms: 'Terms',
        contact: 'Contact',
      },
    },
  },
  de: {
    navbar: {
      brand: 'Fahrly',
      links: {
        features: 'Funktionen',
        pricing: 'Preise',
        useCases: 'Anwendungsfälle',
        faq: 'FAQ',
      },
      cta: 'Jetzt loslegen',
      ariaLabels: {
        goToHomepage: 'Zur Startseite',
        switchToEnglish: 'Zu Englisch wechseln',
        switchToGerman: 'Zu Deutsch wechseln',
        openMenu: 'Hauptmenü öffnen',
        closeMenu: 'Hauptmenü schließen',
      },
    },
    footer: {
      copyright: '© 2026 Fahrly. Alle Rechte vorbehalten.',
      links: {
        privacy: 'Datenschutz',
        terms: 'Nutzungsbedingungen',
        contact: 'Kontakt',
      },
    },
  },
};

export function getMessages(locale: 'en' | 'de'): ShellMessages {
  return shellMessages[locale];
}

