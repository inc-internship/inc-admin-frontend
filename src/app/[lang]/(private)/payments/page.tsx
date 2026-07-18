import { PaymentsListPage } from '@/views/payments-list'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Payments list',
}

export default function PaymentsList() {
  return <PaymentsListPage />
}
