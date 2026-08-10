'use client'

import type { ReactNode } from 'react'
import { ApolloProvider } from '@apollo/client'
import client from '@/shared/lib/apollo-client'
import { StoreProvider } from './store'
import { I18nProvider, type Locale } from '@/shared/i18n'

type AppProvidersProps = Readonly<{
  children: ReactNode
  initialLocale?: Locale
}>

export function AppProviders({ children, initialLocale }: AppProvidersProps) {
  return (
    <I18nProvider initialLocale={initialLocale}>
      <ApolloProvider client={client}>
        <StoreProvider>{children}</StoreProvider>
      </ApolloProvider>
    </I18nProvider>
  )
}
