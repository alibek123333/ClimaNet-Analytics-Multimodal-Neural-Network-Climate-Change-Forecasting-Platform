import React from 'react';
import { Provider } from 'react-redux';
import { AppStore, store } from './store';
import { ThemeProvider } from '@/shared/context/ThemeContext';
import { I18nProvider } from '@/shared/context/I18nContext';
import { ApiConfigProvider } from '@/shared/context/ApiConfigContext';

interface AppProvidersProps {
  children: React.ReactNode;
  customStore?: AppStore;
}

/**
 * Composes Global State Providers:
 * - Redux Toolkit Store (structured domain state, async thunks, listener bus)
 * - React Context API (cross-cutting UI theme, i18n locale, API fault-injection config)
 */
export const AppProviders: React.FC<AppProvidersProps> = ({
  children,
  customStore = store,
}) => (
  <Provider store={customStore}>
    <ThemeProvider>
      <I18nProvider>
        <ApiConfigProvider>{children}</ApiConfigProvider>
      </I18nProvider>
    </ThemeProvider>
  </Provider>
);
