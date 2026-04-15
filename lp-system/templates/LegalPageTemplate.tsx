import React from 'react';
import { DEFAULT_THEME } from '../config/preferences';
import { themes } from '../config/theme';
import { getMessages } from '../locales';
import type { LegalDocumentCopy } from '../config/types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export type LegalPageTemplateProps = {
  locale: 'en' | 'de';
  copy: LegalDocumentCopy;
};

export function LegalPageTemplate({ locale, copy }: LegalPageTemplateProps) {
  const theme = DEFAULT_THEME;
  const themeConfig = themes[theme];
  const messages = getMessages(locale);

  return (
    <div className={`min-h-screen ${themeConfig.background} ${themeConfig.font}`}>
      <Navbar theme={theme} labels={messages.navbar} locale={locale} />
      <main>
        <div className="mx-auto max-w-3xl px-6 py-16">
          <h1 className="text-3xl font-semibold tracking-tight text-text-primary">{copy.title}</h1>
          {copy.lastUpdated && <p className="mt-2 text-sm text-text-secondary">{copy.lastUpdated}</p>}
          {copy.sections.map((section, index) => (
            <section key={index} className="mt-8 space-y-2 text-sm leading-7 text-text-secondary">
              <h2 className="text-base font-semibold text-text-primary">{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer theme={theme} labels={messages.footer} locale={locale} />
    </div>
  );
}
