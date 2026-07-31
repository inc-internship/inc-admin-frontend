'use client'

import s from './UsersListPage.module.scss'
import { FilterArrowIcon } from '@/shared/ui/icons/FilterArrowIcon'
import { useI18n } from '@/shared/i18n'
import { Input } from '@/shared/ui/Input'
import { DataTable } from '@/shared/ui/Table'
import { Column } from '@/shared/ui/Table/Table'
import { Pagination } from '@/shared/ui/Pagination/Pagination'
import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { BlockedFilter } from '@/views/users-list/BlockedFilter/ui/BlockedFilter'
import { PostActionMenuItem, PostActionsMenu } from '@/features/post-actions'
import { HorizontalDots } from '@/features/post-actions/ui/icons/HorizontalDots'
import { BlockUserIcon } from '@/shared/ui/icons/BlockUserIcon'
import { DeleteUserIcon } from '@/shared/ui/icons/DeleteUserIcon'
import { DeleteUserModal } from '@/views/users-list/DeleteUserModal/ui/DeleteUserModal'
import { ALL_VALUE, getBlockedFilterOptions } from '@/views/users-list/model/constants'
import { useQuery, useMutation } from '@apollo/client'
import {
  GET_USERS,
  BLOCK_USER,
  UNBLOCK_USER,
  DELETE_USER,
  AdminBlockStatus,
  AdminUserSortField,
} from '@/entities/users'
import type { AdminUser, UsersQueryInput, UsersPage, AdminBanReason } from '@/entities/users'
import { Button } from '@/shared/ui/Button'
import { useDebounce } from '../model/useDebounce'
import clsx from 'clsx'
import { toast } from 'react-toastify'
import { BanUserModal } from '@/views/users-list/BanUserModal'
import { UnbanUserModal } from '@/views/users-list/UnbanUserModal'
import { useRouter } from 'next/navigation'


