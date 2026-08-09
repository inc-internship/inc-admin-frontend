'use client'

import { useQuery } from '@apollo/client'
import { useState } from 'react'
import { GET_USER_FOLLOWING } from '@/entities/follows'
import type { FollowUser, FollowsPage } from '@/entities/follows'
import { DataTable } from '@/shared/ui/Table'
import { Column } from '@/shared/ui/Table/Table'
import { Pagination } from '@/shared/ui/Pagination/Pagination'
import { Avatar } from '@/shared/ui/Avatar'
import { useI18n } from '@/shared/i18n'
import s from './ProfileFollowing.module.scss'

type Props = {
  userId: string
  mainBaseUrl: string
}

export const ProfileFollowing = ({ userId, mainBaseUrl }: Props) => {
  const { t, locale } = useI18n()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(8)

  const { data, loading, error } = useQuery<
    { userFollowing: FollowsPage },
    { publicId: string; pagination: { page: number; pageSize: number } }
  >(GET_USER_FOLLOWING, {
    variables: {
      publicId: userId,
      pagination: { page, pageSize },
    },
    fetchPolicy: 'network-only',
  })

  const following = data?.userFollowing?.items ?? []
  const totalCount = data?.userFollowing?.totalCount ?? 0

  const columns: Column<FollowUser>[] = [
    {
      key: 'avatar',
      title: t('follows.avatar'),
      render: row => (
        <Avatar src={row.avatarUrl ?? null} alt={row.username} size={36} />
      ),
    },
    {
      key: 'profileLink',
      title: t('follows.profileLink'),
      render: row => (
        <a
          href={`${mainBaseUrl}/${locale}/profile/${row.username}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('follows.openProfile')}
        </a>
      ),
    },
    {
      key: 'username',
      title: t('follows.username'),
      render: row => row.username
    },
    {
      key: 'userId',
      title: t('follows.userId'),
      render: row => row.userId,
    },
  ]

  return (
    <div className={s.container}>
      <DataTable columns={columns} data={following} loading={loading} error={error?.message} />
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