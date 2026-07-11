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
      key: 'username',
      title: t('usersTable.userName'),
    },
    {
      key: 'createdAt',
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
        disabled: user.id === '1', // нельзя удалить ID 1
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
