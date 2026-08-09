import { ProfilePage } from '@/views/profile'

type Props = {
  params: Promise<{ id: string; lang: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function Profile(props: Props) {
  const { id } = await props.params

  return <ProfilePage userId={id}  />
}
