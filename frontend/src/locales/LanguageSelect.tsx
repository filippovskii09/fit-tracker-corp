import { MenuItem, TextField } from '@mui/material';

import { useLocale } from './locale-context';
import { languageLabels, languageNames } from './language-options';

export const LanguageSelect = () => {
  const { locale, setLocale } = useLocale();

  return (
    <TextField
      select
      size="small"
      label={languageLabels[locale]}
      value={locale}
      onChange={(event) => setLocale(event.target.value === 'uk' ? 'uk' : 'en')}
    >
      <MenuItem value="en" lang="en">
        {languageNames.en}
      </MenuItem>
      <MenuItem value="uk" lang="uk">
        {languageNames.uk}
      </MenuItem>
    </TextField>
  );
};
