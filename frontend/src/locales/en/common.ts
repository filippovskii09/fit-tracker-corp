export const commonLocale = {
  autocomplete: {
    clear: 'Clear',
    close: 'Close suggestions',
    open: 'Show suggestions',
    loading: 'Loading…',
    empty: 'No results found',
    placeholder: 'Type to search…',
  },
  validation: {
    required: 'This field is required!',
    email: 'Invalid email address',
    minLength: (min: number) => `Must be at least ${min} characters`,
  },
  errors: {
    unknown: 'An unknown error occurred',
  },
} as const;
