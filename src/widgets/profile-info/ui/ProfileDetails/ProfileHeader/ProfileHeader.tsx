import { Typography } from '@/shared/ui/Typography'
import s from './ProfileHeader.module.scss'
import { selectUser } from '@/entities/user/user.slice'
import { useAppSelector } from '@/shared/store'
import { useParams } from 'next/navigation'
import type { Profile } from '@/entities/profile'
import Link from 'next/link'
import { ROUTES } from '@/shared/constants'

type Props = {
  profile?: Profile
}

export const ProfileHeader = ({ profile }: Props) => {
  const params = useParams()
  // const user = useAppSelector(selectUser)

  const userId = params.id ? String(params.id) : undefined

  return (
    <section className={s.container}>
      <Typography variant="h1" className={s.title}>
        {profile?.firstName ?? profile?.login ?? ''} {profile?.lastName ?? profile?.login ?? ''}
      </Typography>
    </section>
  )
}
