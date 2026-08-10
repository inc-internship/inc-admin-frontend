import { ApolloClient, InMemoryCache, createHttpLink, split } from '@apollo/client'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { getMainDefinition } from '@apollo/client/utilities'
import { createClient } from 'graphql-ws'

const GRAPHQL_URL = 'https://minglo.blog/api/v1/graphql'

const authHeader = `Basic ${btoa(
  `${process.env.NEXT_PUBLIC_GRAPHQL_USER}:${process.env.NEXT_PUBLIC_GRAPHQL_PASS}`
)}`

const httpLink = createHttpLink({
  uri: GRAPHQL_URL,
  headers: {
    Authorization: authHeader,
  },
})

// Subscriptions go over WebSocket; the ws client is browser-only.
const wsLink =
  typeof window === 'undefined'
    ? null
    : new GraphQLWsLink(
        createClient({
          url: GRAPHQL_URL.replace(/^http/, 'ws'),
          connectionParams: { Authorization: authHeader },
        })
      )

const link = wsLink
  ? split(
      ({ query }) => {
        const definition = getMainDefinition(query)

        return (
          definition.kind === 'OperationDefinition' && definition.operation === 'subscription'
        )
      },
      wsLink,
      httpLink
    )
  : httpLink

const client = new ApolloClient({
  link,
  cache: new InMemoryCache(),
})

export default client
