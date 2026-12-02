import { useEffect, useState } from 'react';
import type { PropsWithChildren } from 'react';

import { LocaleContext, type Locale } from './locale-context';

const storageKey = 'fit-tracker-locale';

const readLocale = (): Locale => {
  const savedLocale = localStorage.getItem(storageKey);

  if (savedLocale === 'en' || savedLocale === 'uk') return savedLocale;

  return navigator.language.toLowerCase().split('-')[0] === 'uk' ? 'uk' : 'en';
};

export const LocaleProvider = ({ children }: PropsWithChildren) => {
  const [locale, setLocale] = useState<Locale>(readLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem(storageKey, locale);
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
};
