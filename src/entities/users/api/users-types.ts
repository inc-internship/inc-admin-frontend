export enum AdminBlockStatus {
  ALL = 'ALL',
  BLOCKED = 'BLOCKED',
  NOT_BLOCKED = 'NOT_BLOCKED',
}

export enum AdminUserSortField {
  DATE_DESC = 'DATE_DESC',
  DATE_ASC = 'DATE_ASC',
  USERNAME_ASC = 'USERNAME_ASC',
  USERNAME_DESC = 'USERNAME_DESC',
}

export type AdminUser = {
  id: string
  username: string
  profileLink: string
  createdAt: string
  isBlocked: boolean
}

export type UsersPage = {
  items: AdminUser[]
  totalCount: number
  page: number
  pagesCount: number
}

export type UsersQueryInput = {
  blockStatus?: AdminBlockStatus
  page: number
  pageSize: number
  search?: string | null
  sortBy: AdminUserSortField
}