export const UsersListPage = () => {
  const { t, locale } = useI18n()
  const router = useRouter()
  const blockedFilterOptions = getBlockedFilterOptions(t)

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(8)

  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput.trim(), 400)

  const [blockedFilter, setBlockedFilter] = useState<string | null>(null)

  //состояние для сортировки:
  const [sortField, setSortField] = useState<'username' | 'createdAt'>('createdAt')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')

  const sortByUsernameHandler = useCallback(() => {//обработчик клика по стрелкам юзернейма
    if (sortField === 'username') {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField('username')
      setSortDirection('asc')
    }
    setPage(1)
  }, [sortField])

  const sortByCreatedAtHandler = useCallback(() => {
    if (sortField === 'createdAt') {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField('createdAt')
      setSortDirection('asc')
    }
    setPage(1)
  }, [sortField])

  const getSortLabel = useCallback(
    (field: 'username' | 'createdAt') => {
      const isActive = sortField === field
      const dir = sortDirection
      if (!isActive) {
        return t(`usersTable.sortBy${field === 'username' ? 'Name' : 'Date'}`)
      }
      return t(
        `usersTable.sortBy${field === 'username' ? 'Name' : 'Date'}${dir === 'asc' ? 'Asc' : 'Desc'}`
      )
    },
    [sortField, sortDirection, t]
  )

  const blockStatus =
    blockedFilter === 'blocked'
      ? AdminBlockStatus.BLOCKED
      : blockedFilter === 'not_blocked'
        ? AdminBlockStatus.NOT_BLOCKED
        : AdminBlockStatus.ALL

  const sortBy =//вычисляем сортировку по имени пользователя
    sortField === 'username'
      ? sortDirection === 'asc'
        ? AdminUserSortField.USERNAME_ASC
        : AdminUserSortField.USERNAME_DESC
      : sortDirection === 'asc'
        ? AdminUserSortField.DATE_ASC
        : AdminUserSortField.DATE_DESC

  // GraphQL-запрос
  const { data, loading, error, refetch } = useQuery<
    { users: UsersPage },
    { query: UsersQueryInput }
  >(GET_USERS, {
    variables: {
      query: {
        page,
        pageSize,
        search: debouncedSearch || undefined,
        sortBy,
        blockStatus: blockStatus === AdminBlockStatus.ALL ? undefined : blockStatus,
      },
    },
    fetchPolicy: 'network-only',
  })

  const [blockUserMutation, { loading: isBlocking }] = useMutation(BLOCK_USER)
  const [unblockUserMutation, { loading: isUnblocking }] = useMutation(UNBLOCK_USER)
  const [deleteUserMutation, { loading: isDeleting }] = useMutation(DELETE_USER)

  const prevErrorMessage = useRef<string | null>(null)

  useEffect(() => {
    if (error && error.message !== prevErrorMessage.current) {
      toast.error(t('usersTable.fetchFailed'))
      prevErrorMessage.current = error.message
    } else if (!error) {
      prevErrorMessage.current = null
    }
  }, [error, t])

  // Данные из ответа
  const users = data?.users?.items ?? []
  const totalCount = data?.users?.totalCount ?? 0

  const [userToDelete, setUserToDelete] = useState<AdminUser | null>(null)
  const [isDeleteUserModalOpen, setIsDeleteUserModalOpen] = useState(false)
  const [userToBan, setUserToBan] = useState<AdminUser | null>(null)
  const [isBanUserModalOpen, setIsBanUserModalOpen] = useState(false)
  const [userToUnban, setUserToUnban] = useState<AdminUser | null>(null)
  const [isUnbanUserModalOpen, setIsUnbanUserModalOpen] = useState(false)

  const closeDeleteModal = () => {
    setIsDeleteUserModalOpen(false)
    setUserToDelete(null)
  }

  const closeBanModal = () => {
    setIsBanUserModalOpen(false)
    setUserToBan(null)
  }

  const closeUnbanModal = () => {
    setIsUnbanUserModalOpen(false)
    setUserToUnban(null)
  }

  const deleteUserHandler = async () => {
    if (!userToDelete) return

    try {
      await deleteUserMutation({
        variables: { publicId: userToDelete.id },
      })
      closeDeleteModal()
      await refetch()
    } catch {
      toast.error(t('userDeleteModal.failed'))
    }
  }

  const banUserHandler = async (payload: {
    reason: AdminBanReason
    customReason?: string
  }) => {
    if (!userToBan) return

    try {
      await blockUserMutation({
        variables: {
          input: {
            publicId: userToBan.id,
            reason: payload.reason,
            customReason: payload.customReason,
          },
        },
      })
      closeBanModal()
      await refetch()
    } catch {
      toast.error(t('userBanModal.failed'))
    }
  }

  const unbanUserHandler = async () => {
    if (!userToUnban) return

    try {
      await unblockUserMutation({
        variables: { publicId: userToUnban.id },
      })
      closeUnbanModal()
      await refetch()
    } catch {
      toast.error(t('userUnbanModal.failed'))
    }
  }

  const getUserMenuItems = useCallback(
    (user: AdminUser): PostActionMenuItem[] => [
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
        onClick: () => {
          if (user.isBlocked) {
            setUserToUnban(user)
            setIsUnbanUserModalOpen(true)
          } else {
            setUserToBan(user)
            setIsBanUserModalOpen(true)
          }
        },
        icon: <BlockUserIcon />,
      },
      {
        key: 'more-information',
        label: t('usersTableActionsMenu.moreInformation'),
        onClick: () => {
          router.push(`${locale}/profile/${user.id}?createdAt=${user.createdAt}`)
        },
        icon: <HorizontalDots />,
      },
    ],
    [t],
  )

  const usersColumns: Column<AdminUser>[] = useMemo(
    () => [
    {
      key: 'id',
      title: t('usersTable.userId'),
      render: row => (
        <span className={s.userIdCell}>
          {row.id}
          {row.isBlocked && (
            <span role="img" aria-label={t('usersTableActionsMenu.blockedUser')}>
                <BlockUserIcon />
              </span>
          )}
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
      title: (
        <span className={s.sortableHeader}
              aria-sort={sortField === 'username' ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}>
          {t('usersTable.userName')}
          <Button
            iconOnly
            className={s.sortButton}
            aria-label={getSortLabel('username')}
            onClick={sortByUsernameHandler}
          >
            <span className={s.sortArrows}>
              <FilterArrowIcon
                className={clsx(s.sortArrow, {
                  [s.sortArrowActive]:
                    sortField === 'username' && sortDirection === 'asc',
                })}/>
              <FilterArrowIcon
                className={clsx(s.sortArrow, {
                  [s.sortArrowActive]:
                    sortField === 'username' && sortDirection === 'desc',
                })}
              />
            </span>
          </Button>
        </span>
      ),
      dataLabel: t('usersTable.userName'),
    },
    {
      key: 'createdAt',
      title: (
        <span className={s.sortableHeader}
              aria-sort={sortField === 'createdAt' ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}>
          {t('usersTable.dateAdded')}
          <Button
            iconOnly
            className={s.sortButton}
            aria-label={getSortLabel('createdAt')}
            onClick={sortByCreatedAtHandler}
          >
            <span className={s.sortArrows}>
              <FilterArrowIcon
                className={clsx(s.sortArrow, {
                  [s.sortArrowActive]:
                    sortField === 'createdAt' && sortDirection === 'asc',
                })}/>
              <FilterArrowIcon
                className={clsx(s.sortArrow, {
                  [s.sortArrowActive]:
                    sortField === 'createdAt' && sortDirection === 'desc',
                })}
              />
            </span>
          </Button>
        </span>
      ),
      dataLabel: t('usersTable.dateAdded'),
      render: row => new Date(row.createdAt).toLocaleDateString(locale === 'ru' ? 'ru-RU' : 'en-US'),
    },
    {
      key: 'actions',
      title: '',
      render: row => (
        <div className={s.actionsWrapper}>
          <PostActionsMenu
            items={getUserMenuItems(row)}
            position="absolute"
            ariaLabel={t('usersTable.userActions')}
            className={s.myCustomRoot}
          />
        </div>
      ),
    },
  ], [t, sortField, sortDirection, sortByUsernameHandler, sortByCreatedAtHandler, getUserMenuItems])

  const blockedFilterChangeHandler = (val: string | null) => {
    setBlockedFilter(val)
    setPage(1)
  }

  const pageSizeChangeHandler = (newSize: number) => {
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
            value={searchInput}
            onChange={e => {
              setSearchInput(e.target.value)
              setPage(1)
            }}
          />
        </div>
        <BlockedFilter
          value={blockedFilter}
          onChange={blockedFilterChangeHandler}
          options={blockedFilterOptions}
          allValue={ALL_VALUE}
        />
      </div>
      <div className={s.tableContainer}>
        <DataTable
          className={s.usersTable}
          columns={usersColumns}
          data={users}
          error={error?.message}
          loading={loading}
        />
        <Pagination
          currentPage={page}
          totalCount={totalCount}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={pageSizeChangeHandler}
          pageSizeOptions={[8, 10, 20, 50, 100]}
        />
      </div>
      {isDeleteUserModalOpen && (
        <DeleteUserModal
          open={isDeleteUserModalOpen}
          onConfirm={deleteUserHandler}
          onCancel={closeDeleteModal}
          isLoading={isDeleting}
          userName={userToDelete?.username ?? ''}
        />
      )}
      {isBanUserModalOpen && userToBan && (
        <BanUserModal
          key={userToBan.id}
          open={isBanUserModalOpen}
          onConfirm={banUserHandler}
          onCancel={closeBanModal}
          isLoading={isBlocking}
          userName={userToBan.username}
        />
      )}
      {isUnbanUserModalOpen && userToUnban && (
        <UnbanUserModal
          open={isUnbanUserModalOpen}
          onConfirm={unbanUserHandler}
          onCancel={closeUnbanModal}
          isLoading={isUnblocking}
          userName={userToUnban.username}
        />
      )}
    </div>
  )
}
