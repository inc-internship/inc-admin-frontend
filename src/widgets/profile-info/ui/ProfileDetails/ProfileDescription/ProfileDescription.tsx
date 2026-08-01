import { Typography } from '@/shared/ui/Typography'
import s from './ProfileDescription.module.scss'
import type { Profile } from '@/entities/profile'
import clsx from 'clsx'

type Props = {
  profile?: Profile
  userId?: string
  createdAt?: string
}

export const ProfileDescription = ({ profile, userId, createdAt }: Props) => (
  <div className={s.container}>
    <div className={s.profileUserId}>
      <Typography variant="text-m" className={clsx(s.profileYserIdTitle, s.title)}>
        UserID
      </Typography>
      <Typography variant="text-m" className={s.userId}>
        {profile?.id ?? 'Unknown'}
      </Typography>
    </div>
    <div className={s.profileCreationDate}>
      <Typography variant="text-m" className={clsx(s.profileCreationDateTitle, s.title)}>
        Profile Creation Date
      </Typography>
      <Typography variant="text-l" className={s.creationDate}>
        {createdAt
          ? new Date(createdAt).toLocaleDateString()
          : 'Дата не указана'}
      </Typography>
    </div>
  </div>
)
