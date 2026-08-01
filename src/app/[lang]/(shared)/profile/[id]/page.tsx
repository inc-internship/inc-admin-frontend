import { ProfilePage } from '@/views/profile'
import { fetchUserPosts } from '@/entities/post/api/post.server'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ id: string; lang: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params

  return {
    title: `Profile`,
  }
}

export default async function Profile(props: Props) {
  const { id } = await props.params
  const searchParams = await props.searchParams
  const createdAt = typeof searchParams.createdAt === 'string' ? searchParams.createdAt : undefined
  const postsData = await fetchUserPosts(id)

  return <ProfilePage userId={id} createdAt={createdAt} postsData={postsData} />
}
