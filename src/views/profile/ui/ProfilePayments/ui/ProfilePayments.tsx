'use client'

import { useQuery } from '@apollo/client'
import { useState } from 'react'
import { GET_USER_PAYMENTS } from '@/entities/payments'
import type { AdminPaymentItem, PaymentsPage } from '@/entities/payments'
import {DataTable} from "@/shared/ui/Table";
import { Column } from '@/shared/ui/Table/Table'
import { Pagination } from '@/shared/ui/Pagination/Pagination'
import { useI18n } from '@/shared/i18n'
import s from './ProfilePayments.module.scss'

type Props = {
  userId: string
}

export const ProfilePayments = ({ userId }: Props) => {
  const { t } = useI18n()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(8)

  const { data, loading, error } = useQuery<
    { userPayments: PaymentsPage },
    { publicId: string; pagination: { page: number; pageSize: number } }
  >(GET_USER_PAYMENTS, {
    variables: {
      publicId: userId,
      pagination: { page, pageSize },
    },
    fetchPolicy: 'network-only',
  })

  const payments = data?.userPayments?.items ?? []
  const totalCount = data?.userPayments?.totalCount ?? 0

  const columns: Column<AdminPaymentItem>[] = [
    {
      key: 'paymentDate',
      title: t('profile.payments.date'),
      render: row => new Date(row.paymentDate).toLocaleDateString(),
    },
    {
      key: 'subscriptionExpiresAt',
      title: t('profile.payments.endDate'),
      render: row => new Date(row.subscriptionExpiresAt).toLocaleDateString(),
    },
    {
      key: 'amount',
      title: t('profile.payments.amount'),
      render: row => `$${row.amount}`,
    },
    {
      key: 'planName',
      title: t('profile.payments.subscriptionType'),
      render: row => row.planName,
    },
    {
      key: 'paymentSystem',
      title: t('profile.payments.paymentType'),
      render: row => row.paymentSystem,
    },
  ]

  return (
    <div className={s.container}>
      <DataTable columns={columns} data={payments} loading={loading} error={error?.message} />
      <Pagination
        currentPage={page}
        totalCount={totalCount}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={newSize => {
          setPageSize(newSize)
          setPage(1)
        }}
        pageSizeOptions={[8, 10, 20, 50]}
      />
    </div>
  )
}