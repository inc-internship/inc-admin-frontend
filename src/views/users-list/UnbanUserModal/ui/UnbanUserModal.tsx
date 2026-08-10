'use client'

import { useI18n } from '@/shared/i18n'
import { ConfirmActionModal } from '@/shared/ui/ConfirmActionModal'
import s from './UnbanUserModal.module.scss'

type Props = {
  open: boolean
  isLoading?: boolean
  userName: string
  onConfirm: () => Promise<void> | void
  onCancel: () => void
}

export const UnbanUserModal = ({
  open,
  isLoading = false,
  userName,
  onConfirm,
  onCancel,
}: Props) => {
  const { t } = useI18n()

  return (
    <ConfirmActionModal
      open={open}
      isLoading={isLoading}
      title={t('userUnbanModal.title')}
      description={t('userUnbanModal.confirm', { userName })}
      onConfirm={onConfirm}
      onCancel={onCancel}
      actionsOrder="cancel-first"
      className={s.modal}
      footerClassName={s.footer}
    />
  )
}
