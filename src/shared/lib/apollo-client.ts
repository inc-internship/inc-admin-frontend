import { ApolloClient, InMemoryCache } from '@apollo/client'

const basicAuth = btoa(
  `${process.env.NEXT_PUBLIC_GRAPHQL_USER}:${process.env.NEXT_PUBLIC_GRAPHQL_PASS}`
)

const client = new ApolloClient({
  uri: 'https://minglo.blog/api/v1/graphql',
  cache: new InMemoryCache(),
  headers: {
    Authorization: `Basic ${basicAuth}`
  }
})

export default client