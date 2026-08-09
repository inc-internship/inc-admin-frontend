export type AdminPaymentItem = {
  id: string
  amount: string
  paymentDate: string
  paymentSystem: string
  planName: string
  status: string
  subscriptionExpiresAt: string
  failureReason?: string | null
}

export type PaymentsPage = {
  items: AdminPaymentItem[]
  page: number
  pagesCount: number
  totalCount: number
}