'use client'

import s from './UsersListPage.module.scss'
import { useI18n } from '@/shared/i18n'
import { Input } from '@/shared/ui/Input'
import { DataTable } from '@/shared/ui/Table'
import { Column } from '@/shared/ui/Table/Table'
import { Pagination } from '@/shared/ui/Pagination/Pagination'
import { useState } from 'react'
import { BlockedFilter } from '@/views/users-list/BlockedFilter/ui/BlockedFilter'
import { PostActionMenuItem, PostActionsMenu, TrashBinIcon } from '@/features/post-actions'
import { HorizontalDots } from '@/features/post-actions/ui/icons/HorizontalDots'
import { BlockUserIcon } from '@/shared/ui/icons/BlockUserIcon'
import { DeleteUserIcon } from '@/shared/ui/icons/DeleteUserIcon'
import { DeleteUserModal } from '@/views/users-list/DeleteUserModal/ui/DeleteUserModal'
import { ALL_VALUE, getBlockedFilterOptions } from '@/views/users-list/model/constants'
import { useQuery } from '@apollo/client'
import { GET_USERS, AdminBlockStatus, AdminUserSortField } from '@/entities/users'
import type { AdminUser, UsersQueryInput, UsersPage } from '@/entities/users'

// type User = {
//   userID: number
//   userName: string
//   profileLink: string
//   dateAdded: string
// }

const mockUsers = [
  {
    userID: 1,
    userName: 'ivan_petrov',
    profileLink: 'https://example.com/profile/ivan_petrov',
    dateAdded: '2026-06-20T10:23:00Z',
  },
  {
    userID: 2,
    userName: 'maria_ivanova',
    profileLink: 'https://example.com/profile/maria_smirnova',
    dateAdded: '2026-06-20T11:15:00Z',
  },
  {
    userID: 3,
    userName: 'alex_sidorov',
    profileLink: 'https://example.com/profile/alex_2024',
    dateAdded: '2026-06-21T08:30:00Z',
  },
  {
    userID: 4,
    userName: 'olga_cilanteva',
    profileLink: 'https://example.com/profile/olga_design',
    dateAdded: '2026-06-21T09:45:00Z',
  },
  {
    userID: 5,
    userName: 'dmitry_erofeev',
    profileLink: 'https://example.com/profile/dmitry_dev',
    dateAdded: '2026-06-22T12:00:00Z',
  },
  {
    userID: 6,
    userName: 'ekaterina_filimonova',
    profileLink: 'https://example.com/profile/ekaterina_art',
    dateAdded: '2026-06-22T14:20:00Z',
  },
  {
    userID: 7,
    userName: 'sergey_nazarov',
    profileLink: 'https://example.com/profile/sergey_qa',
    dateAdded: '2026-06-23T16:10:00Z',
  },
  {
    userID: 8,
    userName: 'anna_potapova',
    profileLink: 'https://example.com/profile/anna_manager',
    dateAdded: '2026-06-23T17:55:00Z',
  },
  // Additional records for pagination (pageSize = 8)
  {
    userID: 9,
    userName: 'maxim_ostapov',
    profileLink: 'https://example.com/profile/maxim_404',
    dateAdded: '2026-06-24T08:00:00Z',
  },
  {
    userID: 10,
    userName: 'tatiana_sevastianova',
    profileLink: 'https://example.com/profile/tatiana_copy',
    dateAdded: '2026-06-24T09:30:00Z',
  },
  {
    userID: 11,
    userName: 'nikolay_nikolaev',
    profileLink: 'https://example.com/profile/nikolay_green',
    dateAdded: '2026-06-25T10:00:00Z',
  },
  {
    userID: 12,
    userName: 'yulia_vasileva',
    profileLink: 'https://example.com/profile/yulia_flower',
    dateAdded: '2026-06-25T11:45:00Z',
  },
  {
    userID: 13,
    userName: 'kirill_ignatov',
    profileLink: 'https://example.com/profile/kirill_admin',
    dateAdded: '2026-06-26T13:15:00Z',
  },
  {
    userID: 14,
    userName: 'elena_saveleva',
    profileLink: 'https://example.com/profile/elena_muse',
    dateAdded: '2026-06-26T14:40:00Z',
  },
  {
    userID: 15,
    userName: 'pavel_vsevolodov',
    profileLink: 'https://example.com/profile/pavel_engine',
    dateAdded: '2026-06-27T08:20:00Z',
  },
  {
    userID: 16,
    userName: 'veronika_vladimirova',
    profileLink: 'https://example.com/profile/veronika_sun',
    dateAdded: '2026-06-27T09:55:00Z',
  },
  {
    userID: 17,
    userName: 'roman_nikolaich',
    profileLink: 'https://example.com/profile/roman_sharp',
    dateAdded: '2026-06-28T07:10:00Z',
  },
  {
    userID: 18,
    userName: 'lilia_spiridonova',
    profileLink: 'https://example.com/profile/lilia_bloom',
    dateAdded: '2026-06-28T08:35:00Z',
  },
]


