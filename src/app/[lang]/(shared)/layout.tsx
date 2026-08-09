import { Header } from '@/widgets/header'
import { AppShell } from '@/widgets/app-shell'

export default function SharedLayout({ children }: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <Header />
      <AppShell>{children}</AppShell>
    </>
  )
}