export type Profile = {
  id: string
  username: string
  firstName?: string | null
  lastName?: string | null
  avatarUrl?: string | null
  createdAt: string
  profileLink: string
  isBlocked: boolean
  followersCount: number
  followingCount: number
}
