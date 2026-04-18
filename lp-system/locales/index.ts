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
      brand: 'Brand placeholder',
      links: {
        features: 'Nav placeholder 1',
        pricing: 'Nav placeholder 2',
        useCases: 'Nav placeholder 3',
        faq: 'Nav placeholder 4',
      },
      cta: 'CTA placeholder',
      ariaLabels: {
        goToHomepage: 'Go to homepage (placeholder)',
        switchToEnglish: 'Switch to English (placeholder)',
        switchToGerman: 'Switch to German (placeholder)',
        openMenu: 'Open main menu (placeholder)',
        closeMenu: 'Close main menu (placeholder)',
      },
    },
    footer: {
      copyright: '© Placeholder year. Placeholder rights text.',
      links: {
        privacy: 'Privacy placeholder',
        terms: 'Terms placeholder',
        contact: 'Contact placeholder',
      },
    },
  },
  de: {
    navbar: {
      brand: 'Marken-Platzhalter',
      links: {
        features: 'Nav Platzhalter 1',
        pricing: 'Nav Platzhalter 2',
        useCases: 'Nav Platzhalter 3',
        faq: 'Nav Platzhalter 4',
      },
      cta: 'CTA Platzhalter',
      ariaLabels: {
        goToHomepage: 'Zur Startseite (Platzhalter)',
        switchToEnglish: 'Zu Englisch wechseln (Platzhalter)',
        switchToGerman: 'Zu Deutsch wechseln (Platzhalter)',
        openMenu: 'Hauptmenü öffnen (Platzhalter)',
        closeMenu: 'Hauptmenü schließen (Platzhalter)',
      },
    },
    footer: {
      copyright: '© Platzhalter Jahr. Platzhalter Rechtetext.',
      links: {
        privacy: 'Datenschutz Platzhalter',
        terms: 'AGB Platzhalter',
        contact: 'Kontakt Platzhalter',
      },
    },
  },
};

export function getMessages(locale: 'en' | 'de'): ShellMessages {
  return shellMessages[locale];
}