export const UsersListPage = () => {
  const { t } = useI18n()
  const blockedFilterOptions = getBlockedFilterOptions(t)

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(8)
  const [searchTerm, setSearchTerm] = useState('')
  const [blockedFilter, setBlockedFilter] = useState<string | null>(null)

  const blockStatus =
    blockedFilter === 'blocked'
      ? AdminBlockStatus.BLOCKED
      : blockedFilter === 'not_blocked'
        ? AdminBlockStatus.NOT_BLOCKED
        : AdminBlockStatus.ALL

  // GraphQL-запрос
  const { data, loading, error } = useQuery<{ users: UsersPage }, { query: UsersQueryInput }>(
    GET_USERS,
    {
      variables: {
        query: {
          page,
          pageSize,
          search: searchTerm || undefined,
          blockStatus,
          sortBy: AdminUserSortField.DATE_DESC,
        },
      },
      fetchPolicy: 'network-only',
    }
  )

  // Данные из ответа
  const users = data?.users?.items ?? []
  const totalCount = data?.users?.totalCount ?? 0


  const [userToDelete, setUserToDelete] = useState<AdminUser | null>(null)
  const [isDeleteUserModalOpen, setIsDeleteUserModalOpen] = useState(false)

  const deleteUserHandler = async () => {
    console.log('Удален юзер с айди', userToDelete?.id)
    setIsDeleteUserModalOpen(false)
    setUserToDelete(null)
  }

  const toggleBanHandler = (userId: string, isBlocked: boolean) => {
    console.log(`${isBlocked ? 'Unban' : 'Ban'} user:`, userId)
  }

  const usersColumns: Column<AdminUser>[] = [
    {
      key: 'id',
      title: t('usersTable.userId'),
      render: row => (
        <span className={s.userIdCell}>
          {row.id}
          {row.isBlocked && <BlockUserIcon />}
        </span>
      ),
    },
    {
      key: 'profileLink',
      title: t('usersTable.profileLink'),
      render: row => (
        <a
          href={row.profileLink}
          className={s.profileLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          {row.profileLink}
        </a>
      ),
    },
    {
      key: 'userName',
      title: t('usersTable.userName'),
    },
    {
      key: 'dateAdded',
      title: t('usersTable.dateAdded'),
      render: row => new Date(row.createdAt).toLocaleDateString(),
    },
    {
      key: 'actions',
      title: '',
      render: row => (
        <div className={s.actionsWrapper}>
          <PostActionsMenu
            items={getUserMenuItems(row)}
            position="absolute"
            ariaLabel="Действия с пользователем"
            className={s.myCustomRoot}
          />
        </div>
      ),
    },
  ]

  const getUserMenuItems = (user: AdminUser): PostActionMenuItem[] => {
    // const isBanned = bannedUsers.has(user.userID)

    return [
      {
        key: 'delete',
        label: t('usersTableActionsMenu.deleteUser'),
        onClick: () => {
          setUserToDelete(user)
          setIsDeleteUserModalOpen(true)
        },
        icon: <DeleteUserIcon />,
      },
      {
        key: 'block',
        label: user.isBlocked
          ? t('usersTableActionsMenu.unblockUser')
          : t('usersTableActionsMenu.blockUser'),
        onClick: () => toggleBanHandler(user.id, user.isBlocked),
        icon: <BlockUserIcon />,
      },
      {
        key: 'more-information',
        label: t('usersTableActionsMenu.moreInformation'),
        onClick: () => {},
        icon: <HorizontalDots />,
        disabled: user.id === 1, // нельзя удалить ID 1
      },
    ]
  }

  // Обработчики изменений фильтров/поиска
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    setPage(1)
  }

  const handleBlockedFilterChange = (val: string | null) => {
    setBlockedFilter(val)
    setPage(1)
  }

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize)
    setPage(1)
  }

  return (
    <div className={s.container}>
      <div className={s.usersListTop}>
        <div className={s.inputWrapper}>
          <Input
            type="search"
            className={s.searchInput}
            width="auto"
            value={searchTerm}
            // onChange={e => {
            //   setSearchTerm(e.target.value)
            //   setPage(1)
            // }}
            onChange={handleSearchChange}
          />
        </div>
        <BlockedFilter
          value={blockedFilter}
          // onChange={val => {
          //   setBlockedFilter(val)
          //   setPage(1)
          // }}
          onChange={handleBlockedFilterChange}
          options={blockedFilterOptions}
          allValue={ALL_VALUE}
        />
      </div>
      <DataTable columns={usersColumns} data={users} error={error?.message} loading={loading} />
      <Pagination
        currentPage={page}
        totalCount={totalCount}
        pageSize={pageSize}
        onPageChange={setPage}
        // onPageSizeChange={newSize => {
        //   setPageSize(newSize)
        //   setPage(1)
        // }}
        onPageSizeChange={handlePageSizeChange}
        pageSizeOptions={[8, 10, 20, 50, 100]}
      />
      {isDeleteUserModalOpen && (
        <DeleteUserModal
          open={isDeleteUserModalOpen}
          onConfirm={() => deleteUserHandler()}
          onCancel={() => setIsDeleteUserModalOpen(false)}
          isLoading={false}
          userName={userToDelete?.username ?? ''}
        />
      )}
    </div>
  )
}
