import { gql } from '@apollo/client'

export const GET_PAYMENTS = gql`
  query GetPayments($query: PaymentsQueryInput!) {
    payments(query: $query) {
      items {
        id
        username
        avatarUrl
        paymentDate
        amount
        planName
        paymentSystem
        status
      }
      totalCount
      page
      pagesCount
    }
  }
`
