import { gql } from '@apollo/client'

export const GET_USER_PAYMENTS = gql`
  query GetUserPayments($publicId: String!, $pagination: PaginationInput!) {
    userPayments(publicId: $publicId, pagination: $pagination) {
      items {
        id
        amount
        paymentDate
        paymentSystem
        planName
        status
        subscriptionExpiresAt
        failureReason
      }
      page
      pagesCount
      totalCount
    }
  }
  `