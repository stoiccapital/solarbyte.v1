import React from 'react';
import { DEFAULT_THEME } from '../config/preferences';
import { themes } from '../config/theme';
import { getMessages } from '../locales';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export type LegalPageTemplateProps = {
  locale: 'en' | 'de';
  title: string;
  lastUpdated?: string;
  children: React.ReactNode;
};

export function LegalPageTemplate({ locale, title, lastUpdated, children }: LegalPageTemplateProps) {
  const theme = DEFAULT_THEME;
  const themeConfig = themes[theme];
  const messages = getMessages(locale);

  return (
    <div className={`min-h-screen ${themeConfig.background} ${themeConfig.font}`}>
      <Navbar theme={theme} labels={messages.navbar} locale={locale} />
      <main>
        <div className="mx-auto max-w-3xl px-6 py-16">
          <h1 className="text-3xl font-semibold tracking-tight text-text-primary">{title}</h1>
          {lastUpdated && <p className="mt-2 text-sm text-text-secondary">{lastUpdated}</p>}
          {children}
        </div>
      </main>
      <Footer theme={theme} labels={messages.footer} locale={locale} />
    </div>
  );
}
