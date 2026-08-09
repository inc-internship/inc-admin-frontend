'use client'

import {Gallery} from "@/widgets/gallery";
import type {ResponseGetUserPosts} from "@/entities/post/api/post.types";
import s from './ProfileUploadedPhotos.module.scss'

type Props = {
  userId: string
  initialPosts: ResponseGetUserPosts
  skipQuery: boolean
}

export const ProfileUploadedPhotos = ({ userId, initialPosts, skipQuery }: Props) => {
  return (
    <div className={s.container}>
      <Gallery
        userId={userId}
        initialPosts={initialPosts}
        skipQuery={skipQuery}
      />
    </div>
    )
}