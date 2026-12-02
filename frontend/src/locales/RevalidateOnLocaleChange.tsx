import { useFormikContext } from 'formik';
import { useEffect, useRef } from 'react';

import { useLocale } from './locale-context';

export const RevalidateOnLocaleChange = () => {
  const { locale } = useLocale();
  const { validateForm } = useFormikContext();
  const previousLocale = useRef(locale);

  useEffect(() => {
    if (previousLocale.current === locale) return;

    previousLocale.current = locale;
    void validateForm();
  }, [locale, validateForm]);

  return null;
};
