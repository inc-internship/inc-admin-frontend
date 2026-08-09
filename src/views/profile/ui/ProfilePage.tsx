'use client'

import { ProfileInfo } from '@/widgets/profile-info'
import { useQuery } from '@apollo/client'
import { GET_PROFILE } from '@/entities/profile/api/profile.api'
import s from './ProfilePage.module.scss'
import { useState } from 'react'
import {  ResponseGetUserPosts } from '@/entities/post/api/post.types'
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
}

export const ProfilePage = ({ userId }: Props) => {
  const { t, locale } = useI18n()
  const router = useRouter()

  const [activeTab, setActiveTab] = useState('2')

  const { data, loading, error } = useQuery(GET_PROFILE, {
    variables: { publicId: userId },
  })

  const profile = data?.user

  if (loading) return <ProfilePageSkeleton />
  if (error || !profile) return <div>Ошибка загрузки профиля</div>

  const createdAt = profile.createdAt

  const MAIN_BASE_URL = process.env.NEXT_PUBLIC_API_URL || ''

  const tabs = [
    {
      content: <ProfileUploadedPhotos
        userId={userId}
        initialPosts={{ items: [], nextCursor: null, hasNextPage: false }}
        skipQuery={false}
      />,
      title: t('profile.tabsTitles.uploadedPhotos'),
      value: '1',
    },
    {
      content: <ProfilePayments
        userId={userId}
      />,
      title: t('profile.tabsTitles.Payments'),
      value: '2',
    },
    {
      content: <ProfileFollowers userId={userId} mainBaseUrl={MAIN_BASE_URL} />,
      title: t('profile.tabsTitles.Followers'),
      value: '3',
    },
    {
      content: <ProfileFollowing userId={userId} mainBaseUrl={MAIN_BASE_URL} />,
      title: t('profile.tabsTitles.Following'),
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
