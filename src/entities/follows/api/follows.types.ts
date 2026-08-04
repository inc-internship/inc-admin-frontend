export type FollowUser = {
  userId: string
  username: string
  avatarUrl?: string | null
}

export type FollowsPage = {
  items: FollowUser[]
  page: number
  pagesCount: number
  totalCount: number
}