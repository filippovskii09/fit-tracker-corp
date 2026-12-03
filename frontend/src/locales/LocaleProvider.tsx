import { useEffect, useState } from 'react';
import type { PropsWithChildren } from 'react';

import { LocaleContext, type Locale } from './locale-context';

const readBrowserLocale = (): Locale => {
  for (const preference of [...navigator.languages, navigator.language]) {
    const language = preference.toLowerCase().split('-')[0];
    if (language === 'en' || language === 'uk') return language;
  }

  return 'en';
};

export const LocaleProvider = ({ children }: PropsWithChildren) => {
  const [locale, setLocale] = useState(readBrowserLocale);

  useEffect(() => {
    const updateLocale = () => setLocale(readBrowserLocale());
    window.addEventListener('languagechange', updateLocale);
    return () => window.removeEventListener('languagechange', updateLocale);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
  );
};
