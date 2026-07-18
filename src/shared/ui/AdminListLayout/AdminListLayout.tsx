'use client'

import type { ReactNode } from 'react'
import clsx from 'clsx'
import s from './AdminListLayout.module.scss'

type AdminListLayoutProps = {
  toolbar: ReactNode
  children: ReactNode
  className?: string
}

export const AdminListLayout = ({ toolbar, children, className }: AdminListLayoutProps) => (
  <div className={clsx(s.container, className)}>
    <div className={s.listTop}>{toolbar}</div>
    <div className={s.tableContainer}>{children}</div>
  </div>
)

export const adminListLayoutStyles = s
