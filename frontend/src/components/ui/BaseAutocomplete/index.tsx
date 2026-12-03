import { Autocomplete, TextField, Paper } from '@mui/material';
import type { AutocompleteProps } from '@mui/material';

import { useDictionary } from '@locales';

type BaseAutocompleteProps<T> = Omit<
  AutocompleteProps<T, false, false, false>,
  'renderInput'
> & { label: string };

export const BaseAutocomplete = <T,>({
  label,
  ...props
}: BaseAutocompleteProps<T>) => {
  const { autocomplete } = useDictionary().common;

  return (
    <Autocomplete
      {...props}
      clearText={autocomplete.clear}
      closeText={autocomplete.close}
      openText={autocomplete.open}
      loadingText={autocomplete.loading}
      noOptionsText={autocomplete.empty}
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
          placeholder={autocomplete.placeholder}
        />
      )}
    />
  );
};
