import { Metadata } from 'next'
import { PostsListPage } from '@/views/posts-list'

export const metadata: Metadata = {
  title: 'Posts list',
}

export default function PostsList() {
  return <PostsListPage />
}
