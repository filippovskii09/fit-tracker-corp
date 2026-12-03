import { createContext, useContext } from 'react';

import { DICTIONARY } from './dictionary';
import { ukrainianDictionary } from './uk';

export type Locale = 'en' | 'uk';

type Translated<T> = T extends string
  ? string
  : T extends (...args: infer Arguments) => string
    ? (...args: Arguments) => string
    : { [Key in keyof T]: Translated<T[Key]> };

const dictionaries: Record<Locale, Translated<typeof DICTIONARY>> = {
  en: DICTIONARY,
  uk: ukrainianDictionary,
};

export const LocaleContext = createContext<Locale>('en');

export const useLocale = () => ({ locale: useContext(LocaleContext) });

export const useDictionary = () => dictionaries[useLocale().locale];
