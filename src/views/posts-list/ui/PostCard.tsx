'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { formatDistanceToNow } from 'date-fns'
import { enUS, ru } from 'date-fns/locale'
import type { AdminPost } from '@/entities/posts'
import { useI18n } from '@/shared/i18n'
import { Avatar } from '@/shared/ui/Avatar'
import { Button } from '@/shared/ui/Button'
import { Typography } from '@/shared/ui/Typography'
import { ArrowBackIcon, BlockUserIcon } from '@/shared/ui/icons'
import s from './PostCard.module.scss'

const DESCRIPTION_LIMIT = 80

type Props = {
  post: AdminPost
  onBan: (post: AdminPost) => void
}

export const PostCard = ({ post, onBan }: Props) => {
  const { t, locale } = useI18n()
  const [slide, setSlide] = useState(0)
  const [isExpanded, setIsExpanded] = useState(false)

  const images = post.imageUrls
  const hasCarousel = images.length > 1
  const description = post.description ?? ''
  const isTruncatable = description.length > DESCRIPTION_LIMIT
  const visibleDescription =
    isTruncatable && !isExpanded ? `${description.slice(0, DESCRIPTION_LIMIT)}…` : description

  const publishedAt = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
    locale: locale === 'ru' ? ru : enUS,
  })

  const showSlide = (next: number) => {
    setSlide((next + images.length) % images.length)
  }

  return (
    <article className={s.card}>
      <div className={s.imageBox}>
        {images.length > 0 ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img className={s.image} src={images[slide]} alt={post.description ?? post.username} />
        ) : (
          <div className={s.imageFallback} aria-hidden={true} />
        )}

        {hasCarousel && (
          <>
            <Button
              iconOnly
              className={clsx(s.arrow, s.arrowPrev)}
              aria-label={t('postsList.previousImage')}
              onClick={() => showSlide(slide - 1)}
            >
              <ArrowBackIcon />
            </Button>
            <Button
              iconOnly
              className={clsx(s.arrow, s.arrowNext)}
              aria-label={t('postsList.nextImage')}
              onClick={() => showSlide(slide + 1)}
            >
              <ArrowBackIcon />
            </Button>
            <div className={s.dots}>
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={clsx(s.dot, index === slide && s.dotActive)}
                  aria-label={t('postsList.goToImage', { number: index + 1 })}
                  aria-current={index === slide}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
          </>
        )}

        <Button
          iconOnly
          className={s.banButton}
          aria-label={t('postsList.banAuthor')}
          onClick={() => onBan(post)}
        >
          <BlockUserIcon />
        </Button>
      </div>

      <div className={s.author}>
        <Avatar src={null} size={36} alt={post.username} />
        <Typography variant="text-m-bold" as="span" className={s.username}>
          {post.username}
        </Typography>
      </div>

      <Typography variant="text-s" className={s.date}>
        {publishedAt}
      </Typography>

      <Typography variant="text-s" className={s.description}>
        {visibleDescription}
        {isTruncatable && (
          <button type="button" className={s.showMore} onClick={() => setIsExpanded(prev => !prev)}>
            {isExpanded ? t('postsList.hide') : t('postsList.showMore')}
          </button>
        )}
      </Typography>
    </article>
  )
}
