'use client'

import { postApi } from '@/entities/post/api/post.api'
import type { Post, ResponseGetUserPosts } from '@/entities/post/api/post.types'
import { useI18n } from '@/shared/i18n'
import { Typography } from '@/shared/ui/Typography'
import { useInfiniteScroll } from '../model/useInfiniteScroll'
import s from './Gallery.module.scss'
import { GalleryCard } from './GalleryCard'

type Props = {
  userId: string
  initialPosts: ResponseGetUserPosts
  skipQuery: boolean
}

export const Gallery = ({ userId, initialPosts, skipQuery }: Props) => {
  const { t } = useI18n()

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    postApi.useGetUserPostsInfiniteQuery({ userId }, { skip: skipQuery })

  const posts = data?.pages.flatMap(page => page.items) ?? initialPosts.items
  const hasItems = posts.length > 0

  const { loadMoreRef } = useInfiniteScroll({
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    disabled: skipQuery,
  })

  if (!hasItems) {
    return (
      <section className={s.emptyState}>
        <Typography variant="h2" className={s.noPosts}>
          Oops! No posts yet
        </Typography>
      </section>
    )
  }

  return (
    <>
      <section className={s.container}>
        {posts.map(post => {
          return (
            <GalleryCard
              key={`${post.id}-${post.images[0]?.url ?? 'no-image'}`}
              post={post}
              noImageLabel={t('main.noImage')}
            />
          )
        })}
      </section>

      {hasNextPage && <div ref={loadMoreRef} style={{ height: '1px' }} aria-hidden="true" />}
    </>
  )
}
