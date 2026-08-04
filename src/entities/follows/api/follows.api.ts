import { gql } from '@apollo/client'

export const GET_USER_FOLLOWERS = gql`
  query GetUserFollowers($publicId: String!, $pagination: PaginationInput!) {
    userFollowers(publicId: $publicId, pagination: $pagination) {
      items {
        userId
        username
        avatarUrl
      }
      page
      pagesCount
      totalCount
    }
  }
`

export const GET_USER_FOLLOWING = gql`
  query GetUserFollowing($publicId: String!, $pagination: PaginationInput!) {
    userFollowing(publicId: $publicId, pagination: $pagination) {
      items {
        userId
        username
        avatarUrl
      }
      page
      pagesCount
      totalCount
    }
  }
  `