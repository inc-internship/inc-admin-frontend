export enum PaymentSortField {
  USERNAME_ASC = 'USERNAME_ASC',
  USERNAME_DESC = 'USERNAME_DESC',
  DATE_ASC = 'DATE_ASC',
  DATE_DESC = 'DATE_DESC',
  AMOUNT_ASC = 'AMOUNT_ASC',
  AMOUNT_DESC = 'AMOUNT_DESC',
  PAYMENT_METHOD_ASC = 'PAYMENT_METHOD_ASC',
  PAYMENT_METHOD_DESC = 'PAYMENT_METHOD_DESC',
}

export type GlobalPaymentItem = {
  id: string
  username: string
  avatarUrl: string | null
  paymentDate: string
  amount: string
  planName: string
  paymentSystem: string
  status: string
}

export type GlobalPaymentsPage = {
  items: GlobalPaymentItem[]
  totalCount: number
  pagesCount: number
  page: number
}

export type PaymentsQueryInput = {
  page: number
  pageSize: number
  search?: string | null
  sortBy: PaymentSortField
}
