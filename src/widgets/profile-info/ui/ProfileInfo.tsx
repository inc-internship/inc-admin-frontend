'use client'

import s from './ProfileInfo.module.scss'
import { ProfileHeader } from './ProfileDetails/ProfileHeader/ProfileHeader'
import { ProfileDescription } from './ProfileDetails/ProfileDescription/ProfileDescription'
import { Avatar } from '@/shared/ui/Avatar'
import type { Profile } from '@/entities/profile'

type Props = {
  profile: Profile
  userId: string
  createdAt?: string
}

export const ProfileInfo = ({ profile, userId, createdAt }: Props) => {
  return (
    <section className={s.container}>
      <Avatar size={60} className={s.avatar} src={profile.avatarUrl ?? null} alt="User Avatar" />
      <div className={s.header}>
        <ProfileHeader profile={profile} />
      </div>
      <div className={s.description}>
        <ProfileDescription profile={profile} userId={userId} createdAt={createdAt} />
      </div>
    </section>
  )
}
