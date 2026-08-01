export type ResponseGetUserPosts = {
  items: Post[]
  nextCursor: string | null
  hasNextPage: boolean
}

export type Post = {
  description: string
  id: string
  images: Image[]
  owner: Owner
}

export type Image = {
  height: number
  width: number
  id: string
  url: string
}

type Owner = {
  id: string
  login: string
}

export type UploadImagesResponseType = {
  ids: string[]
  failedCount: number
}

export type CreatePostRequest = {
  description: string
  uploadIds: string[]
}
