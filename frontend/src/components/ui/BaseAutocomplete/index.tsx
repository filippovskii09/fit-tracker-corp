import { Autocomplete, TextField, Paper } from '@mui/material';
import type { AutocompleteProps } from '@mui/material';

import { useLocale } from '@locales';

type BaseAutocompleteProps<T> = Omit<
  AutocompleteProps<T, false, false, false>,
  'renderInput'
> & { label: string };

export const BaseAutocomplete = <T,>({
  label,
  ...props
}: BaseAutocompleteProps<T>) => {
  const { locale } = useLocale();
  const ukrainian = locale === 'uk';

  return (
    <Autocomplete
      {...props}
      clearText={ukrainian ? 'Очистити' : 'Clear'}
      closeText={ukrainian ? 'Закрити' : 'Close'}
      openText={ukrainian ? 'Відкрити' : 'Open'}
      loadingText={ukrainian ? 'Завантаження…' : 'Loading…'}
      noOptionsText={ukrainian ? 'Нічого не знайдено' : 'No options'}
      PaperComponent={(paperProps) => (
        <Paper
          {...paperProps}
          sx={{
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-text-primary)',
            borderRadius: '12px',
            marginTop: '8px',
            boxShadow: 'var(--shadow-dialog)',
          }}
        />
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={
            ukrainian ? 'Введіть текст для пошуку…' : 'Type to search...'
          }
        />
      )}
    />
  );
};
