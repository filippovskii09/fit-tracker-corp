import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router-dom';
import { Stack, ThemeProvider } from '@mui/material';
import { Toaster } from 'react-hot-toast';

import { QUERY_STALE_TIME, QUERY_GC_TIME } from '@constants';
import { LocaleProvider } from '@locales';
import { router } from '@router';
import { appTheme } from '@theme';
import { LanguageSelect } from './locales/LanguageSelect';

import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: QUERY_STALE_TIME,
      gcTime: QUERY_GC_TIME,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchOnReconnect: false,
      retry: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={appTheme}>
        <LocaleProvider>
          <Stack direction="row" justifyContent="center" padding={2}>
            <LanguageSelect />
          </Stack>
          <RouterProvider router={router} />
          <Toaster />
        </LocaleProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
);
