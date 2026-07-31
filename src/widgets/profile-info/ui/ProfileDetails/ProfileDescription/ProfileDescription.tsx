import { Typography } from '@/shared/ui/Typography'
import s from './ProfileDescription.module.scss'
import type { Profile } from '@/entities/profile'

type Props = {
  profile?: Profile
  userId?: string
  createdAt?: string
}

export const ProfileDescription = ({ profile, userId, createdAt }: Props) => (
  <Typography variant="text-l" className={s.description}>
    {userId}
    {createdAt
      ? new Date(createdAt).toLocaleDateString()
      : 'Дата не указана'}
  </Typography>
)
