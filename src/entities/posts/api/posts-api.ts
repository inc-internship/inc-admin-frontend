import { gql } from '@apollo/client'

const POST_FIELDS = gql`
  fragment PostFields on AdminPostType {
    id
    description
    createdAt
    userId
    username
    imageUrls
  }
`

export const GET_POSTS = gql`
  ${POST_FIELDS}
  query GetPosts($query: PostsQueryInput!) {
    posts(query: $query) {
      items {
        ...PostFields
      }
      totalCount
      nextCursor
      hasNextPage
    }
  }
`

export const POST_ADDED = gql`
  ${POST_FIELDS}
  subscription PostAdded {
    postAdded {
      ...PostFields
    }
  }
`
