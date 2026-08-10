'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { toast } from 'react-toastify'
import { GET_POSTS, POST_ADDED } from '@/entities/posts'
import type { AdminPost, PostsPage, PostsQueryInput } from '@/entities/posts'
import { BLOCK_USER } from '@/entities/users'
import type { AdminBanReason } from '@/entities/users'
import { useI18n } from '@/shared/i18n'
import { Input } from '@/shared/ui/Input'
import { Spinner } from '@/shared/ui/Spinner'
import { Typography } from '@/shared/ui/Typography'
import { BanUserModal } from '@/views/users-list/BanUserModal'
import { useDebounce } from '@/views/users-list/model/useDebounce'
import { PostCard } from './PostCard'
import s from './PostsListPage.module.scss'

const PAGE_SIZE = 8

type PostsQueryData = { posts: PostsPage }
type PostsQueryVars = { query: PostsQueryInput }

export const PostsListPage = () => {
  const { t } = useI18n()

  const [searchInput, setSearchInput] = useState('')
  const search = useDebounce(searchInput.trim(), 400)

  const { data, loading, error, fetchMore, subscribeToMore } = useQuery<
    PostsQueryData,
    PostsQueryVars
  >(GET_POSTS, {
    variables: { query: { pageSize: PAGE_SIZE, search: search || undefined } },
    notifyOnNetworkStatusChange: true,
  })

  // Live updates: a post created on the public app shows up without a reload.
  useEffect(
    () =>
      subscribeToMore<{ postAdded: AdminPost }>({
        document: POST_ADDED,
        updateQuery: (prev, { subscriptionData }) => {
          const post = subscriptionData.data?.postAdded

          if (!post || prev.posts.items.some(item => item.id === post.id)) {
            return prev
          }
          if (search && !post.username.toLowerCase().includes(search.toLowerCase())) {
            return prev
          }

          return {
            posts: {
              ...prev.posts,
              items: [post, ...prev.posts.items],
              totalCount: prev.posts.totalCount + 1,
            },
          }
        },
      }),
    [subscribeToMore, search]
  )

  const posts = data?.posts.items ?? []
  const hasNextPage = data?.posts.hasNextPage ?? false
  const nextCursor = data?.posts.nextCursor ?? null

  const loadMore = useCallback(() => {
    if (!hasNextPage || !nextCursor || loading) return

    fetchMore({
      variables: { query: { pageSize: PAGE_SIZE, search: search || undefined, cursor: nextCursor } },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev

        return {
          posts: {
            ...fetchMoreResult.posts,
            items: [...prev.posts.items, ...fetchMoreResult.posts.items],
          },
        }
      },
    })
  }, [fetchMore, hasNextPage, nextCursor, loading, search])

  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const sentinel = sentinelRef.current

    if (!sentinel) return

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) loadMore()
      },
      { rootMargin: '200px' }
    )

    observer.observe(sentinel)

    return () => observer.disconnect()
  }, [loadMore])

  const [postToBan, setPostToBan] = useState<AdminPost | null>(null)
  const [blockUser, { loading: isBlocking }] = useMutation(BLOCK_USER)

  const banHandler = async (payload: { reason: AdminBanReason; customReason?: string }) => {
    if (!postToBan) return

    try {
      await blockUser({
        variables: {
          input: {
            publicId: postToBan.userId,
            reason: payload.reason,
            customReason: payload.customReason,
          },
        },
      })
      setPostToBan(null)
    } catch {
      toast.error(t('userBanModal.failed'))
    }
  }

  return (
    <div className={s.container}>
      <div className={s.inputWrapper}>
        <Input
          type="search"
          width="auto"
          value={searchInput}
          placeholder={t('postsList.searchPlaceholder')}
          onChange={event => setSearchInput(event.target.value)}
        />
      </div>

      {error && (
        <Typography variant="text-m" className={s.error} role="alert">
          {t('postsList.fetchFailed')}
        </Typography>
      )}

      {!error && !loading && posts.length === 0 && (
        <Typography variant="text-m" className={s.empty}>
          {t('postsList.empty')}
        </Typography>
      )}

      <div className={s.grid}>
        {posts.map(post => (
          <PostCard key={post.id} post={post} onBan={setPostToBan} />
        ))}
      </div>

      {loading && (
        <div className={s.loader} aria-live="polite" aria-busy="true">
          <Spinner size="lg" />
        </div>
      )}

      <div ref={sentinelRef} aria-hidden={true} />

      {postToBan && (
        <BanUserModal
          key={postToBan.id}
          open={true}
          isLoading={isBlocking}
          userName={postToBan.username}
          onConfirm={banHandler}
          onCancel={() => setPostToBan(null)}
        />
      )}
    </div>
  )
}
