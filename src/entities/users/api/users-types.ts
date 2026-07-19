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

export enum AdminBanReason {
  BAD_BEHAVIOR = 'BAD_BEHAVIOR',
  ADVERTISING_PLACEMENT = 'ADVERTISING_PLACEMENT',
  ANOTHER_REASON = 'ANOTHER_REASON',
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

export type BlockUserInput = {
  publicId: string
  reason: AdminBanReason
  customReason?: string | null
}
