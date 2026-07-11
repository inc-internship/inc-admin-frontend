import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client'

const httpLink = createHttpLink({
  uri: 'https://minglo.blog/api/v1/graphql',
  headers: {
    Authorization: `Basic ${btoa(
      `${process.env.NEXT_PUBLIC_GRAPHQL_USER}:${process.env.NEXT_PUBLIC_GRAPHQL_PASS}`
    )}`,
  },
})

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
})

export default client