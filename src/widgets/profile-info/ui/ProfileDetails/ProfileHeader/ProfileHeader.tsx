import { Typography } from '@/shared/ui/Typography'
import s from './ProfileHeader.module.scss'
import type { Profile } from '@/entities/profile'

type Props = {
  profile?: Profile
}

const MAIN_BASE_URL = process.env.NEXT_PUBLIC_API_URL || ''

export const ProfileHeader = ({ profile }: Props) => {

  console.log(profile)

  const fullProfileUrl = profile?.profileLink
    ? `${MAIN_BASE_URL}${profile.profileLink}`
    : '#'

  return (
    <section className={s.container}>
      <Typography variant="h1" className={s.title}>
        {profile?.username ?? ''}
      </Typography>
      <Typography variant="link-s" as="a" href={fullProfileUrl} className={s.profileLink}>
        {profile?.username ?? ''}
      </Typography>
    </section>
  )
}
