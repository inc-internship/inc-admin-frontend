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

export const BLOCK_USER = gql`
  mutation BlockUser($input: BlockUserInput!) {
    blockUser(input: $input)
  }
`

export const UNBLOCK_USER = gql`
  mutation UnblockUser($publicId: String!) {
    unblockUser(publicId: $publicId)
  }
`

export const DELETE_USER = gql`
  mutation DeleteUser($publicId: String!) {
    deleteUser(publicId: $publicId)
  }
`
