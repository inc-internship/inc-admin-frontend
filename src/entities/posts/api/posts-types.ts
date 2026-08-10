export type AdminPost = {
  id: string
  description: string | null
  createdAt: string
  userId: string
  username: string
  imageUrls: string[]
}

export type PostsPage = {
  items: AdminPost[]
  totalCount: number
  nextCursor: string | null
  hasNextPage: boolean
}

export type PostsQueryInput = {
  pageSize: number
  cursor?: string | null
  search?: string | null
}
