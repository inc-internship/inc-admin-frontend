'use client'

import { Typography } from '@/shared/ui/Typography'
import s from './ProfileDescription.module.scss'
import type { Profile } from '@/entities/profile'
import clsx from 'clsx'
import { useI18n } from '@/shared/i18n'

type Props = {
  profile?: Profile
  userId?: string
  createdAt?: string
}

export const ProfileDescription = ({ profile, userId, createdAt }: Props) => {
  const { t } = useI18n()

  return (
    <div className={s.container}>
      <div className={s.profileUserId}>
        <Typography variant="text-m" className={clsx(s.profileUserIdTitle, s.title)}>
          {t('profile.userIdLabel')}
        </Typography>
        <Typography variant="text-m" className={s.userId}>
          {profile?.id ?? t('common.unknown')}
        </Typography>
      </div>
      <div className={s.profileCreationDate}>
        <Typography variant="text-m" className={clsx(s.profileCreationDateTitle, s.title)}>
          {t('profile.creationDateLabel')}
        </Typography>
        <Typography variant="text-l" className={s.creationDate}>
          {createdAt
            ? new Date(createdAt).toLocaleDateString()
            : t('common.dateNotSpecified')}
        </Typography>
      </div>
    </div>
  )
}
