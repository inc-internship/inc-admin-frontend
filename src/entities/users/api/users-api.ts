import { gql } from '@apollo/client'

export const GET_USERS = gql`
  query GetUsers($query: UsersQueryInput!) {
    users(query: $query) {
      items {
        id
        username
        profileLink
        createdAt
        isBlocked
      }
      totalCount
      page
      pagesCount
    }
  }
  `