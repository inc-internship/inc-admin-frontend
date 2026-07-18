'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useQuery } from '@apollo/client'
import { format } from 'date-fns'
import { toast } from 'react-toastify'
import {
  GET_PAYMENTS,
  PaymentSortField,
  type GlobalPaymentItem,
  type GlobalPaymentsPage,
  type PaymentsQueryInput,
} from '@/entities/payments'
import { useI18n } from '@/shared/i18n'
import { useDebounce } from '@/shared/lib/useDebounce'
import { AdminListLayout, adminListLayoutStyles } from '@/shared/ui/AdminListLayout'
import { Avatar } from '@/shared/ui/Avatar'
import { Input } from '@/shared/ui/Input'
import { Pagination } from '@/shared/ui/Pagination/Pagination'
import { SortableColumnHeader } from '@/shared/ui/SortableColumnHeader'
import { DataTable, type Column } from '@/shared/ui/Table'
import s from './PaymentsListPage.module.scss'

type PaymentSortColumn = 'username' | 'paymentDate' | 'amount' | 'paymentSystem'

const PAGE_SIZE_OPTIONS = [6, 10, 20, 50, 100]
const DEFAULT_PAGE_SIZE = 6

const SORT_FIELD_MAP: Record<PaymentSortColumn, Record<'asc' | 'desc', PaymentSortField>> = {
  username: {
    asc: PaymentSortField.USERNAME_ASC,
    desc: PaymentSortField.USERNAME_DESC,
  },
  paymentDate: {
    asc: PaymentSortField.DATE_ASC,
    desc: PaymentSortField.DATE_DESC,
  },
  amount: {
    asc: PaymentSortField.AMOUNT_ASC,
    desc: PaymentSortField.AMOUNT_DESC,
  },
  paymentSystem: {
    asc: PaymentSortField.PAYMENT_METHOD_ASC,
    desc: PaymentSortField.PAYMENT_METHOD_DESC,
  },
}

const SORT_LABEL_KEYS: Record<PaymentSortColumn, string> = {
  username: 'Name',
  paymentDate: 'Date',
  amount: 'Amount',
  paymentSystem: 'PaymentMethod',
}

const formatAmount = (amount: string) => (amount.includes('$') ? amount : `${amount}$`)

const formatPaymentDate = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return format(date, 'dd.MM.yyyy')
}

export const PaymentsListPage = () => {
  const { t } = useI18n()

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput.trim(), 400)

  const [sortField, setSortField] = useState<PaymentSortColumn>('paymentDate')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

  const createSortHandler = useCallback(
    (field: PaymentSortColumn) => () => {
      if (sortField === field) {
        setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
      } else {
        setSortField(field)
        setSortDirection('asc')
      }
      setPage(1)
    },
    [sortField],
  )

  const getSortLabel = useCallback(
    (field: PaymentSortColumn) => {
      const keyBase = SORT_LABEL_KEYS[field]
      if (sortField !== field) {
        return t(`paymentsTable.sortBy${keyBase}`)
      }
      return t(`paymentsTable.sortBy${keyBase}${sortDirection === 'asc' ? 'Asc' : 'Desc'}`)
    },
    [sortField, sortDirection, t],
  )

  const sortBy = SORT_FIELD_MAP[sortField][sortDirection]

  const { data, loading, error } = useQuery<
    { payments: GlobalPaymentsPage },
    { query: PaymentsQueryInput }
  >(GET_PAYMENTS, {
    variables: {
      query: {
        page,
        pageSize,
        search: debouncedSearch || undefined,
        sortBy,
      },
    },
    fetchPolicy: 'network-only',
  })

  const prevErrorMessage = useRef<string | null>(null)

  useEffect(() => {
    if (error && error.message !== prevErrorMessage.current) {
      toast.error(t('paymentsTable.fetchFailed'))
      prevErrorMessage.current = error.message
    } else if (!error) {
      prevErrorMessage.current = null
    }
  }, [error, t])

  const payments = data?.payments?.items ?? []
  const totalCount = data?.payments?.totalCount ?? 0

  const paymentsColumns: Column<GlobalPaymentItem>[] = useMemo(
    () => [
      {
        key: 'username',
        title: (
          <SortableColumnHeader
            label={t('paymentsTable.fullName')}
            ariaLabel={getSortLabel('username')}
            isActive={sortField === 'username'}
            direction={sortDirection}
            onSort={createSortHandler('username')}
          />
        ),
        dataLabel: t('paymentsTable.fullName'),
        render: row => (
          <div className={s.userCell}>
            <Avatar src={row.avatarUrl} alt={row.username} size={36} />
            <span>{row.username}</span>
          </div>
        ),
      },
      {
        key: 'paymentDate',
        title: (
          <SortableColumnHeader
            label={t('paymentsTable.dateAdded')}
            ariaLabel={getSortLabel('paymentDate')}
            isActive={sortField === 'paymentDate'}
            direction={sortDirection}
            onSort={createSortHandler('paymentDate')}
          />
        ),
        dataLabel: t('paymentsTable.dateAdded'),
        render: row => formatPaymentDate(row.paymentDate),
      },
      {
        key: 'amount',
        title: (
          <SortableColumnHeader
            label={t('paymentsTable.amount')}
            ariaLabel={getSortLabel('amount')}
            isActive={sortField === 'amount'}
            direction={sortDirection}
            onSort={createSortHandler('amount')}
          />
        ),
        dataLabel: t('paymentsTable.amount'),
        render: row => <span className={s.amount}>{formatAmount(row.amount)}</span>,
      },
      {
        key: 'planName',
        title: t('paymentsTable.subscription'),
        dataLabel: t('paymentsTable.subscription'),
      },
      {
        key: 'paymentSystem',
        title: (
          <SortableColumnHeader
            label={t('paymentsTable.paymentMethod')}
            ariaLabel={getSortLabel('paymentSystem')}
            isActive={sortField === 'paymentSystem'}
            direction={sortDirection}
            onSort={createSortHandler('paymentSystem')}
          />
        ),
        dataLabel: t('paymentsTable.paymentMethod'),
      },
    ],
    [t, sortField, sortDirection, createSortHandler, getSortLabel],
  )

  const pageSizeChangeHandler = (newSize: number) => {
    setPageSize(newSize)
    setPage(1)
  }

  return (
    <AdminListLayout
      toolbar={
        <div className={adminListLayoutStyles.inputWrapper}>
          <Input
            type="search"
            width="auto"
            value={searchInput}
            onChange={e => {
              setSearchInput(e.target.value)
              setPage(1)
            }}
          />
        </div>
      }
    >
      <DataTable
        columns={paymentsColumns}
        data={payments}
        error={error?.message}
        loading={loading}
        rowKey={row => row.id}
      />
      <Pagination
        currentPage={page}
        totalCount={totalCount}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={pageSizeChangeHandler}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
      />
    </AdminListLayout>
  )
}
