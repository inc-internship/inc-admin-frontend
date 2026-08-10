'use client'

import { ConfirmActionModal } from '@/shared/ui/ConfirmActionModal'
import { useI18n } from '@/shared/i18n'
import s from "./DeleteUserModal.module.scss"

type Props = {
  open: boolean
  isLoading?: boolean
  onConfirm: () => Promise<void> | void
  onCancel: () => void
  userName: string
}

export const DeleteUserModal = ({
  open,
  isLoading = false,
  onConfirm,
  onCancel,
  userName,
}: Props) => {
  const { t } = useI18n()

  return (
    <ConfirmActionModal
      open={open}
      isLoading={isLoading}
      title={t('userDeleteModal.title')}
      description={t('userDeleteModal.confirm', { userName })}
      onConfirm={onConfirm}
      onCancel={onCancel}
      actionsOrder="confirm-first"
      className={s.modal}
      footerClassName={s.footer}
    />
  )
}
