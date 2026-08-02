'use client'

import { ProfileInfo } from '@/widgets/profile-info'
import { useQuery } from '@apollo/client'
import { useSearchParams } from 'next/navigation'
import { GET_PROFILE } from '@/entities/profile/api/profile.api'
import s from './ProfilePage.module.scss'
import { useState } from 'react'
import {  ResponseGetUserPosts } from '@/entities/post/api/post.types'
import { useHydratePostsCache } from '../model/useHydratePostsCache'
import { ProfilePageSkeleton } from './ProfilePageSkeleton'
import {ProfileUploadedPhotos} from "@/views/profile";
import {ProfileFollowers} from "@/views/profile/ui/ProfileFollowers/ProfileFollowers";
import {ProfilePayments} from "@/views/profile/ui/ProfilePayments/ui/ProfilePayments";
import {ProfileFollowing} from "@/views/profile/ui/ProfileFollowing/ProfileFollowing";
import {Tabs} from "@/shared/ui/Tabs";
import { useRouter } from 'next/navigation'
import { useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui/Button'
import {ArrowBackIcon} from "@/shared/ui/icons";

type Props = {
  userId: string
  createdAt?: string
  postsData: ResponseGetUserPosts
}

export const ProfilePage = ({ userId, createdAt, postsData }: Props) => {
  const { t, locale } = useI18n()
  const router = useRouter()
//------------------------
  const searchParams = useSearchParams()
  const clientCreatedAt = searchParams.get('createdAt')
  const finalCreatedAt = createdAt ?? clientCreatedAt ?? undefined

  const [activeTab, setActiveTab] = useState('2')

  const { data, loading, error } = useQuery(GET_PROFILE, {
    variables: { publicId: userId },
  })

  const profile = data?.user

  if (loading) return <ProfilePageSkeleton />
  if (error || !profile) return <div>Ошибка загрузки профиля</div>

  const tabs = [
    {
      content: <ProfileUploadedPhotos
        userId={userId}
        initialPosts={postsData}
        skipQuery={false}
      />,
      title: 'Фотки пользователя',
      value: '1',
    },
    {
      content: <ProfilePayments
        userId={userId}
      />,
      // title: t('profile.profilePageTabsDevices'),
      title: 'Платежи',
      value: '2',
    },
    {
      content: <ProfileFollowers />,
      title: 'Подписчики',
      value: '3',
    },
    {
      content: <ProfileFollowing />,
      title: 'Подписан',
      value: '4',
    },
  ]

  const onValueChangeHandler = (value: string) => {
    setActiveTab(value)
  }

  const goBackToUsersList = () => {
    router.push(`/${locale}`)
  }

  return (
    <div className={s.page}>
      <div className={s.container}>
        <Button variant="default" onClick={goBackToUsersList} className={s.backButton}>
          <ArrowBackIcon />
          <span>
            {t('profile.backToUsersList')}
          </span>
        </Button>
        <ProfileInfo profile={profile} userId={userId} createdAt={createdAt} />
        <Tabs tabs={tabs} value={activeTab} onValueChange={onValueChangeHandler} />
      </div>
    </div>
  )
}
